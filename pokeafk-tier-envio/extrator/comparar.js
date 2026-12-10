// Compara dois dados.js campo a campo (o novo pode ter campos a mais).
const vm = require('vm'), fs = require('fs');
const ler = f => { const c = { self: {} }; vm.runInNewContext(fs.readFileSync(f, 'utf8'), c); return c.self.DADOS; };
const [a, b] = process.argv.slice(2).map(ler);
const eq = (x, y) => JSON.stringify(x) === JSON.stringify(y);
const relat = {};
function cmp(nome, A, B, campos) {
  let dif = [], falta = [];
  for (const k of Object.keys(A)) {
    if (!(k in B)) { falta.push(k); continue; }
    const x = campos ? Object.fromEntries(campos.map(c => [c, A[k][c]])) : A[k];
    const y = campos ? Object.fromEntries(campos.map(c => [c, B[k][c]])) : B[k];
    if (!eq(x, y)) dif.push(k);
  }
  console.log(nome.padEnd(9), 'iguais:', Object.keys(A).length - dif.length - falta.length, '| diferentes:', dif.length, dif.slice(0, 6).join(' '), '| ausentes no novo:', falta.length, falta.slice(0, 6).join(' '));
}
cmp('especies', a.especies, b.especies, ['key', 'name', 'types', 'base', 'learnset', 'expYield', 'evo']);
cmp('golpes', a.golpes, b.golpes, ['name', 'type', 'power', 'accuracy', 'category', 'effect', 'cd', 'cast', 'shape', 'fx', 'dodge', 'range', 'radius']);
cmp('tipos', a.tipos, b.tipos); cmp('drops', a.drops, b.drops); cmp('liga', a.liga, b.liga); cmp('tms', a.tms, b.tms);
cmp('itens', a.itens, b.itens);
cmp('cacas', Object.assign({}, a.cacas), Object.assign({}, b.cacas));
console.log('xp       ', eq(a.xp, b.xp) ? 'igual' : 'DIFERENTE ' + JSON.stringify(b.xp));
for (const k of Object.keys(a.captura)) if (!eq(a.captura[k], b.captura[k])) console.log('captura.' + k, 'DIFERENTE:', JSON.stringify(a.captura[k]).slice(0, 120), '→', JSON.stringify(b.captura[k]).slice(0, 120));
console.log('chaves só no antigo:', Object.keys(a).filter(k => !(k in b)).join(' ') || 'nenhuma');
