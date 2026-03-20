import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  X,
  AlertTriangle,
  Calendar,
  BarChart3,
  Menu,
} from 'lucide-react';

const Sidebar = ({ activeFilter, setActiveFilter, taskStats, isOpen, onClose, currentView, onViewChange }) => {
  const filters = [
    { id: 'all', label: 'All Tasks', icon: LayoutDashboard, count: taskStats.total },
    { id: 'pending', label: 'Pending', icon: Clock, count: taskStats.pending },
    { id: 'completed', label: 'Completed', icon: CheckSquare, count: taskStats.completed },
    { id: 'overdue', label: 'Overdue', icon: AlertTriangle, count: taskStats.overdue },
  ];

  const priorities = [
    { id: 'high', label: 'High Priority', icon: TrendingUp, color: 'text-red-600 dark:text-red-400' },
    { id: 'medium', label: 'Medium Priority', icon: Minus, color: 'text-yellow-600 dark:text-yellow-400' },
    { id: 'low', label: 'Low Priority', icon: TrendingDown, color: 'text-green-600 dark:text-green-400' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 lg:z-20 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="pb-4">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700 relative z-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">TaskFlow</h1>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Overview */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Progress</span>
                <span className="font-semibold text-primary-600 dark:text-primary-400">
                  {taskStats.percentage}%
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-purple-600 transition-all duration-500 ease-out"
                  style={{ width: `${taskStats.percentage}%` }}
                ></div>
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>{taskStats.completed} completed</span>
              <span>{taskStats.pending} pending</span>
            </div>
          </div>

          {/* Mobile View Switcher */}
          <div className="md:hidden px-4 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              View
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => {
                  if (onViewChange) onViewChange('tasks');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  currentView === 'tasks'
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Menu className="w-5 h-5" />
                <span className="font-medium">Tasks</span>
              </button>
              <button
                onClick={() => {
                  if (onViewChange) onViewChange('calendar');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  currentView === 'calendar'
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Calendar</span>
              </button>
              <button
                onClick={() => {
                  if (onViewChange) onViewChange('analytics');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  currentView === 'analytics'
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                <span className="font-medium">Analytics</span>
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="px-4 py-4">
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Filters
              </h3>
              <div className="space-y-1">
                {filters.map((filter) => {
                  const Icon = filter.icon;
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      onClick={() => {
                        setActiveFilter(filter.id);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{filter.label}</span>
                      </div>
                      <span
                        className={`text-sm font-semibold ${
                          isActive
                            ? 'text-primary-700 dark:text-primary-400'
                            : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {filter.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Priority
              </h3>
              <div className="space-y-1">
                {priorities.map((priority) => {
                  const Icon = priority.icon;
                  const isActive = activeFilter === priority.id;
                  return (
                    <button
                      key={priority.id}
                      onClick={() => {
                        setActiveFilter(priority.id);
                        onClose();
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? '' : priority.color}`} />
                      <span className="font-medium">{priority.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <h4 className="font-semibold text-gray-900 dark:text-white">High Priority</h4>
              </div>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {taskStats.highPriority}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                tasks need attention
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
