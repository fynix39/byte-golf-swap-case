import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) writeFileSync('/output/' + name.slice(0, -3) + '.out', readFileSync('/input/' + name).map((b) => b^((b|32)-97>>>0<26)*32));
