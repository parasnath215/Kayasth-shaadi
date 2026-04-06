import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/profile';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/me', authenticateToken, getProfile);
router.put('/me', authenticateToken, updateProfile);

export default router;
