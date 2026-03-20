import React from 'react';
import { Calendar, CheckCircle2, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

const DailySummary = ({ tasks }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayTasks = tasks.filter(task => {
    const taskDate = new Date(task.dueDate);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() === today.getTime();
  });

  const completedToday = todayTasks.filter(t => t.completed).length;
  const pendingToday = todayTasks.length - completedToday;

  const overdueTasks = tasks.filter(task => {
    if (task.completed) return false;
    const taskDate = new Date(task.dueDate);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate < today;
  });

  const completionRate = todayTasks.length > 0
    ? Math.round((completedToday / todayTasks.length) * 100)
    : 0;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getMotivation = () => {
    if (completionRate === 100 && todayTasks.length > 0) {
      return "Amazing! You've completed all your tasks today! 🎉";
    }
    if (completionRate >= 75) {
      return "Great progress! Keep up the excellent work! 💪";
    }
    if (completionRate >= 50) {
      return "You're doing well! A few more tasks to go! 🚀";
    }
    if (completionRate > 0) {
      return "Good start! Stay focused! 💡";
    }
    if (todayTasks.length > 0) {
      return "Let's get started! You've got this! ✨";
    }
    return "No tasks for today. Time to plan ahead! 📅";
  };

  return (
    <div className="bg-gradient-to-br from-primary-500 via-purple-600 to-pink-600 rounded-xl shadow-lg p-6 text-white mb-6 animate-slide-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold mb-1">{getGreeting()}!</h2>
          <p className="text-primary-100 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {format(today, 'EEEE, MMMM d, yyyy')}
          </p>
        </div>
        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
          <span className="text-3xl font-bold">{completionRate}%</span>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="flex items-center justify-center mb-2">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold">{completedToday}</p>
            <p className="text-xs text-primary-100">Completed</p>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold">{pendingToday}</p>
            <p className="text-xs text-primary-100">Pending</p>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold">{overdueTasks.length}</p>
            <p className="text-xs text-primary-100">Overdue</p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
        <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold mb-1">Today's Progress</p>
          <p className="text-sm text-primary-100">{getMotivation()}</p>
        </div>
      </div>

      {overdueTasks.length > 0 && (
        <div className="mt-4 bg-red-500/20 backdrop-blur-sm rounded-lg p-4 border border-red-300/30">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">Attention Needed</p>
              <p className="text-sm text-red-100">
                You have {overdueTasks.length} overdue task{overdueTasks.length > 1 ? 's' : ''}.
                Consider prioritizing {overdueTasks.length > 1 ? 'them' : 'it'} today!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailySummary;
