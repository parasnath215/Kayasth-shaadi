import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { prisma } from '../prisma';

export const getDailyMatches = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const userProfile = await prisma.profile.findUnique({ where: { userId } });
    if (!userProfile) return res.status(400).json({ error: 'Profile not found' });

    // Assuming heterosexual matching for default Kayastha demographics MVP constraints
    const oppositeGender = userProfile.gender === 'MALE' ? 'FEMALE' : 'MALE';

    const matches = await prisma.profile.findMany({
      where: {
        userId: { not: userId },
        gender: oppositeGender
      },
      take: 20
    });

    res.json({ matches });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const searchMatches = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const { subCaste, city, minAge, maxAge } = req.body;

    let whereClause: any = {};
    if (subCaste) whereClause.subCaste = subCaste;
    if (city) whereClause.city = { contains: city, mode: 'insensitive' };
    
    // In actual implementation, Age filter needs raw SQL or mapped to dob Date ranges.

    const matches = await prisma.profile.findMany({
      where: whereClause
    });

    res.json({ matches });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
