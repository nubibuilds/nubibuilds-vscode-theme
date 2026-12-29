// Language checks for NubiShell Prism.
// Runs the samples in language-cases.mjs through real TextMate grammars (from
// Shiki) and checks which palette role each token gets. This is the fallback
// without a language server; semantic highlighting is not involved.
// Exits non-zero when a token has the wrong colour.

import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHighlighter } from 'shiki';
import { palette as p, THEME_PATH } from './build-theme.mjs';
import { cases } from './language-cases.mjs';

if (!process.env.NUBI_VARIANT) {
  const result = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], {
    env: { ...process.env, NUBI_VARIANT: 'prism' },
    stdio: 'inherit',
  });
  process.exit(result.status ?? 1);
}
if (process.env.NUBI_VARIANT !== 'prism') {
  console.log('Language check: written for the rules of NubiShell Prism, skipped.');
  process.exit(0);
}

const theme = { ...JSON.parse(readFileSync(THEME_PATH, 'utf8')), name: 'theme' };
const highlighter = await createHighlighter({ themes: [theme], langs: Object.keys(cases) });

const roleOf = (hex) => Object.keys(p).filter((role) => p[role] === hex).join('/') || hex;
const trim = (text) => text.replace(/^[\s@#$."'({<[]+|[\s"')}\]:;.,>]+$/g, '');

/** Grammars split words in different places, so also join neighbours of one colour. */
function readTokens(code, lang) {
  const tokens = highlighter
    .codeToTokensBase(code, { lang, theme: 'theme', includeExplanation: true })
    .flatMap((line) => line.flatMap((token) => token.explanation.map((e) => ({ text: e.content, colour: token.color.toLowerCase() }))));
  const joined = [];
  tokens.forEach((token, start) => {
    let text = '';
    for (let i = start; i < tokens.length && i < start + 12 && tokens[i].colour === token.colour; i++) {
      text += tokens[i].text;
      joined.push({ text, colour: token.colour });
    }
  });
  return joined;
}

let checked = 0;
const failures = [];
for (const [lang, { code, expect }] of Object.entries(cases)) {
  const tokens = readTokens(code.join('\n'), lang);
  for (const [role, words] of Object.entries(expect)) {
    if (!(role in p)) throw new Error(`check-languages: unknown role "${role}" for ${lang}`);
    for (const word of words) {
      checked++;
      const found = tokens.filter((t) => t.text.trim() === word || trim(t.text) === word);
      if (found.some((t) => t.colour === p[role])) continue;
      const got = found.length ? `got ${[...new Set(found.map((t) => roleOf(t.colour)))].join(', ')}` : 'token not found';
      failures.push(`${lang}: "${word}" should be ${role}, ${got}`);
    }
  }
}

console.log('NubiShell Prism: language check\n');
console.log(`  grammars: ${Object.keys(cases).length}, tokens checked: ${checked}`);
if (failures.length) {
  console.log(`\n${failures.length} FAILURE(S):`);
  for (const f of failures) console.log(`  x ${f}`);
  process.exit(1);
}
console.log('\nAll language checks passed.');
