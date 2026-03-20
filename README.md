# Smart Task Manager

A modern, production-quality task management web application built with React and Tailwind CSS. Features a clean, responsive UI with dark mode support, advanced filtering, and persistent data storage.

![Task Manager](https://img.shields.io/badge/React-18.2.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.5-38B2AC) ![License](https://img.shields.io/badge/license-MIT-green)

## Features

### Core Functionality
- **Task Management**: Create, edit, delete, and complete tasks
- **Rich Task Details**: Title, description, priority (High/Medium/Low), and due dates
- **Smart Filtering**: Filter by status (All/Completed/Pending) or priority level
- **Search**: Real-time search across task titles and descriptions
- **Progress Tracking**: Visual progress bar and statistics dashboard

### UI/UX
- **Modern Design**: Clean, card-based layout with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent preference
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Sidebar Navigation**: Collapsible sidebar with task statistics
- **Toast Notifications**: User-friendly feedback for all actions
- **Empty States**: Contextual messages when no tasks are found

### Data & Performance
- **LocalStorage Persistence**: All tasks automatically saved and restored
- **Sample Data**: Pre-loaded with demo tasks for immediate showcase
- **Keyboard Shortcuts**: `Ctrl+K` / `Cmd+K` to quickly create tasks
- **Color-Coded Priorities**: Visual distinction for task urgency
- **Overdue Detection**: Automatically highlights past-due tasks

## Tech Stack

- **Frontend**: React 18.2 with Hooks
- **Styling**: Tailwind CSS 3.3
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Animations**: Framer Motion
- **Storage**: Browser LocalStorage API

## Installation & Setup

### Prerequisites
- Node.js 14+ and npm/yarn installed

### Quick Start

1. **Clone or download the project**
   ```bash
   cd smart-task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
smart-task-manager/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation with search & theme toggle
│   │   ├── Sidebar.jsx         # Collapsible sidebar with filters
│   │   ├── TaskCard.jsx        # Individual task display card
│   │   ├── TaskForm.jsx        # Create/edit task modal form
│   │   ├── TaskList.jsx        # Task grid container
│   │   ├── ProgressBar.jsx     # Statistics dashboard
│   │   └── EmptyState.jsx      # No tasks placeholder
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/light mode provider
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom hook for persistent state
│   ├── utils/
│   │   └── taskUtils.js        # Helper functions & sample data
│   ├── App.jsx                 # Main application component
│   ├── index.js                # React entry point
│   └── index.css               # Global styles & Tailwind imports
├── package.json
├── tailwind.config.js          # Tailwind configuration
└── README.md
```

## Usage Guide

### Creating a Task
1. Click the **"New Task"** button (or press `Ctrl+K`)
2. Fill in task details:
   - Title (required)
   - Description (optional)
   - Priority level
   - Due date
3. Click **"Create Task"**

### Managing Tasks
- **Complete**: Click the circle icon on any task
- **Edit**: Click the three-dot menu → Edit Task
- **Delete**: Click the three-dot menu → Delete Task (with confirmation)

### Filtering & Search
- Use the **sidebar** to filter by status or priority
- Use the **search bar** to find tasks by title or description
- Combine filters and search for precise results

### Theme Toggle
- Click the **sun/moon icon** in the navbar to switch themes
- Your preference is automatically saved

## Key Features Demo

### Priority-Based Color Coding
- **High Priority**: Red background and badge
- **Medium Priority**: Yellow background and badge
- **Low Priority**: Green background and badge

### Smart Date Formatting
- Shows "Today", "Tomorrow", or relative dates
- Highlights overdue tasks in red

### Progress Tracking
- Real-time completion percentage
- Visual progress bar
- Statistics breakdown (Total/Completed/Pending/High Priority)

## Customization

### Changing Theme Colors
Edit `tailwind.config.js` to customize the color palette:

```js
colors: {
  primary: {
    500: '#0ea5e9',  // Change primary color
    // ...
  },
}
```

### Modifying Sample Data
Edit `src/utils/taskUtils.js` and update the `SAMPLE_TASKS` array.

### Adding New Filters
Extend the `filterTasks` function in `src/utils/taskUtils.js`.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading for modal components
- Efficient re-renders with React.memo (if needed)
- Optimized Tailwind CSS (PurgeCSS in production)
- LocalStorage caching for instant data loading

## Future Enhancements

- [ ] Drag-and-drop task reordering
- [ ] Task categories/tags
- [ ] Due date reminders
- [ ] Export tasks to JSON/CSV
- [ ] Backend API integration (Node.js + MongoDB)
- [ ] User authentication
- [ ] Collaborative task sharing
- [ ] Advanced analytics dashboard

## Troubleshooting

### Tasks not persisting?
- Check browser LocalStorage is enabled
- Clear browser cache and reload

### Dark mode not working?
- Ensure `tailwind.config.js` has `darkMode: 'class'`
- Check browser console for errors

### Styles not loading?
- Run `npm install` to ensure all dependencies are installed
- Verify `postcss.config.js` is present

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## Author

Built with ❤️ as a professional portfolio project demonstrating modern React development practices.

---

**Perfect for showcasing on your resume or portfolio!** This application demonstrates:
- Modern React patterns (Hooks, Context API)
- Professional UI/UX design
- State management and data persistence
- Responsive, accessible design
- Clean, maintainable code structure
