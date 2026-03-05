const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
        className="task-checkbox"
      />
      <span className={`task-text ${task.completed ? 'completed' : ''}`}>
        {task.title}
      </span>
      <button onClick={onEdit} className="btn-edit">
        Edit
      </button>
      <button onClick={onDelete} className="btn-delete">
        Delete
      </button>
    </div>
  );
};

export default TaskItem;

