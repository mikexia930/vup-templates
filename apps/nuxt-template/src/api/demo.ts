interface DemoTask {
  id: number;
  title: string;
  status: 'pending' | 'in_progress' | 'done';
}

interface DemoTaskResponse {
  code: number;
  message: string;
  data: DemoTask[];
}

export function useDemoTasks() {
  const { locale } = useI18n();
  const { apiBase } = useRuntimeConfig().public;
  const url = apiBase
    ? `${apiBase.replace(/\/$/, '')}/template-demo/tasks`
    : '/api/template-demo/tasks';
  return useFetch(url, {
    query: apiBase ? {} : { locale: locale.value },
    timeout: 15000,
    transform(response: DemoTaskResponse) {
      if (response.code !== 0 || !Array.isArray(response.data)) {
        throw new Error(response.message || 'Invalid task response');
      }
      return response.data;
    },
  });
}
