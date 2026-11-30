import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  lightColors,
  darkColors,
  lightShadows,
  darkShadows,
  spacing,
  radius,
  typography,
  zIndex,
  motion
} from '../dist/tokens.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '../dist/tokens.css');

function toKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function formatVars(prefix, obj, indent = '  ') {
  const lines = [];
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'object' && value !== null) {
      lines.push(...formatVars(`${prefix}-${toKebab(key)}`, value, indent));
    } else {
      lines.push(`${indent}--ui-${prefix}-${toKebab(key)}: ${value};`);
    }
  }
  return lines;
}

const css = [
  '/* Auto-generated from packages/tokens/src/tokens.ts — DO NOT EDIT DIRECTLY */',
  '',
  ':root {',
  '  color-scheme: light;',
  ...formatVars('color', lightColors),
  ...formatVars('shadow', lightShadows),
  ...formatVars('space', spacing),
  ...formatVars('radius', radius),
  `  --ui-font-sans: ${typography.fontSans};`,
  `  --ui-font-mono: ${typography.fontMono};`,
  ...formatVars('text', typography.size),
  ...formatVars('weight', typography.weight),
  ...formatVars('leading', typography.leading),
  ...formatVars('z', zIndex),
  ...formatVars('duration', motion.duration),
  ...formatVars('ease', motion.ease),
  '}',
  '',
  '[data-theme="dark"],',
  '.dark {',
  '  color-scheme: dark;',
  ...formatVars('color', darkColors),
  ...formatVars('shadow', darkShadows),
  '}',
  '',
  '@media (prefers-reduced-motion: reduce) {',
  '  :root {',
  '    --ui-duration-fast: 0ms;',
  '    --ui-duration-normal: 0ms;',
  '    --ui-duration-slow: 0ms;',
  '    --ui-duration-slower: 0ms;',
  '  }',
  '}',
  ''
].join('\n');

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, css, 'utf8');
console.log(`Generated ${outPath}`);
