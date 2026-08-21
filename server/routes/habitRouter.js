import express from 'express';
import { getHabits, createHabit } from '../controllers/habit.js';
import { createCheckIn } from '../controllers/checkin.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); 


router.route('/')
  .get(getHabits)
  .post(createHabit);


router.route('/checkins').post(createCheckIn);

export default router;