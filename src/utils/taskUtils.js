export const PRIORITY_COLORS = {
  high: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'text-red-700 dark:text-red-400',
    badge: 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300',
  },
  medium: {
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    border: 'border-yellow-200 dark:border-yellow-800',
    text: 'text-yellow-700 dark:text-yellow-400',
    badge: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300',
  },
  low: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-200 dark:border-green-800',
    text: 'text-green-700 dark:text-green-400',
    badge: 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300',
  },
};

export const SAMPLE_TASKS = [
  {
    id: '1',
    title: 'Design new landing page',
    description: 'Create a modern, responsive landing page with hero section and feature cards',
    priority: 'high',
    dueDate: '2026-03-25',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Review pull requests',
    description: 'Review and merge pending pull requests from team members',
    priority: 'medium',
    dueDate: '2026-03-22',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Update documentation',
    description: 'Update API documentation with new endpoints and examples',
    priority: 'low',
    dueDate: '2026-03-28',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Fix authentication bug',
    description: 'Investigate and fix the token expiration issue in production',
    priority: 'high',
    dueDate: '2026-03-21',
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '5',
    title: 'Weekly team meeting',
    description: 'Prepare agenda and presentation for weekly sprint review',
    priority: 'medium',
    dueDate: '2026-03-23',
    completed: true,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

export const filterTasks = (tasks, filter, searchQuery) => {
  let filtered = [...tasks];

  // Apply status filter
  if (filter === 'completed') {
    filtered = filtered.filter(task => task.completed);
  } else if (filter === 'pending') {
    filtered = filtered.filter(task => !task.completed);
  } else if (filter === 'overdue') {
    filtered = filtered.filter(task => isTaskOverdue(task));
  } else if (filter === 'high' || filter === 'medium' || filter === 'low') {
    filtered = filtered.filter(task => task.priority === filter);
  }

  // Apply search query
  if (searchQuery.trim()) {
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  return filtered;
};

export const getTaskStats = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(task => task.priority === 'high' && !task.completed).length;
  const overdue = tasks.filter(task => isTaskOverdue(task)).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { total, completed, pending, highPriority, overdue, percentage };
};

export const sortTasksByDate = (tasks, ascending = true) => {
  return [...tasks].sort((a, b) => {
    const dateA = new Date(a.dueDate);
    const dateB = new Date(b.dueDate);
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

export const isTaskOverdue = (task) => {
  if (task.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(task.dueDate);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < today;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const taskDate = new Date(date);
  taskDate.setHours(0, 0, 0, 0);

  const diffTime = taskDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
  if (diffDays <= 7) return `In ${diffDays} days`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
