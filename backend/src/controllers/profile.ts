import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { prisma } from '../prisma';

export const getProfile = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const profile = await prisma.profile.findUnique({
      where: { userId }
    });

    const preferences = await prisma.preference.findUnique({
      where: { userId }
    });

    res.json({ profile, preferences });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const { profileData, preferenceData } = req.body;

    let profile;
    if (profileData) {
      profile = await prisma.profile.upsert({
        where: { userId },
        update: profileData,
        create: { userId, ...profileData }
      });
    }

    let preferences;
    if (preferenceData) {
      preferences = await prisma.preference.upsert({
        where: { userId },
        update: preferenceData,
        create: { userId, ...preferenceData }
      });
    }

    res.json({ message: 'Updated successfully', profile, preferences });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
