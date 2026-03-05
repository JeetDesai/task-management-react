import { useState, useEffect } from 'react';
import TaskItem from './TaskItem';

export default function TaskList() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        // Fetch tasks from API or props
        // setTasks(data);
    }, []);

    const handleDeleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const handleUpdateTask = (id, updatedTask) => {
        setTasks(tasks.map(task => task.id === id ? updatedTask : task));
    };

    return (
        <div className="task-list">
            <h2>Tasks</h2>
            {tasks.length === 0 ? (
                <p>No tasks available</p>
            ) : (
                <ul>
                    {tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onDelete={handleDeleteTask}
                            onUpdate={handleUpdateTask}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}