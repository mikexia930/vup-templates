import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 使用 Node 内置测试运行器。
import { test } from 'node:test';
import { runnerImport } from 'vite';

async function loadConfig(entry) {
  const { module } = await runnerImport('./src/micro/config.ts', {
    configFile: false,
    envFile: false,
    define: { 'import.meta.env.VITE_QIANKUN_CHILD_ENTRY': JSON.stringify(entry) ?? 'undefined' },
  });
  return module;
}

test('未配置或只填空格时，基座不指定默认子应用', async () => {
  for (const entry of [undefined, '   ']) {
    const { childAppEntry } = await loadConfig(entry);
    assert.equal(childAppEntry, '');
  }
});

test('两种加载模式共用配置的入口，保留各自的路由前缀', async () => {
  const url = 'https://example.test/child/';
  const { autoMicroApp, manualMicroApp } = await loadConfig(` ${url} `);
  assert.equal(autoMicroApp.entry, url);
  assert.equal(manualMicroApp.entry, url);
  assert.equal(autoMicroApp.props.baseRoute, autoMicroApp.activeRule);
  assert.notEqual(manualMicroApp.props.baseRoute, autoMicroApp.activeRule);
});
