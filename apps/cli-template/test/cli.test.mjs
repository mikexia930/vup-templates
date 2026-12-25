import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
// eslint-disable-next-line test/no-import-node-test -- 测试实际构建后的命令。
import { test } from 'node:test';
import pkg from '../package.json' with { type: 'json' };

function run(...args) {
  const entry = fileURLToPath(new URL(`../${pkg.bin}`, import.meta.url));
  return spawnSync(process.execPath, [entry, ...args], { encoding: 'utf8' });
}

test('无参数显示帮助，名称和版本跟随包信息', () => {
  const help = run();
  assert.equal(help.status, 0);
  assert.ok(help.stdout.includes(`Usage: ${pkg.name} `));
  assert.equal(run('--help').stdout, help.stdout);
  assert.equal(run('--version').stdout.trim(), pkg.version);
});

test('问候命令支持中英文', () => {
  assert.equal(run('greet', 'Ada', '--lang', 'zh-CN').stdout.trim(), '你好，Ada！');
  assert.equal(run('greet', 'Ada', '--lang', 'en-US').stdout.trim(), 'Hello, Ada!');
});

test('参数错误只写 stderr 并以非零状态退出', () => {
  for (const args of [['--unknown'], ['greet'], ['greet', 'Ada', '--lang', 'invalid']]) {
    const result = run(...args);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /error:/);
  }
});
