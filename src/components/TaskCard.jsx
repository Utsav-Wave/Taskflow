import React from 'react';
import {
  MoreVertical,
  Edit2,
  Trash2,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { PRIORITY_COLORS, formatDate, isTaskOverdue } from '../utils/taskUtils';

const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const [showMenu, setShowMenu] = React.useState(false);
  const priorityColor = PRIORITY_COLORS[task.priority];
  const isOverdue = isTaskOverdue(task);

  return (
    <div
      className={`${priorityColor.bg} border ${priorityColor.border} rounded-xl p-5 transition-all hover:shadow-md animate-scale-in relative group ${
        task.completed ? 'opacity-70' : ''
      }`}
    >
      {/* Task Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => onToggleComplete(task.id)}
            className="mt-0.5 flex-shrink-0"
          >
            {task.completed ? (
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 dark:text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`text-lg font-semibold text-gray-900 dark:text-white mb-1 ${
                task.completed ? 'line-through' : ''
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p
                className={`text-sm text-gray-600 dark:text-gray-400 line-clamp-2 ${
                  task.completed ? 'line-through' : ''
                }`}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50 transition-colors"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20 animate-fade-in">
                <button
                  onClick={() => {
                    onEdit(task);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Task
                </button>
                <button
                  onClick={() => {
                    onDelete(task.id);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Task
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Task Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <Calendar className={`w-4 h-4 ${isOverdue ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`} />
          <span
            className={`text-sm font-medium ${
              isOverdue
                ? 'text-red-600 dark:text-red-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            {formatDate(task.dueDate)}
          </span>
          {isOverdue && (
            <span className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 px-2 py-0.5 rounded-full">
              <AlertCircle className="w-3 h-3" />
              Overdue
            </span>
          )}
        </div>

        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${priorityColor.badge}`}
        >
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
