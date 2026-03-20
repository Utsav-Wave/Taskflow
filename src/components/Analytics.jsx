import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, Target, Award, Calendar, Clock } from 'lucide-react';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns';

const Analytics = ({ tasks }) => {
  const [timeRange, setTimeRange] = useState('week'); // daily, week, month

  const analytics = useMemo(() => {
    const now = new Date();
    let dateRange = [];

    if (timeRange === 'daily') {
      dateRange = eachDayOfInterval({
        start: subDays(now, 6),
        end: now,
      });
    } else if (timeRange === 'week') {
      const weeks = [];
      for (let i = 3; i >= 0; i--) {
        const weekStart = startOfWeek(subDays(now, i * 7));
        weeks.push(weekStart);
      }
      dateRange = weeks;
    } else {
      const months = [];
      for (let i = 5; i >= 0; i--) {
        const monthStart = startOfMonth(new Date(now.getFullYear(), now.getMonth() - i, 1));
        months.push(monthStart);
      }
      dateRange = months;
    }

    const completionData = dateRange.map(date => {
      let completed = 0;
      let pending = 0;

      tasks.forEach(task => {
        const taskDate = new Date(task.createdAt || task.dueDate);

        if (timeRange === 'daily') {
          if (format(taskDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')) {
            if (task.completed) completed++;
            else pending++;
          }
        } else if (timeRange === 'week') {
          const weekEnd = endOfWeek(date);
          if (taskDate >= date && taskDate <= weekEnd) {
            if (task.completed) completed++;
            else pending++;
          }
        } else {
          const monthEnd = endOfMonth(date);
          if (taskDate >= date && taskDate <= monthEnd) {
            if (task.completed) completed++;
            else pending++;
          }
        }
      });

      return {
        date: timeRange === 'daily'
          ? format(date, 'EEE')
          : timeRange === 'week'
          ? `Week ${format(date, 'MMM d')}`
          : format(date, 'MMM yyyy'),
        completed,
        pending,
        total: completed + pending,
      };
    });

    const priorityData = [
      { name: 'High', value: tasks.filter(t => t.priority === 'high').length, color: '#ef4444' },
      { name: 'Medium', value: tasks.filter(t => t.priority === 'medium').length, color: '#f59e0b' },
      { name: 'Low', value: tasks.filter(t => t.priority === 'low').length, color: '#10b981' },
    ];

    const completionRate = tasks.length > 0
      ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)
      : 0;

    const avgTasksPerDay = tasks.length > 0
      ? (tasks.length / 30).toFixed(1)
      : 0;

    const overdueCount = tasks.filter(task => {
      if (task.completed) return false;
      return new Date(task.dueDate) < new Date();
    }).length;

    return {
      completionData,
      priorityData,
      completionRate,
      avgTasksPerDay,
      overdueCount,
    };
  }, [tasks, timeRange]);

  const stats = [
    {
      icon: Target,
      label: 'Completion Rate',
      value: `${analytics.completionRate}%`,
      color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/10',
    },
    {
      icon: Calendar,
      label: 'Avg Tasks/Day',
      value: analytics.avgTasksPerDay,
      color: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/10',
    },
    {
      icon: Clock,
      label: 'Overdue Tasks',
      value: analytics.overdueCount,
      color: 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/10',
    },
    {
      icon: Award,
      label: 'Total Tasks',
      value: tasks.length,
      color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`${stat.bgColor} border border-gray-200 dark:border-gray-700 rounded-xl p-6 animate-scale-in`}
            >
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Time Range Selector */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Productivity Trends
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('daily')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeRange === 'daily'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setTimeRange('week')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeRange === 'week'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeRange === 'month'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Completion Trend Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analytics.completionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
            <XAxis
              dataKey="date"
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="completed"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 5 }}
              name="Completed"
            />
            <Line
              type="monotone"
              dataKey="pending"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={{ fill: '#f59e0b', r: 5 }}
              name="Pending"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Completion Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Task Status Overview
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={analytics.completionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis
                dataKey="date"
                stroke="#9ca3af"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="#9ca3af"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Priority Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={analytics.priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analytics.priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Productivity Insights */}
      <div className="bg-gradient-to-br from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-xl border border-primary-200 dark:border-primary-800 p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Productivity Insights
            </h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                You've completed {tasks.filter(t => t.completed).length} tasks so far!
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                Your completion rate is {analytics.completionRate}%
              </li>
              {analytics.overdueCount > 0 && (
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  You have {analytics.overdueCount} overdue task{analytics.overdueCount > 1 ? 's' : ''} to complete
                </li>
              )}
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                Keep up the great work! 🎉
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
