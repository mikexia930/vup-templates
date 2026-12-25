import type { DemoTask, DemoTaskResponse } from './types';

const demoTasks: DemoTask[] = [
  { id: 1, nameKey: 'shell', owner: 'Alice', status: 'done' },
  { id: 2, nameKey: 'layout', owner: 'Bob', status: 'active' },
  { id: 3, nameKey: 'native', owner: 'Carol', status: 'pending' },
  { id: 4, nameKey: 'sync', owner: 'Dave', status: 'active' },
];

export function fetchDemoTasks(): Promise<DemoTaskResponse> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        duration: 286,
        items: demoTasks,
        status: '200 OK',
      });
    }, 850);
  });
}
