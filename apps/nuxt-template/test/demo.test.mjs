import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// eslint-disable-next-line test/no-import-node-test -- 直接检查 Nuxt 生成的静态页面。
import { test } from 'node:test';

function html(route) {
  return readFileSync(new URL(`../.output/public/${route}index.html`, import.meta.url), 'utf8');
}

test('中英文首页分别跳转到对应语言的示例', () => {
  const target = html('').match(/url=([^"]+)"/i)?.[1];
  assert.match(target, /\/demo$/);
  const localized = target.replace(/\/demo$/, '/zh-CN/demo');
  assert.ok(html('zh-CN/').includes(`url=${localized}"`));
});

for (const [route, locale, title, firstTask] of [
  ['demo/', 'en-US', 'Task list', 'Define project structure'],
  ['zh-CN/demo/', 'zh-CN', '任务清单', '确定项目结构'],
]) {
  test(`${locale} 首屏显示翻译后的任务清单和完成状态`, () => {
    const page = html(route);
    assert.ok(page.includes(`lang="${locale}"`));
    const content = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(content?.includes(title));
    assert.ok(content.includes(firstTask));
    const checkboxes = content.match(/<input[^>]*type="checkbox"[^>]*>/g) ?? [];
    assert.equal(checkboxes.length, 3);
    assert.equal(checkboxes.filter((input) => input.includes('checked')).length, 1);
  });
}
