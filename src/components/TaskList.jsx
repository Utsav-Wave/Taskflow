import React from 'react';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

const TaskList = ({ tasks, onEdit, onDelete, onToggleComplete, activeFilter }) => {
  if (tasks.length === 0) {
    return <EmptyState filter={activeFilter} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
};

export default TaskList;
