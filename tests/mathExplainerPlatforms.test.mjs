import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../docs/.vitepress/theme/mathExplainerPlatforms.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const { installPrompt, mathExplainerPlatforms } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

test('the Chinese install prompt matches the two lines in the setup guide', () => {
  const guide = readFileSync(new URL('../docs/ai/skill/math-explainer.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
  assert.equal(installPrompt.zh, guide.match(/```text\n([\s\S]*?)\n```/)[1]);
});

test('desktop prompt links prefill exactly the localized clipboard text', () => {
  const clients = {
    'Claude Code': ['claude://code/new', 'q'],
    Codex: ['codex://new', 'prompt'],
    Cursor: ['cursor://anysphere.cursor-deeplink/prompt', 'text'],
  };
  for (const [name, [target, key]] of Object.entries(clients)) {
    const platform = mathExplainerPlatforms.find(item => item.name === name);
    assert.equal(platform.kind, 'prefill');
    for (const locale of ['zh', 'en']) {
      const url = new URL(platform.uri(locale));
      assert.equal(url.href.split('?')[0], target);
      assert.deepEqual([...url.searchParams], [[key, installPrompt[locale]]]);
    }
  }
});
