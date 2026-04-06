import { Router } from 'express';
import { getDailyMatches, searchMatches } from '../controllers/matches';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/daily', authenticateToken, getDailyMatches);
router.post('/search', authenticateToken, searchMatches);

export default router;
