import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../prisma';
import { jwtSecret } from '../config';

export const register = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, phone, password } = req.body;
    
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: email ? [{ email }, { phone }] : [{ phone }]
      }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'User with this email or phone already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: {
        email,
        phone,
        passwordHash,
      }
    });

    res.status(201).json({ message: 'User registered successfully. Please verify OTP (Use 1234).', userId: user.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

export const verifyOtp = async (req: Request, res: Response): Promise<any> => {
  try {
    const { userId, otp } = req.body;
    
    // MOCK OTP verification
    if (otp !== '1234') {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { isVerified: true }
    });

    const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '7d' });

    res.status(200).json({ token, user: { id: user.id, phone: user.phone, isVerified: user.isVerified } });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};

export const login = async (req: Request, res: Response): Promise<any> => {
  try {
    const { phone, password } = req.body;
    
    const user = await prisma.user.findUnique({
      where: { phone }
    });

    if (!user || !user.passwordHash) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '7d' });

    res.status(200).json({ token, user: { id: user.id, phone: user.phone, isVerified: user.isVerified } });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};
