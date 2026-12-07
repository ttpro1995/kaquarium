// Build-regression check (FR3): the root Vite config imports the Svelte and
// PWA plugins, so the root package.json must declare them as devDependencies.
// Today `npx vite build` only resolves them via hoisting from
// packages/u7-presentation/package.json devDependencies — a fragile accident
// of npm workspace hoisting, not a declared dependency.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const rootPkg = JSON.parse(
  readFileSync(join(rootDir, 'package.json'), 'utf8'),
);
const u7Pkg = JSON.parse(
  readFileSync(
    join(rootDir, 'packages', 'u7-presentation', 'package.json'),
    'utf8',
  ),
);

// Plugins imported by vite.config.ts (lines 4-5) and pinned in U7.
const required = [
  '@sveltejs/vite-plugin-svelte',
  'vite-plugin-pwa',
];

let failed = false;
for (const name of required) {
  const rootRange = rootPkg.devDependencies?.[name];
  const u7Range = u7Pkg.devDependencies?.[name];
  if (!rootRange) {
    console.error(
      `FAIL: root package.json devDependencies is missing ${name} ` +
        `(vite.config.ts imports it; only declared in packages/u7-presentation: ${u7Range ?? 'unpinned'})`,
    );
    failed = true;
  } else if (u7Range && rootRange !== u7Range) {
    console.error(
      `FAIL: root devDependency ${name}@${rootRange} drifts from U7 pin ${u7Range}`,
    );
    failed = true;
  } else {
    console.log(`OK: root devDependencies declares ${name}@${rootRange}`);
  }
}

if (failed) {
  process.exit(1);
}
console.log('root Vite plugin declarations match U7 pins');
