import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// eslint-disable-next-line test/no-import-node-test -- 检查实际构建的静态页面。
import { test } from 'node:test';
import pkg from '../package.json' with { type: 'json' };

function page(path) {
  return readFileSync(new URL(`../.output/${path}.html`, import.meta.url), 'utf8');
}

for (const [prefix, lang] of [
  ['', 'zh-CN'],
  ['en/', 'en-US'],
]) {
  test(`${lang} 首页和文档页使用项目名称，提供本地搜索和对应语言的链接`, () => {
    const home = page(`${prefix}index`);
    const docs = page(`${prefix}docs`);
    for (const html of [home, docs]) {
      assert.ok(html.includes(`lang="${lang}"`));
      assert.ok(html.includes('id="local-search"'), '缺少本地搜索入口');
      assert.ok(html.match(/<title>(.*?)<\/title>/)?.[1].includes(pkg.name));
    }
    assert.ok(home.includes(`href="/${prefix}docs.html"`));
    assert.ok(docs.includes(`href="/${prefix}"`));
  });
}
