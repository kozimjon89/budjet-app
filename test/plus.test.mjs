import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// Sahifadagi haqiqiy funksiyalarni nomi bo'yicha ajratib olamiz (har biri `function` dan boshlanib, qator boshidagi `}` yoki bir qatorda tugaydi)
function grab(name) {
  const m = html.match(new RegExp(`^function ${name}\\(.*(?:\\}$|\\n[\\s\\S]*?^\\}$)`, 'm'));
  assert.ok(m, `${name} funksiyasi topilmadi`);
  return m[0];
}
function plus(a, b) {
  const ctx = vm.createContext({});
  vm.runInContext(['parse', 'plusSum'].map(grab).join('\n'), ctx);
  return JSON.parse(JSON.stringify(ctx.plusSum(a, b)));
}
function editorHtml(row) {
  let out = '';
  const ctx = vm.createContext({
    ed: null, DEBT: 'QARZ', D: { inCats: ['Gold'], outCats: [{ name: 'Charity' }], wallets: ['Cash sum', 'Cash dollar'] },
    open: (h) => { out = h; }, shHead: String, esc: String, num: String, opt: () => '', wopts: () => '',
  });
  vm.runInContext(grab('editor'), ctx);
  ctx.editor({ sheet: 'out', cat: 'Charity', amount: 100000, wallet: 'Cash sum', note: '', date: '2026-12-27', to: '', rate: null, ...row });
  return out;
}

test("1. 100 000 ga 50 000 qo'shiladi", () => assert.deepEqual(plus('100\u00a0000', '50 000'), { amount: 150000, expr: '100000+50000' }));
test("2. bo'sh maydon summani o'zgartirmaydi", () => assert.deepEqual(plus('100 000', '  '), { amount: 100000 }));
test('3. vergulli kasr', () => assert.deepEqual(plus('10,5', '2,25'), { amount: 12.75, expr: '10.5+2.25' }));
test('4. bir nechta plus', () => assert.deepEqual(plus('100 000', '20 000+30 000'), { amount: 150000, expr: '100000+20000+30000' }));
for (const bad of ['abc', '50x', '0', '-5', '20+', '1,2,3']) test(`5. noto'g'ri qo'shimcha: ${bad}`, () => assert.ok(plus('100 000', bad).err));
test("5. noto'g'ri asosiy summa", () => assert.ok(plus('', '50 000').err));
test("6. maydon chiqim va kirimda bor, almashtirishda yo'q", () => {
  assert.match(editorHtml({}), /id="e_p"/);
  assert.match(editorHtml({ sheet: 'in', cat: 'Gold' }), /id="e_p"/);
  assert.doesNotMatch(editorHtml({ cat: 'Exchange', to: 'Cash sum' }), /id="e_p"/);
});
