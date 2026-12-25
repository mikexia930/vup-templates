import { Command, Option } from 'commander';

export const greet = new Command('greet')
  .description('向指定的人问好 / Greet someone')
  .argument('<name>', '姓名 / Name')
  .addOption(
    new Option('-l, --lang <locale>', '语言 / Language')
      .choices(['zh-CN', 'en-US'])
      .default('zh-CN')
  )
  .action((name: string, { lang }: { lang: string }) => {
    console.log(lang === 'zh-CN' ? `你好，${name}！` : `Hello, ${name}!`);
  });
