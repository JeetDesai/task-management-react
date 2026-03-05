import { useState } from 'react';
import { createTask, updateTask } from '../model/taskModel';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    if (editingTaskId === null) {
      const newTask = createTask({ title: trimmedTitle, description });
      setTasks((prev) => [...prev, newTask]);
    } else {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTaskId
            ? updateTask(task, { title: trimmedTitle, description })
            : task,
        ),
      );
      setEditingTaskId(null);
    }

    setTitle('');
    setDescription('');
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTaskId === id) {
      setEditingTaskId(null);
      setTitle('');
      setDescription('');
    }
  };

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? updateTask(task, { completed: !task.completed }) : task,
      ),
    );
  };

  const handleStartEdit = (taskId) => {
    const taskToEdit = tasks.find((task) => task.id === taskId);
    if (!taskToEdit) return;

    setEditingTaskId(taskToEdit.id);
    setTitle(taskToEdit.title);
    setDescription(taskToEdit.description ?? '');
  };

  const isEditing = editingTaskId !== null;

  return {
    tasks,
    title,
    description,
    isEditing,
    setTitle,
    setDescription,
    handleSubmit,
    handleDeleteTask,
    handleToggleComplete,
    handleStartEdit,
  };
}

