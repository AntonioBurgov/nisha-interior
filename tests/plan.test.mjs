// The apartment plan and the prices: the drawing has to add up, or a client will notice before we do.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { FLAT, ROOMS, PACKAGES, area, total } = require('../assets/js/plan-core.js');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').replace(/\u00a0|&nbsp;/g, ' ');
const near = (a, b) => Math.abs(a - b) < 0.01;

test('the rooms fill the flat exactly', () => {
  assert.ok(near(ROOMS.reduce((n, r) => n + r.w * r.h, 0), FLAT.w * FLAT.h));
  assert.equal(FLAT.w * FLAT.h, FLAT.area);
});
test('no room leaves the flat or lies on another', () => {
  for (const r of ROOMS) assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= FLAT.w + 1e-9 && r.y + r.h <= FLAT.h + 1e-9, r.id);
  for (const a of ROOMS) for (const b of ROOMS) if (a !== b)
    assert.ok(a.x + a.w <= b.x + 1e-9 || b.x + b.w <= a.x + 1e-9 || a.y + a.h <= b.y + 1e-9 || b.y + b.h <= a.y + 1e-9, `${a.id} / ${b.id}`);
});
test('the printed areas come from the drawing', () => {
  for (const r of ROOMS) assert.equal(area(r), Math.round(r.w * r.h));
  assert.equal(area(ROOMS.find((r) => r.id === 'living')), 40);
});
test('every room says what we decide there and has its photo', () => {
  for (const r of ROOMS) {
    assert.ok(r.name && r.text && r.materials.length >= 2 && r.alt, r.id);
    assert.ok(fs.existsSync(new URL(`../assets/img/room-${r.id}.webp`, import.meta.url)), r.id);
  }
});
test('package totals for the example flat', () => {
  assert.deepEqual(PACKAGES.map((p) => total(p, FLAT.area)), [2024, 3864, 5336]);
});
test('the page and the rules show the same prices', () => {
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  for (const p of PACKAGES) {
    assert.ok(html.includes(`${p.perM2} €`), p.id);
    assert.ok(html.includes(`${fmt(total(p, FLAT.area))} €`), `${p.id} total`);
  }
});
