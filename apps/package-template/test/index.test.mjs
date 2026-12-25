import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
// eslint-disable-next-line test/no-import-node-test -- 使用 Node 内置测试运行器。
import { test } from 'node:test';

const { name } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const require = createRequire(import.meta.url);

test('ESM 和 CommonJS 入口均保留首次出现的顺序，不修改原数组', async () => {
  const input = Object.freeze([3, 1, 3, 2]);
  for (const { unique } of [await import(name), require(name)]) {
    assert.deepEqual(unique(input), [3, 1, 2]);
    assert.deepEqual(unique([]), []);
  }
});
