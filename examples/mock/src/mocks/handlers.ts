import { delay, http, HttpResponse } from 'msw';

const tasks = [
  { id: 1, owner: 'Tech Lead', status: 'in_progress', title: 'Refine demo entry structure' },
  {
    id: 2,
    owner: 'Frontend Engineer',
    status: 'pending',
    title: 'Align module responsibility boundaries',
  },
  { id: 3, owner: 'Designer', status: 'done', title: 'Polish demo visual hierarchy' },
  { id: 4, owner: 'Architect', status: 'pending', title: 'Set API layering baseline' },
];

export const handlers = [
  http.get('/api/template-demo/tasks', async ({ request }) => {
    await delay(320);
    const forceError = new URL(request.url).searchParams.get('forceError');
    if (forceError === '1' || forceError === 'true') {
      return HttpResponse.json(
        { code: 5001, data: null, message: 'Mock: demo list failed, please verify error flow.' },
        { status: 500 }
      );
    }
    return HttpResponse.json({ code: 0, data: tasks, message: 'ok' });
  }),
];
