import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
// eslint-disable-next-line test/no-import-node-test -- 模板仓库直接使用 Node 内置测试运行器。
import { test } from 'node:test';

// 在仓库外验证，避免父目录的 node_modules 掩盖缺失的依赖。
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'vup-workspace-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const file of [
    'package.json',
    'pnpm-workspace.yaml',
    'tsconfig.json',
    'postcss.config.js',
  ]) {
    copyFileSync(new URL(`../${file}`, import.meta.url), join(root, file));
  }
  return root;
}

test('普通应用的名字可以带 uniapp- 前缀，只有独立模板被排除', (t) => {
  const cwd = fixture(t);
  for (const name of ['uniapp-admin', 'uniapp-template']) {
    const dir = join(cwd, 'apps', name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ name }));
  }
  const members = JSON.parse(execSync('pnpm list -r --depth -1 --json', { cwd, encoding: 'utf8' }));
  const names = members.map((member) => member.name);
  assert.ok(names.includes('uniapp-admin'));
  assert.ok(!names.includes('uniapp-template'));
});

test('uni-app 只安装自身依赖就能检查类型并构建 H5 和微信小程序', (t) => {
  const cwd = join(fixture(t), 'apps', 'uniapp-template');
  cpSync(new URL('./uniapp-template/', import.meta.url), cwd, {
    recursive: true,
    filter: (file) =>
      !['node_modules', 'dist', '.output', '.git'].includes(basename(file)) &&
      !basename(file).startsWith('.env'),
  });
  const options = { cwd, encoding: 'utf8' };
  execSync('pnpm install --ignore-workspace --frozen-lockfile', options);
  execSync('pnpm run type-check', options);
  execSync('pnpm run build:h5', options);
  execSync('pnpm run build:mp-weixin', options);
});
