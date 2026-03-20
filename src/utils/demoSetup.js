// Demo user setup utility
export const setupDemoUser = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  // Check if demo user exists
  const demoExists = users.find(u => u.email === 'demo@taskflow.com');

  if (!demoExists) {
    users.push({
      name: 'Demo User',
      email: 'demo@taskflow.com',
      password: 'demo123'
    });
    localStorage.setItem('users', JSON.stringify(users));
  }
};

// Clear tasks for a new user (not demo)
export const initializeNewUserTasks = (userEmail) => {
  if (userEmail !== 'demo@taskflow.com') {
    // Check if this is truly a new user
    const userTasksKey = `tasks_${userEmail}`;
    const existingTasks = localStorage.getItem(userTasksKey);

    if (!existingTasks) {
      // New user - start with empty tasks
      localStorage.setItem(userTasksKey, JSON.stringify([]));
      localStorage.setItem('tasks', JSON.stringify([]));
    }
  }
};
