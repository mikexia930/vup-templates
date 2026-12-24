import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 使用项目已有的 Node 测试运行器。
import { test } from 'node:test';
import { createTasks, filterTasks } from './tasks.ts';

test('完成任务后，它从待完成列表移到已完成列表，原列表顺序不变', () => {
  const tasks = createTasks();
  const task = filterTasks(tasks, 'pending')[0];
  const all = [...tasks];
  task.done = true;
  assert.ok(!filterTasks(tasks, 'pending').includes(task));
  assert.ok(filterTasks(tasks, 'done').includes(task));
  assert.deepEqual(filterTasks(tasks, 'all'), all);
});

test('全部完成时待办为空，重新进入页面时有独立的初始数据', () => {
  const tasks = createTasks();
  for (const task of tasks) task.done = true;
  assert.deepEqual(filterTasks(tasks, 'pending'), []);
  assert.ok(createTasks().some((task) => !task.done));
});
