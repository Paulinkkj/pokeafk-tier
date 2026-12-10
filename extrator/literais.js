// Lê um arquivo JavaScript SEM executá-lo e devolve as tabelas de dados escritas como literais
// (objetos e listas só com números, textos e booleanos), indexadas pelo nome da variável.
// Referências a outras variáveis literais do mesmo arquivo são resolvidas. Campo que não é dado puro
// (chamada de função etc.) fica de fora e é anotado em obj.__faltam; item de lista vira null.
const fs = require('fs');
const acorn = require('acorn');
const walk = require('acorn-walk');

function tabelas(caminho) {
  const src = fs.readFileSync(caminho, 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
  const decl = new Map();
  // Todas as declarações com o escopo onde vivem: nomes curtos se repetem no código minificado,
  // então uma referência é resolvida pela declaração do escopo mais próximo que a contém.
  const porNome = new Map();
  walk.fullAncestor(ast, (n, _st, anc) => {
    if (n.type !== 'VariableDeclarator' || n.id.type !== 'Identifier' || !n.init) return;
    const escopo = [...anc].reverse().find(a => a !== n && /Function|Program|BlockStatement|StaticBlock/.test(a.type)) || ast;
    (porNome.get(n.id.name) || porNome.set(n.id.name, []).get(n.id.name)).push({ init: n.init, ini: escopo.start, fim: escopo.end, pos: n.start });
    if (n.init.type === 'ObjectExpression' || n.init.type === 'ArrayExpression' ||
        (n.init.type === 'CallExpression' && n.init.callee.type === 'MemberExpression' && n.init.callee.object.name === 'JSON')) {
      if (!decl.has(n.id.name)) decl.set(n.id.name, n.init);
    }
  });
  const declEm = (nome, pos) => {
    const l = (porNome.get(nome) || []).filter(d => d.ini <= pos && pos <= d.fim);
    if (!l.length) return null;
    l.sort((a, b) => (b.ini - a.ini) || (Math.abs(pos - a.pos) - Math.abs(pos - b.pos)));
    return l[0].init;
  };
  const cache = new Map(), visitando = new Set();
  const FALHA = Symbol('falha');
  // Interpretação limitada e sem efeitos: só monta dados. Nada do código do jogo é executado.
  // Aceita funções-seta de uma expressão usadas em map/filter, Object.fromEntries/entries/keys/values,
  // concat, textos com ${}, comparações, && || ?? e ?:, e acesso a campos de dados já montados.
  const SETA = Symbol('seta');
  let locais = [];
  const PROIBIDO = new Set(['__proto__', 'prototype', 'constructor']);
  const chamar = (f, args) => {
    if (!f || f[SETA] !== true) return FALHA;
    const quadro = new Map();
    const ligar = (padrao, v) => {
      if (!padrao) return true;
      if (padrao.type === 'Identifier') { quadro.set(padrao.name, v); return true; }
      if (padrao.type === 'ArrayPattern' && Array.isArray(v)) { padrao.elements.forEach((p, i) => ligar(p, v[i])); return true; }
      return false;
    };
    for (let i = 0; i < f.params.length; i++) if (!ligar(f.params[i], args[i])) return FALHA;
    const antes = locais; locais = [quadro, ...f.locais];
    try { return val(f.corpo); } finally { locais = antes; }
  };
  const ehDado = v => v === null || ['number', 'string', 'boolean', 'undefined'].includes(typeof v) || (typeof v === 'object' && v[SETA] !== true);
  function val(n) {
    switch (n.type) {
      case 'Literal': return n.regex ? FALHA : n.value;
      case 'TemplateLiteral': {
        let t = '';
        for (let i = 0; i < n.quasis.length; i++) {
          t += n.quasis[i].value.cooked;
          if (i < n.expressions.length) { const v = val(n.expressions[i]); if (v === FALHA || (typeof v !== 'string' && typeof v !== 'number')) return FALHA; t += v; }
        }
        return t;
      }
      case 'ArrowFunctionExpression':
        if (n.async || n.generator || n.body.type === 'BlockStatement') return FALHA;
        return { [SETA]: true, params: n.params, corpo: n.body, locais };
      case 'MemberExpression': {
        const o = val(n.object); if (o === FALHA || o === null || typeof o !== 'object' || o[SETA]) return FALHA;
        const k = n.computed ? val(n.property) : n.property.name;
        if (k === FALHA || PROIBIDO.has(k) || (typeof k !== 'string' && typeof k !== 'number')) return FALHA;
        if (Array.isArray(o) && k === 'length') return o.length;
        return Object.hasOwn(o, k) ? o[k] : undefined;
      }
      case 'LogicalExpression': {
        const a = val(n.left); if (a === FALHA) return FALHA;
        if (n.operator === '&&') return a ? val(n.right) : a;
        if (n.operator === '||') return a ? a : val(n.right);
        if (n.operator === '??') return a ?? val(n.right);
        return FALHA;
      }
      case 'ConditionalExpression': { const t = val(n.test); if (t === FALHA) return FALHA; return t ? val(n.consequent) : val(n.alternate); }
      case 'ChainExpression': return val(n.expression);
      case 'UnaryExpression': {
        if (n.operator === 'void') return undefined;
        const v = val(n.argument); if (v === FALHA) return FALHA;
        return n.operator === '!' ? !v : n.operator === '-' ? -v : n.operator === '+' ? +v : FALHA;
      }
      case 'Identifier': {
        if (n.name === 'undefined') return undefined;
        if (n.name === 'Infinity') return Infinity;
        for (const q of locais) if (q.has(n.name)) return q.get(n.name);
        return resolverEm(n.name, n.start);
      }
      case 'NewExpression': {
        // new Map([[k, v], ...]) vira objeto { k: v }
        if (n.callee.type === 'Identifier' && n.callee.name === 'Map' && n.arguments.length === 1) {
          const lista = val(n.arguments[0]);
          if (!Array.isArray(lista)) return FALHA;
          const out = {};
          for (const par of lista) { if (!Array.isArray(par) || par.length !== 2) return FALHA; out[par[0]] = par[1]; }
          return out;
        }
        if (n.callee.type === 'Identifier' && n.callee.name === 'Set' && n.arguments.length === 1) {
          const lista = val(n.arguments[0]);
          return Array.isArray(lista) ? [...new Set(lista)] : FALHA; // Set vira lista
        }
        return FALHA;
      }
      case 'CallExpression': {
        const c = n.callee;
        if (c.type === 'MemberExpression' && !c.computed) {
          const metodo = c.property.name;
          if (c.object.type === 'Identifier' && c.object.name === 'Object' && !locais.some(q => q.has('Object'))) {
            const a = n.arguments.length === 1 ? val(n.arguments[0]) : FALHA;
            if (a === FALHA) return FALHA;
            if (metodo === 'fromEntries' && Array.isArray(a)) { const o = {}; for (const par of a) { if (!Array.isArray(par) || PROIBIDO.has(par[0])) return FALHA; o[par[0]] = par[1]; } return o; }
            if (a && typeof a === 'object' && !a[SETA]) {
              if (metodo === 'entries') return Object.entries(a);
              if (metodo === 'keys') return Object.keys(a);
              if (metodo === 'values') return Object.values(a);
            }
            return FALHA;
          }
          const alvo = val(c.object);
          if (Array.isArray(alvo)) {
            const args = n.arguments.map(val);
            if (args.includes(FALHA)) return FALHA;
            if (metodo === 'concat') { if (!args.every(ehDado)) return FALHA; return alvo.concat(...args); }
            if (metodo === 'map' || metodo === 'filter' || metodo === 'flatMap') {
              const f = args[0], out = [];
              for (let i = 0; i < alvo.length; i++) {
                const r = chamar(f, [alvo[i], i, alvo]); if (r === FALHA) return FALHA;
                if (metodo === 'map') out.push(r); else if (metodo === 'filter') { if (r) out.push(alvo[i]); } else { if (Array.isArray(r)) out.push(...r); else out.push(r); }
              }
              return out;
            }
            return FALHA;
          }
        }
        if (c.type === 'MemberExpression' && c.object.name === 'JSON' && c.property.name === 'parse' && n.arguments.length === 1) {
          const txt = val(n.arguments[0]);
          if (typeof txt !== 'string') return FALHA;
          try { return JSON.parse(txt); } catch { return FALHA; }
        }
        return FALHA;
      }
      case 'BinaryExpression': {
        const a = val(n.left), b = val(n.right);
        if (a === FALHA || b === FALHA) return FALHA;
        const cmp = { '<': () => a < b, '>': () => a > b, '<=': () => a <= b, '>=': () => a >= b, '===': () => a === b, '!==': () => a !== b, '==': () => a == b, '!=': () => a != b }[n.operator];
        if (cmp) return (typeof a === 'object' && a !== null) || (typeof b === 'object' && b !== null) ? FALHA : cmp();
        if (n.operator === '+' && (typeof a === 'string' || typeof b === 'string') && ['string', 'number'].includes(typeof a) && ['string', 'number'].includes(typeof b)) return a + b;
        if (typeof a !== 'number' || typeof b !== 'number') return FALHA;
        return ({ '+': a + b, '-': a - b, '*': a * b, '/': a / b, '**': a ** b, '%': a % b })[n.operator] ?? FALHA;
      }
      case 'ArrayExpression': {
        const out = []; let pulados = 0;
        for (const e of n.elements) {
          if (!e) { out.push(null); continue; }
          if (e.type === 'SpreadElement') { const v = val(e.argument); if (Array.isArray(v)) out.push(...v); else pulados++; continue; }
          const v = val(e); out.push(v === FALHA || (v && v[SETA]) ? null : v);
        }
        if (pulados) Object.defineProperty(out, '__pulados', { value: pulados, enumerable: false });
        return out;
      }
      case 'ObjectExpression': {
        const out = {}, faltam = [];
        for (const p of n.properties) {
          if (p.type === 'SpreadElement') { const v = val(p.argument); if (v !== FALHA && v && typeof v === 'object') Object.assign(out, v); else faltam.push('...'); continue; }
          if (p.type !== 'Property' || p.computed || p.kind !== 'init') { faltam.push('?'); continue; }
          const k = p.key.type === 'Identifier' ? p.key.name : p.key.value;
          if (p.shorthand) { const v = val(p.value); if (v === FALHA || (v && v[SETA])) { faltam.push(k); continue; } out[k] = v; continue; }
          const v = val(p.value); if (v === FALHA || (v && v[SETA])) { faltam.push(k); continue; }
          out[k] = v;
        }
        if (faltam.length) Object.defineProperty(out, '__faltam', { value: faltam, enumerable: false });
        return out;
      }
      default: return FALHA;
    }
  }
  function avaliarDecl(init) {
    if (cache.has(init)) return cache.get(init);
    if (visitando.has(init)) return FALHA;
    visitando.add(init);
    const antes = locais; locais = [];
    let v;
    try { v = val(init); } finally { locais = antes; visitando.delete(init); }
    if (v !== null && typeof v === 'object' && v[SETA]) v = FALHA; // função não é dado
    cache.set(init, v);
    return v;
  }
  function resolverEm(nome, pos) { const init = declEm(nome, pos); return init ? avaliarDecl(init) : FALHA; }
  const out = {};
  for (const [nome, init] of decl) { const v = avaliarDecl(init); if (v !== FALHA) out[nome] = v; }
  return out;
}
module.exports = { tabelas };
