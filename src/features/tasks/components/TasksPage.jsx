import TaskForm from './TaskForm';
import TaskList from './TaskList';
import { useTasks } from '../state/useTasks';

export default function TasksPage() {
  const {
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
  } = useTasks();

  return (
    <div className="app">
      <h1>Task Management</h1>

      <TaskForm
        title={title}
        description={description}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
        onSubmit={handleSubmit}
        isEditing={isEditing}
      />

      <hr />

      <TaskList
        tasks={tasks}
        onDeleteTask={handleDeleteTask}
        onToggleComplete={handleToggleComplete}
        onStartEdit={handleStartEdit}
      />
    </div>
  );
}

