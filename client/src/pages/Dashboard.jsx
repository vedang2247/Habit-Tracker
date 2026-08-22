import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  
  // State
  const [habits, setHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitDesc, setNewHabitDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Date Navigation State (Defaults to current local date)
  const [activeDate, setActiveDate] = useState(new Date());

  // Helper to format JS Date to 'YYYY-MM-DD' strictly for the active timezone
  const getSelectedDateString = () => {
    // We use sv-SE locale because it natively formats as YYYY-MM-DD
    return activeDate.toLocaleDateString('sv-SE');
  };

  const selectedDateStr = getSelectedDateString();
  const todayStr = new Date().toLocaleDateString('sv-SE');
  const isToday = selectedDateStr === todayStr;

  // Fetch Habits
  const fetchHabits = async () => {
    try {
      const { data } = await api.get('/habits');
      setHabits(data);
    } catch (error) {
      console.error('Failed to fetch habits', error);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []); // Run once on mount

  // Handlers
  const handleCreateHabit = async (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    setIsSubmitting(true);
    try {
      await api.post('/habits', { name: newHabitName, description: newHabitDesc });
      setNewHabitName('');
      setNewHabitDesc('');
      fetchHabits(); // Refresh list to get the new habit and its streaks
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating habit');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCheckIn = async (habitId) => {
    try {
      // Pass the targetDate so the backend knows exactly which day we are backfilling
      await api.post('/habits/checkins', { 
        habitId, 
        targetDate: isToday ? null : selectedDateStr 
      });
      fetchHabits(); // Refresh list to instantly update streaks and the completedDates array
    } catch (error) {
      alert(error.response?.data?.message || 'Error logging check-in');
    }
  };

  // Date Navigation
  const changeDate = (days) => {
    const newDate = new Date(activeDate);
    newDate.setDate(newDate.getDate() + days);
    
    // Prevent navigating into the future
    if (newDate > new Date()) return; 
    
    setActiveDate(newDate);
  };

  const visibleHabits = habits.filter(habit => {
    // Convert the MongoDB ISO timestamp into a local 'YYYY-MM-DD' string
    const createdDateStr = new Date(habit.createdAt).toLocaleDateString('sv-SE');
    return selectedDateStr >= createdDateStr; 
  });

  // Global Progress Calculation
  const totalHabits = visibleHabits.length;
  const completedHabits = visibleHabits.filter(h => h.completedDates?.includes(selectedDateStr)).length;
  const progressPercentage = totalHabits === 0 ? 0 : Math.round((completedHabits / totalHabits) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-xl">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.958 17.958 0 0112 21a17.958 17.958 0 01-8.716-6.747m0 0A8.959 8.959 0 013 12c0-.778.099-1.533.284-2.253m0 0A8.958 8.958 0 0112 10.5" />
            </svg>
            EverGreen
          </div>
          <div className="hidden md:flex gap-6 font-medium text-sm">
            <span className="text-emerald-600 border-b-2 border-emerald-600 pb-1">Dashboard</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full flex items-center gap-1">
            ⏱ {user?.timezone}
          </span>
          <span className="text-slate-700 hidden sm:inline-block">{user?.name}</span>
          <button onClick={logout} className="text-slate-500 hover:text-slate-800 uppercase tracking-wider text-xs ml-2">
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-8">
        
        {/* Date Navigator & Global Progress Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Date Selector */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => changeDate(-1)} 
              className="p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              &larr;
            </button>
            <div className="text-center min-w-[150px]">
              <h2 className="text-lg font-bold text-slate-800">
                {isToday ? 'Today' : activeDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </h2>
              <p className="text-xs text-slate-500">{selectedDateStr}</p>
            </div>
            <button 
              onClick={() => changeDate(1)} 
              disabled={isToday}
              className={`p-2 rounded-full transition-colors ${isToday ? 'text-slate-300 cursor-not-allowed' : 'hover:bg-slate-100'}`}
            >
              &rarr;
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex-1 w-full max-w-md">
            <div className="flex justify-between text-sm font-medium mb-2">
              <span className="text-slate-700">Daily Progress</span>
              <span className="text-emerald-600">{completedHabits} of {totalHabits} Completed</span>
            </div>
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Create Habit Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4 text-slate-800">Create New Habit</h2>
          <form onSubmit={handleCreateHabit} className="space-y-4">
            <input
              type="text"
              placeholder="e.g., Morning Meditation"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
            <textarea
              placeholder="Briefly describe your habit... (Optional)"
              value={newHabitDesc}
              onChange={(e) => setNewHabitDesc(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none h-20"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting || !newHabitName.trim()}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-6 rounded-md transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : '+ Create Habit'}
              </button>
            </div>
          </form>
        </div>

        {/* Habits Grid */}
        <div className="mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <h2 className="text-xl font-bold text-slate-800">My Habits</h2>
        </div>

        {visibleHabits.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500">
            You aren't tracking any habits yet. Create your first one above!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleHabits.map((habit) => {
              const isCompleted = habit.completedDates?.includes(selectedDateStr);

              return (
                <div key={habit._id} className={`bg-white rounded-xl shadow-sm border p-6 flex flex-col justify-between transition-all ${isCompleted ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'}`}>
                  
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 mb-1">{habit.name}</h3>
                    <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                      {habit.description || 'No description provided.'}
                    </p>

                    <div className="bg-slate-50 rounded-lg p-3 flex justify-between items-center mb-6">
                      <div className="flex items-center gap-2">
                        <span className="text-orange-500 text-lg">🔥</span>
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-semibold">Current Streak</p>
                          <p className="font-bold text-slate-800">{habit.currentStreak} days</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase font-semibold">Longest</p>
                        <p className="font-bold text-slate-800">{habit.longestStreak} days</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCheckIn(habit._id)}
                    disabled={isCompleted}
                    className={`w-full py-3 rounded-md font-medium transition-colors ${
                      isCompleted 
                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed' 
                        : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                    }`}
                  >
                    {isCompleted ? 'Checked In ✓' : (isToday ? 'Check In Today' : `Check In for ${activeDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`)}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;