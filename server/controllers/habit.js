import Habit from '../models/habit.js';
import CheckIn from '../models/checkin.js';
import { formatInTimeZone } from 'date-fns-tz';

const getDaysDiff = (dateStrNew, dateStrOld) => {
  const d1 = new Date(`${dateStrNew}T00:00:00Z`);
  const d2 = new Date(`${dateStrOld}T00:00:00Z`);
  return Math.round((d1 - d2) / (1000 * 60 * 60 * 24));
};

export const getHabits = async (req, res) => {
  try {
    const userId = req.user._id;
    const userTimeZone = req.user.timezone;

    const habits = await Habit.find({ owner: userId }).lean();

    const checkIns = await CheckIn.find({ user: userId })
      .sort({ local_date_string: -1 })
      .lean();

    const checkInsByHabit = {};
    checkIns.forEach(ci => {
      const habitId = ci.habit.toString();
      if (!checkInsByHabit[habitId]) checkInsByHabit[habitId] = [];
      checkInsByHabit[habitId].push(ci.local_date_string);
    });

    const now = new Date();
    const todayStr = formatInTimeZone(now, userTimeZone, 'yyyy-MM-dd');
    
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const yesterdayStr = formatInTimeZone(yesterday, userTimeZone, 'yyyy-MM-dd');

    const habitsWithStreaks = habits.map(habit => {
      const dates = checkInsByHabit[habit._id.toString()] || [];
      
      let currentStreak = 0;
      let longestStreak = 0;

      if (dates.length > 0) {
        let runningStreak = 1;
        longestStreak = 1;

        const isCurrentAlive = (dates[0] === todayStr || dates[0] === yesterdayStr);
        let currentStreakCount = isCurrentAlive ? 1 : 0;
        let isStillCountingCurrent = isCurrentAlive;

        for (let i = 0; i < dates.length - 1; i++) {
          const diff = getDaysDiff(dates[i], dates[i + 1]);

          if (diff === 1) {
            runningStreak++;
            if (isStillCountingCurrent) currentStreakCount++;
          } else if (diff > 1) {
            isStillCountingCurrent = false; 
            runningStreak = 1; 
          }
          if (runningStreak > longestStreak) {
            longestStreak = runningStreak;
          }
        }

        currentStreak = currentStreakCount;
      }

      return {
        ...habit,
        currentStreak,
        longestStreak,
        completedDates: dates // Exposes the raw history to power the frontend date picker & progress bar
      };
    });

    res.status(200).json(habitsWithStreaks);

  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const createHabit = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Habit name is required' });
    }

    const habit = await Habit.create({
      name,
      description,
      owner: req.user._id, 
    });

    res.status(201).json(habit);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You already have a habit with this name' });
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};