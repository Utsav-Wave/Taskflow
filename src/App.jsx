import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Plus } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProgressBar from './components/ProgressBar';
import DailySummary from './components/DailySummary';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import CalendarView from './components/CalendarView';
import Analytics from './components/Analytics';
import {
  SAMPLE_TASKS,
  filterTasks,
  getTaskStats,
  sortTasksByDate,
} from './utils/taskUtils';

function AppContent() {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  // Initialize tasks based on user
  const getInitialTasks = () => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    // Only add sample tasks for demo user
    if (user?.email === 'demo@taskflow.com') {
      return SAMPLE_TASKS;
    }
    return [];
  };

  const [tasks, setTasks] = useLocalStorage('tasks', getInitialTasks());
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('tasks'); // 'tasks', 'calendar', 'analytics'

  const taskStats = getTaskStats(tasks);
  const filteredTasks = sortTasksByDate(
    filterTasks(tasks, activeFilter, searchQuery)
  );

  // Initialize demo user if not exists
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.length === 0) {
      localStorage.setItem('users', JSON.stringify([
        { name: 'Demo User', email: 'demo@taskflow.com', password: 'demo123' }
      ]));
    }
  }, []);

  // Load sample tasks for demo user on first login
  useEffect(() => {
    if (user?.email === 'demo@taskflow.com') {
      const savedTasks = localStorage.getItem('tasks');
      if (!savedTasks || JSON.parse(savedTasks).length === 0) {
        setTasks(SAMPLE_TASKS);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Show success toast
  const showSuccess = (message) => {
    toast.success(message, {
      duration: 3000,
      position: 'top-right',
      style: {
        background: '#10B981',
        color: '#fff',
      },
    });
  };

  // Add new task
  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
    setShowTaskForm(false);
    showSuccess('Task created successfully!');
  };

  // Update existing task
  const handleUpdateTask = (taskData) => {
    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id ? { ...task, ...taskData } : task
      )
    );
    setShowTaskForm(false);
    setEditingTask(null);
    showSuccess('Task updated successfully!');
  };

  // Delete task with confirmation
  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter((task) => task.id !== taskId));
      showSuccess('Task deleted successfully!');
    }
  };

  // Toggle task completion
  const handleToggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          const newCompleted = !task.completed;
          if (newCompleted) {
            showSuccess('Task marked as completed!');
          } else {
            toast('Task marked as pending', {
              icon: '📝',
              position: 'top-right',
            });
          }
          return { ...task, completed: newCompleted };
        }
        return task;
      })
    );
  };

  // Open edit form
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  // Close form
  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  // Keyboard shortcut: Ctrl/Cmd + K to open task form
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowTaskForm(true);
        setEditingTask(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    );
  }

  // Show authentication pages if not logged in
  if (!user) {
    return (
      <>
        <Toaster />
        {authMode === 'login' ? (
          <Login onSwitchToSignup={() => setAuthMode('signup')} />
        ) : (
          <Signup onSwitchToLogin={() => setAuthMode('login')} />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Toaster />

      {/* Navbar */}
      <Navbar
        onMenuClick={() => setSidebarOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onViewChange={setCurrentView}
        currentView={currentView}
      />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          taskStats={taskStats}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentView={currentView}
          onViewChange={setCurrentView}
        />

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Tasks View */}
            {currentView === 'tasks' && (
              <>
                {/* Header */}
                <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {activeFilter === 'all'
                        ? 'All Tasks'
                        : activeFilter === 'completed'
                        ? 'Completed Tasks'
                        : activeFilter === 'pending'
                        ? 'Pending Tasks'
                        : activeFilter === 'overdue'
                        ? 'Overdue Tasks'
                        : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Priority`}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      {searchQuery
                        ? `${filteredTasks.length} task(s) found`
                        : `Manage and track your ${activeFilter === 'all' ? 'tasks' : activeFilter + ' tasks'}`}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingTask(null);
                      setShowTaskForm(true);
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-xl font-medium hover:from-primary-600 hover:to-purple-700 transition-all shadow-lg shadow-primary-500/30 hover:shadow-xl hover:scale-105"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="hidden sm:inline">New Task</span>
                    <span className="sm:hidden">Add</span>
                    <span className="hidden lg:inline text-xs bg-white/20 px-2 py-0.5 rounded">
                      Ctrl+K
                    </span>
                  </button>
                </div>

                {/* Daily Summary */}
                <DailySummary tasks={tasks} />

                {/* Progress Bar */}
                <ProgressBar stats={taskStats} />

                {/* Task List */}
                <TaskList
                  tasks={filteredTasks}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  onToggleComplete={handleToggleComplete}
                  activeFilter={activeFilter}
                />
              </>
            )}

            {/* Calendar View */}
            {currentView === 'calendar' && (
              <>
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Calendar View
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    View and manage your tasks by date
                  </p>
                </div>
                <CalendarView
                  tasks={tasks}
                  onEdit={handleEditTask}
                  onToggleComplete={handleToggleComplete}
                />
              </>
            )}

            {/* Analytics View */}
            {currentView === 'analytics' && (
              <>
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Analytics Dashboard
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Track your productivity and performance
                  </p>
                </div>
                <Analytics tasks={tasks} />
              </>
            )}
          </div>
        </main>
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          onClose={handleCloseForm}
          editingTask={editingTask}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
