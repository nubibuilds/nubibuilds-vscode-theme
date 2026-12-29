// Colour blindness checks for NubiShell Prism.
// Simulates full protanopia, deuteranopia and tritanopia and checks that the
// colours that matter stay apart. The other three themes rely on shades of one
// hue and were released without this requirement, so they are not checked.
// Exits non-zero when any pair is too close.

import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { palette as p } from './build-theme.mjs';

if (!process.env.NUBI_VARIANT) {
  const result = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], {
    env: { ...process.env, NUBI_VARIANT: 'prism' },
    stdio: 'inherit',
  });
  process.exit(result.status ?? 1);
}
if (process.env.NUBI_VARIANT !== 'prism') {
  console.log('Colour blindness check: only NubiShell Prism has this requirement, skipped.');
  process.exit(0);
}

// Machado, Oliveira and Fernandes (2009), severity 1.0, for linear RGB.
const simulations = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};

const linear = (hex) =>
  [1, 3, 5].map((i) => {
    const s = parseInt(hex.slice(i, i + 2), 16) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });

function lab([r, g, b]) {
  const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  const z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;
  const f = (v) => (v > 216 / 24389 ? Math.cbrt(v) : ((24389 / 27) * v + 16) / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}

const simulate = (hex, matrix) => {
  const rgb = linear(hex);
  return matrix.map((row) => Math.min(1, Math.max(0, row.reduce((sum, m, i) => sum + m * rgb[i], 0))));
};

function deltaE(a, b, matrix) {
  const [one, two] = [lab(simulate(a, matrix)), lab(simulate(b, matrix))];
  return Math.hypot(...one.map((v, i) => v - two[i]));
}

const pairsOf = (keys) => keys.flatMap((a, i) => keys.slice(i + 1).map((b) => [a, b]));

// Fourteen syntax roles cannot all stay apart for two-cone vision. The upright
// roles that fill most code must; parameters, `this`, decorators and comments
// are also italic, and tags sit between angle brackets.
const groups = [
  ['Main syntax roles', 9, pairsOf(['keyword', 'func', 'string', 'type', 'number', 'property', 'fg'])],
  ['Error, warning, information, success', 11, pairsOf(['coral', 'amber', 'cyan', 'accent'])],
  ['Neighbouring bracket levels', 15, [1, 2, 3, 4, 5, 6].map((i) => [`b${i}`, `b${(i % 6) + 1}`])],
];

console.log('NubiShell Prism: colour blindness check (CIE76 dE after simulation)\n');
let failures = 0;
for (const [name, min, pairs] of groups) {
  for (const [kind, matrix] of Object.entries(simulations)) {
    const measured = pairs.map(([a, b]) => ({ label: `${a} vs ${b}`, value: deltaE(p[a], p[b], matrix) }));
    const lowest = measured.reduce((low, m) => (m.value < low.value ? m : low));
    const failed = measured.filter((m) => m.value < min);
    failures += failed.length;
    console.log(
      `${failed.length ? 'FAIL' : 'ok  '}  ${name}, ${kind}: lowest ${lowest.value.toFixed(1)} (min ${min}), ${lowest.label}`,
    );
    for (const m of failed) console.log(`  x ${m.label}: ${m.value.toFixed(1)}`);
  }
}
console.log(failures ? `\n${failures} pair(s) too close.` : '\nAll colour blindness checks passed.');
process.exit(failures ? 1 : 0);
