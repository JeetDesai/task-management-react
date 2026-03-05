import React from 'react';
import './TaskItem.css';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
    return (
        <div className="task-item">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                className="task-checkbox"
            />
            <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                {task.title}
            </span>
            <button onClick={() => onEdit(task.id)} className="btn-edit">
                Edit
            </button>
            <button onClick={() => onDelete(task.id)} className="btn-delete">
                Delete
            </button>
        </div>
    );
};

export default TaskItem;