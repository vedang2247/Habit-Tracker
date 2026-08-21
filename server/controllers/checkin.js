import CheckIn from '../models/checkin.js';
import Habit from '../models/habit.js';
import { formatInTimeZone } from 'date-fns-tz';


export const createCheckIn = async (req, res) => {
  try {
    const { habitId, targetDate } = req.body;
    const userId = req.user._id;
    const userTimeZone = req.user.timezone; 

    if (!habitId) {
      return res.status(400).json({ message: 'Habit ID is required' });
    }


    const habit = await Habit.findById(habitId);
    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }
    
    if (habit.owner.toString() !== userId.toString()) {
      return res.status(403).json({ message: 'Not authorized to log this habit' });
    }

    const checkInInstant = targetDate ? new Date(targetDate) : new Date();

    if (isNaN(checkInInstant)) {
      return res.status(400).json({ message: 'Invalid target date' });
    }

    const localDateString = formatInTimeZone(checkInInstant, userTimeZone, 'yyyy-MM-dd');
    
    const currentLocalDateString = formatInTimeZone(new Date(), userTimeZone, 'yyyy-MM-dd');
    const habitCreatedLocalString = formatInTimeZone(habit.createdAt, userTimeZone, 'yyyy-MM-dd');

 
    if (localDateString > currentLocalDateString) {
      return res.status(400).json({ message: 'Cannot check in for a future date' });
    }

    if (localDateString < habitCreatedLocalString) {
      return res.status(400).json({ message: 'Cannot check in before the habit was created' });
    }

    const checkIn = await CheckIn.create({
      habit: habitId,
      user: userId,
      timestamp_utc: checkInInstant,
      local_date_string: localDateString,
    });

    res.status(201).json(checkIn);

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Already checked in for this local day' });
    }
    
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};