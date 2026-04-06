import { Router } from 'express';
import { sendInterest, updateConnectionStatus, getConnections } from '../controllers/connections';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/send', authenticateToken, sendInterest);
router.put('/:connectionId', authenticateToken, updateConnectionStatus);
router.get('/', authenticateToken, getConnections);

export default router;
