import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const { MAKEFUN_INPUT_DIR: input, MAKEFUN_OUTPUT_DIR: output } = process.env;
for (const file of readdirSync(input))
  writeFileSync(output + '/' + file.slice(0, -3) + '.out', readFileSync(input + '/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
