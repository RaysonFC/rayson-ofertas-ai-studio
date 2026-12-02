import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('function videoScript(');
const end = html.indexOf(';el("videoGenerate").onclick', start);
assert.ok(start >= 0 && end > start, 'videoScript source must exist');
const context = vm.createContext({});
vm.runInContext(html.slice(start, end), context);
const generate = context.videoScript;
for (const name of ['Calça Wide Leg', '😀'.repeat(150), 'A'.repeat(1000)]) {
  test('Shopee limit and safeguards: ' + name.slice(0, 20), () => {
    const result = generate(name, 'Shopee Vídeo');
    assert.ok(result.length <= 900);
    assert.match(result, /Bolsos traseiros somente atrás/);
    assert.match(result, /Não espelhe/);
    assert.match(result, /publicidade/);
  });
}
test('Mercado Livre uses its own instructions', () => {
  const result = generate('Produto', 'Mercado Livre');
  assert.match(result, /Mercado Livre/);
  assert.doesNotMatch(result, /carrinho da Shopee/);
});
