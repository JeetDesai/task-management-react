export function createTask({ title, description }) {
  return {
    id: Date.now(),
    title,
    description,
    completed: false,
  };
}

export function updateTask(task, changes) {
  return { ...task, ...changes };
}

