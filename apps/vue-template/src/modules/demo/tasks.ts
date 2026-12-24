export const filters = ['all', 'pending', 'done'] as const;
export type TaskFilter = (typeof filters)[number];

interface Task {
  id: string;
  done: boolean;
}

export function createTasks(): Task[] {
  return [
    { id: 'scope', done: true },
    { id: 'design', done: true },
    { id: 'api', done: false },
    { id: 'mobile', done: false },
    { id: 'release', done: false },
  ];
}

export function filterTasks(tasks: Task[], filter: TaskFilter) {
  if (filter === 'all') return tasks;
  return tasks.filter((task) => (filter === 'done' ? task.done : !task.done));
}
