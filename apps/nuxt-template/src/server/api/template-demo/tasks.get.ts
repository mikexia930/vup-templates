export default defineEventHandler((event) => {
  const zh = getQuery(event).locale === 'zh-CN';
  return {
    code: 0,
    message: 'ok',
    data: [
      { id: 1, title: zh ? '确定项目结构' : 'Define project structure', status: 'done' },
      { id: 2, title: zh ? '检查移动端布局' : 'Check the mobile layout', status: 'in_progress' },
      { id: 3, title: zh ? '整理发布说明' : 'Write the release notes', status: 'pending' },
    ],
  };
});
