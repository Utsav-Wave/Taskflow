import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format, isSameDay } from 'date-fns';
import { X, Calendar as CalendarIcon, CheckCircle2, Circle, Clock } from 'lucide-react';
import { PRIORITY_COLORS } from '../utils/taskUtils';

const CalendarView = ({ tasks, onEdit, onToggleComplete }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showTaskModal, setShowTaskModal] = useState(false);

  const getTasksForDate = (date) => {
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      return isSameDay(taskDate, date);
    });
  };

  const selectedDateTasks = getTasksForDate(selectedDate);

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const dayTasks = getTasksForDate(date);
      if (dayTasks.length > 0) {
        const completed = dayTasks.filter(t => t.completed).length;
        const pending = dayTasks.length - completed;
        return (
          <div className="flex gap-0.5 justify-center mt-1">
            {pending > 0 && (
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
            )}
            {completed > 0 && (
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            )}
          </div>
        );
      }
    }
    return null;
  };

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const dayTasks = getTasksForDate(date);
      if (dayTasks.length > 0) {
        return 'has-tasks';
      }
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar */}
      <div className="lg:col-span-2">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Task Calendar
          </h2>
          <div className="calendar-container">
            <style>{`
              .calendar-container .react-calendar {
                width: 100%;
                border: none;
                background: transparent;
                font-family: inherit;
              }
              .calendar-container .react-calendar__tile {
                padding: 1rem;
                position: relative;
                aspect-ratio: 1;
              }
              .calendar-container .react-calendar__tile:enabled:hover {
                background-color: rgba(14, 165, 233, 0.1);
                border-radius: 0.5rem;
              }
              .calendar-container .react-calendar__tile--active {
                background: linear-gradient(135deg, #0ea5e9 0%, #9333ea 100%);
                color: white;
                border-radius: 0.5rem;
              }
              .calendar-container .react-calendar__tile--now {
                background-color: rgba(14, 165, 233, 0.15);
                border-radius: 0.5rem;
              }
              .calendar-container .react-calendar__month-view__weekdays {
                text-transform: uppercase;
                font-weight: bold;
                font-size: 0.75rem;
                color: #6b7280;
              }
              .calendar-container .react-calendar__navigation button {
                font-size: 1rem;
                font-weight: 600;
                color: #111827;
                padding: 0.5rem;
              }
              .dark .calendar-container .react-calendar__navigation button {
                color: #f3f4f6;
              }
              .dark .calendar-container .react-calendar__month-view__weekdays {
                color: #9ca3af;
              }
              .dark .calendar-container .react-calendar__tile {
                color: #f3f4f6;
              }
              .dark .calendar-container .react-calendar__tile--now {
                background-color: rgba(14, 165, 233, 0.2);
              }
              .calendar-container .react-calendar__tile.has-tasks {
                font-weight: 600;
              }
            `}</style>
            <Calendar
              onChange={(date) => {
                setSelectedDate(date);
                if (getTasksForDate(date).length > 0) {
                  setShowTaskModal(true);
                }
              }}
              value={selectedDate}
              tileContent={tileContent}
              tileClassName={tileClassName}
            />
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Pending</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Task Details for Selected Date */}
      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
          <div className="flex items-center gap-2 mb-4">
            <CalendarIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {format(selectedDate, 'MMMM d, yyyy')}
            </h3>
          </div>

          {selectedDateTasks.length > 0 ? (
            <div className="space-y-3">
              {selectedDateTasks.map((task) => {
                const priorityColor = PRIORITY_COLORS[task.priority];
                return (
                  <div
                    key={task.id}
                    className={`${priorityColor.bg} border ${priorityColor.border} rounded-lg p-4 cursor-pointer hover:shadow-md transition-all`}
                    onClick={() => onEdit(task)}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleComplete(task.id);
                        }}
                        className="mt-0.5"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400 hover:text-primary-500 transition-colors" />
                        )}
                      </button>
                      <div className="flex-1">
                        <p className={`text-sm font-medium text-gray-900 dark:text-white ${
                          task.completed ? 'line-through' : ''
                        }`}>
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                            {task.description}
                          </p>
                        )}
                        <span className={`inline-block text-xs font-medium px-2 py-1 rounded-full mt-2 ${priorityColor.badge}`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-600 dark:text-gray-400">
                No tasks scheduled for this date
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 lg:hidden">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {format(selectedDate, 'MMMM d, yyyy')}
              </h3>
              <button
                onClick={() => setShowTaskModal(false)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              {selectedDateTasks.map((task) => {
                const priorityColor = PRIORITY_COLORS[task.priority];
                return (
                  <div
                    key={task.id}
                    className={`${priorityColor.bg} border ${priorityColor.border} rounded-lg p-4`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleComplete(task.id);
                        }}
                        className="mt-0.5"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      <div className="flex-1">
                        <p className={`text-sm font-medium text-gray-900 dark:text-white ${
                          task.completed ? 'line-through' : ''
                        }`}>
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            {task.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;
