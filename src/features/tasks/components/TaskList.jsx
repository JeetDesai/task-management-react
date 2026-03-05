import TaskItem from './TaskItem';

export default function TaskList({
  tasks,
  onDeleteTask,
  onToggleComplete,
  onStartEdit,
}) {
  return (
    <div className="task-list">
      <h2>Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                onToggle={() => onToggleComplete(task.id)}
                onDelete={() => onDeleteTask(task.id)}
                onEdit={() => onStartEdit(task.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

