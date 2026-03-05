export default function TaskForm({
  title,
  description,
  onTitleChange,
  onDescriptionChange,
  onSubmit,
  isEditing,
}) {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="Enter task title"
          />
        </label>
      </div>
      <div>
        <label>
          Description
          <textarea
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            placeholder="Enter task description"
          />
        </label>
      </div>
      <button type="submit">{isEditing ? 'Update Task' : 'Add Task'}</button>
      {isEditing && <span> Editing current task</span>}
    </form>
  );
}

