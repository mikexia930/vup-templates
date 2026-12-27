#!/usr/bin/env node
import { Command } from 'commander';
import pkg from '../package.json' with { type: 'json' };
import { greet } from './commands/greet.js';

const program = new Command()
  .name(pkg.name)
  .version(pkg.version, '-v, --version')
  .description('命令行示例 / CLI example');

program.addCommand(greet);

if (process.argv.length === 2) program.help();
program.parse();
