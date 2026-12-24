export type DemoTaskStatus = 'pending' | 'in_progress' | 'done';
export type DemoTaskPriority = 'low' | 'medium' | 'high';

export interface DemoTask {
  id: number;
  title: string;
  summary: string;
  owner: string;
  status: DemoTaskStatus;
  priority: DemoTaskPriority;
  updatedAt: string;
  tags: string[];
}

interface DemoTaskResponse {
  code: number;
  message: string;
  data: DemoTask[];
}

export function useDemoTasks() {
  const { apiBase } = useRuntimeConfig().public;
  const url = apiBase
    ? `${apiBase.replace(/\/$/, '')}/template-demo/tasks`
    : '/api/template-demo/tasks';
  return useFetch(url, {
    timeout: 15000,
    transform(response: DemoTaskResponse) {
      if (response.code !== 0 || !Array.isArray(response.data)) {
        throw new Error(response.message || 'Invalid task response');
      }
      return response.data;
    },
  });
}
