import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { prisma } from '../prisma';

export const sendInterest = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const senderId = req.user?.id;
    const { receiverId } = req.body;
    if (!senderId) return res.status(401).json({ error: 'Unauthorized' });

    if (senderId === receiverId) {
        return res.status(400).json({ error: 'Cannot send interest to yourself' });
    }

    const exists = await prisma.connection.findFirst({
        where: {
            OR: [
                { senderId, receiverId },
                { senderId: receiverId, receiverId: senderId }
            ]
        }
    });

    if (exists) return res.status(400).json({ error: 'Connection already exists' });

    const connection = await prisma.connection.create({
      data: { senderId, receiverId, status: 'PENDING' }
    });

    res.json({ message: 'Interest sent', connection });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateConnectionStatus = async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const receiverId = req.user?.id;
        const { connectionId } = req.params;
        const { status } = req.body; // 'ACCEPTED' or 'DECLINED'

        const connection = await prisma.connection.findUnique({ where: { id: connectionId } });
        
        if (!connection || connection.receiverId !== receiverId) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        const updated = await prisma.connection.update({
            where: { id: connectionId },
            data: { status }
        });

        res.json({ message: `Connection ${status}`, connection: updated });
    } catch(err) {
        res.status(500).json({ error: 'Internal error' });
    }
};

export const getConnections = async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const connections = await prisma.connection.findMany({
            where: {
                OR: [{ senderId: userId }, { receiverId: userId }]
            },
            include: {
                sender: { include: { profile: true } },
                receiver: { include: { profile: true } }
            }
        });

        res.json({ connections });
    } catch(err) {
        res.status(500).json({ error: 'Internal error' });
    }
};
