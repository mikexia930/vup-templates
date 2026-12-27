import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
// eslint-disable-next-line test/no-import-node-test -- 模板仓库直接使用 Node 内置测试运行器。
import { test } from 'node:test';

// pnpm 递归执行时会跳过没有对应脚本的成员，检查模板仓库本身也要包含独立的 uni-app。
test('每个应用、共享包和示例都提供类型、lint 和格式检查', () => {
  const missing = [];
  for (const group of ['apps', 'packages', 'examples']) {
    const root = new URL(`../${group}/`, import.meta.url);
    for (const name of readdirSync(root)) {
      const file = new URL(`${name}/package.json`, root);
      if (!existsSync(file)) continue;
      const { scripts } = JSON.parse(readFileSync(file, 'utf8'));
      for (const command of ['type-check', 'lint', 'format:check']) {
        if (!scripts?.[command]) missing.push(`${group}/${name} 缺少 ${command}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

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

test('uni-app 独立安装后可构建四个默认平台，微信开启域名校验，App 不预设 Android 权限', (t) => {
  const cwd = join(fixture(t), 'apps', 'uniapp-template');
  cpSync(new URL('./uniapp-template/', import.meta.url), cwd, {
    recursive: true,
    filter: (file) =>
      !['node_modules', 'dist', '.output', '.git'].includes(basename(file)) &&
      !basename(file).startsWith('.env'),
  });
  const options = { cwd, encoding: 'utf8' };
  execSync('pnpm install --ignore-workspace --frozen-lockfile', options);
  execSync('pnpm test', options);
  execSync('pnpm run type-check', options);
  execSync('pnpm run build:h5', options);
  execSync('pnpm run build:mp-weixin', options);
  const output = (file) => JSON.parse(readFileSync(join(cwd, 'dist/build', file), 'utf8'));
  assert.equal(output('mp-weixin/project.config.json').setting.urlCheck, true);
  execSync('pnpm run build:mp-alipay', options);
  execSync('pnpm run build:app', options);
  const manifest = output('app/manifest.json');
  assert.deepEqual(manifest.plus.distribute?.google?.permissions ?? [], []);
});

test('Nest 基础模板不预装数据库或附带迁移与容器命令', () => {
  const root = new URL('./nest-template/', import.meta.url);
  const { dependencies, scripts } = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  assert.equal(dependencies.typeorm, undefined);
  assert.deepEqual(
    Object.keys(scripts).filter((key) => /^(?:docker|migration):/.test(key)),
    []
  );
  assert.equal(existsSync(new URL('docker-compose.yml', root)), false);
});
