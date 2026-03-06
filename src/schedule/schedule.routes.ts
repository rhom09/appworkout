import { Router } from 'express';
import { getSchedule, upsertSchedule, deleteSchedule } from './schedule.controller';
import { authenticate } from '../middlewares/authenticate';

const router = Router();

router.get('/', authenticate, getSchedule);
router.post('/', authenticate, upsertSchedule);
router.delete('/:day_of_week', authenticate, deleteSchedule);

export default router;
