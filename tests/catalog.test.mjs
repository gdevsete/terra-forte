import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const productsSource = await readFile(new URL('../js/produtos.js', import.meta.url), 'utf8');
const migration = await readFile(
  new URL('../supabase/migrations/20261208000000_initial_schema.sql', import.meta.url),
  'utf8',
);
const context = { window: {} };
vm.runInNewContext(productsSource, context);

const expected = new Map(context.window.PRODUTOS.map(({ id, preco }) => [id, preco.toFixed(2)]));
const seeded = new Map(
  [...migration.matchAll(/\('([^']+)',\s*'[^']*',\s*([0-9.]+)\)/g)]
    .map(([, id, price]) => [id, Number(price).toFixed(2)]),
);

assert.deepEqual([...seeded.keys()].sort(), [...expected.keys()].sort(), 'SQL seed must contain every catalog item exactly once.');
for (const [id, price] of expected) {
  assert.equal(seeded.get(id), price, `SQL seed price differs from the storefront for ${id}.`);
}

console.log(`Verified ${expected.size} catalog products and prices.`);
