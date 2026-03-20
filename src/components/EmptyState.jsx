import React from 'react';
import {
  Inbox,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
} from 'lucide-react';

const EmptyState = ({ filter }) => {
  const getEmptyStateContent = () => {
    switch (filter) {
      case 'completed':
        return {
          icon: CheckCircle2,
          title: 'No completed tasks',
          description: 'Tasks you complete will appear here.',
          color: 'text-green-600 dark:text-green-400',
          bgColor: 'bg-green-100 dark:bg-green-900/20',
        };
      case 'pending':
        return {
          icon: Clock,
          title: 'No pending tasks',
          description: 'You\'re all caught up! Great work.',
          color: 'text-yellow-600 dark:text-yellow-400',
          bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
        };
      case 'high':
        return {
          icon: TrendingUp,
          title: 'No high priority tasks',
          description: 'No urgent tasks at the moment.',
          color: 'text-red-600 dark:text-red-400',
          bgColor: 'bg-red-100 dark:bg-red-900/20',
        };
      case 'medium':
        return {
          icon: Minus,
          title: 'No medium priority tasks',
          description: 'No medium priority tasks found.',
          color: 'text-yellow-600 dark:text-yellow-400',
          bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
        };
      case 'low':
        return {
          icon: TrendingDown,
          title: 'No low priority tasks',
          description: 'No low priority tasks found.',
          color: 'text-green-600 dark:text-green-400',
          bgColor: 'bg-green-100 dark:bg-green-900/20',
        };
      default:
        return {
          icon: Inbox,
          title: 'No tasks found',
          description: 'Get started by creating your first task.',
          color: 'text-primary-600 dark:text-primary-400',
          bgColor: 'bg-primary-100 dark:bg-primary-900/20',
        };
    }
  };

  const content = getEmptyStateContent();
  const Icon = content.icon;

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md mx-auto px-4 animate-fade-in">
        <div
          className={`w-20 h-20 ${content.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6`}
        >
          <Icon className={`w-10 h-10 ${content.color}`} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
          {content.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {content.description}
        </p>
        {filter === 'all' && (
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Search className="w-4 h-4" />
            <span>Try adjusting your filters or search terms</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
