// Monta o histórico de patch notes em patches.js a partir de:
//   historico/anuncios/*.txt      texto copiado do Discord (fonte)
//   historico/classificacao.txt   como cada tópico foi classificado (buff, nerf, ajuste, novidade, correção)
// Confere que todo tópico dos anúncios entrou em exatamente um item e que todo Pokémon e golpe citado existe nos dados.
// Patches que já estão em patches.js e não vêm do histórico (ex.: os do n8n) são mantidos como estão.
// O impacto na tier list já calculado é mantido; para recalcular, rode depois: node ferramentas/impacto.js
// Uso, na pasta do site: node ferramentas/montar-historico.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const { lerMensagens } = require('./ler-anuncios.js');
const raiz = path.join(__dirname, '..');
const ler = f => fs.readFileSync(path.join(raiz, f), 'utf8');

const ctx = { self: {} }; vm.createContext(ctx);
vm.runInContext(ler('dados.js'), ctx);
const D = ctx.self.DADOS;
vm.runInContext(ler('patches.js'), ctx);
const existentes = ctx.self.PATCHES || [];

const dexDe = nome => {
  const e = Object.entries(D.especies).find(([, s]) => s.name.toLowerCase() === nome.toLowerCase());
  if (!e) throw new Error(`Pokémon não encontrado nos dados: ${nome}`);
  return +e[0];
};
const golpeDe = nome => {
  const e = Object.entries(D.golpes).find(([, g]) => g.name.toLowerCase() === nome.toLowerCase());
  if (!e) throw new Error(`Golpe não encontrado nos dados: ${nome}`);
  return +e[0];
};
const dm = iso => iso.split('-').reverse().slice(0, 2).join('/');

// --- lê a classificação
const blocos = [];
let b = null;
ler('historico/classificacao.txt').split(/\r?\n/).forEach((l, n) => {
  if (!l.trim() || l.startsWith('#')) return;
  const erro = msg => { throw new Error(`classificacao.txt linha ${n + 1}: ${msg}`); };
  if (l.startsWith('@ ')) {
    const [msg, id, titulo, resumo] = l.slice(2).split(' | ').map(s => s.trim());
    if (!resumo) erro('cabeçalho incompleto');
    b = { msg, id, titulo, resumo, itens: [] }; blocos.push(b); return;
  }
  if (!b) erro('item antes do cabeçalho');
  const m = l.match(/^(nota|R|M|D|data|fonte): (.*)$/);
  if (m) { b[m[1]] = ['R', 'D'].includes(m[1]) ? JSON.parse(m[2]) : m[2]; return; }
  const partes = l.split(' | ');
  const [cat, titulo, refs] = partes.map(s => s.trim());
  if (!['buff', 'nerf', 'ajuste', 'novo', 'correcao'].includes(cat)) erro(`categoria inválida: ${cat}`);
  const extras = partes.length > 3 ? JSON.parse(partes.slice(3).join(' | ')) : {};
  b.itens.push({ cat, titulo, refs, extras, linha: n + 1 });
});

// --- texto do hotfix do Max (mensagem de admin, fora do padrão do bot)
function textoMax() {
  const linhas = ler('historico/anuncios/02-2026-11-10_a_11-20.txt').split(/\r?\n/);
  const i = linhas.findIndex(l => l.startsWith('Max [AFK]'));
  const fim = linhas.findIndex((l, j) => j > i && l.trim() === 'pokeAFK');
  return linhas.slice(i + 1, fim).join('\n').trim().replace(/ - liderança/, ' liderança');
}

const mensagens = lerMensagens();
const usados = new Map();
const expandir = (refs, msg, linha) => {
  if (refs === '-') return [];
  return refs.split(',').flatMap(r => {
    const m = r.trim().match(/^([NAC])(\d+)(?:-(\d+))?$/);
    if (!m) throw new Error(`linha ${linha}: tópico inválido ${r}`);
    const out = [];
    for (let k = +m[2]; k <= +(m[3] || m[2]); k++) {
      const t = msg[m[1]][k - 1];
      if (t === undefined) throw new Error(`linha ${linha}: ${m[1]}${k} não existe na mensagem`);
      const chave = `${msg.idx}:${m[1]}${k}`;
      if (usados.has(chave)) throw new Error(`linha ${linha}: ${m[1]}${k} já usado na linha ${usados.get(chave)}`);
      usados.set(chave, linha);
      out.push(t);
    }
    return out;
  });
};

const resolverOps = ops => (ops || []).map(o => {
  const r = { ...o };
  if (o.g !== undefined) { r.golpes = [].concat(o.g).map(golpeDe); delete r.g; if (o.op === 'golpe') { r.id = r.golpes[0]; delete r.golpes; } }
  if (o.pk !== undefined) { const d = [].concat(o.pk).map(dexDe); delete r.pk; if (o.op === 'base') r.dex = d[0]; else r.dex = d; }
  return r;
});

const gerados = blocos.map(bl => {
  let msg = null;
  if (bl.msg !== 'max') { msg = mensagens[+bl.msg]; if (!msg) throw new Error(`mensagem ${bl.msg} não existe`); msg.idx = +bl.msg; }
  const pub = msg?.publicado;
  const data = bl.data || pub?.data || msg.dataTitulo;
  const fonte = bl.fonte || `#anuncios do pokeAFK, ${pub ? dm(pub.data) + ' às ' + pub.hora : dm(msg.dataTitulo)}`;
  const itens = bl.itens.map(it => {
    const textos = msg ? expandir(it.refs, msg, it.linha) : [];
    const e = it.extras;
    const item = { cat: it.cat, titulo: it.titulo };
    if (e.tl) item.tierList = true;
    item.texto = e.texto || textos.join(' ');
    if (!item.texto) throw new Error(`linha ${it.linha}: item sem texto`);
    if (e.m) item.mudancas = e.m.map(([o, antes, depois]) => (antes ? { o, antes, depois } : { o, depois }));
    if (e.pk) item.pokemon = e.pk.map(dexDe);
    if (e.g) item.golpe = golpeDe(e.g);
    if (e.reg) item.regioes = e.reg;
    if (e.obs) item.obs = e.obs;
    return item;
  });
  const p = { id: bl.id, data, titulo: bl.titulo, fonte, resumo: bl.resumo };
  if (bl.nota) p.nota = bl.nota;
  p.dados = resolverOps(bl.D);
  if (bl.R) p.reverter = resolverOps(bl.R);
  if (bl.M) p.impactoMetodo = bl.M;
  p.itens = itens;
  p.original = msg ? msg.texto.join('\n') : textoMax();
  const velho = existentes.find(x => x.id === p.id);
  if (velho && velho.impacto !== undefined) p.impacto = velho.impacto;
  return p;
});

// --- confere que nenhum tópico ficou de fora
const faltando = [];
for (const bl of blocos) {
  if (bl.msg === 'max') continue;
  const msg = mensagens[+bl.msg];
  for (const s of ['N', 'A', 'C']) msg[s].forEach((t, k) => { if (!usados.has(`${+bl.msg}:${s}${k + 1}`)) faltando.push(`#${bl.msg} ${s}${k + 1}: ${t.slice(0, 60)}`); });
}
const semBloco = mensagens.map((m, i) => i).filter(i => !blocos.some(bl => +bl.msg === i));
if (faltando.length) throw new Error('Tópicos sem classificação:\n' + faltando.join('\n'));
const ids = new Set(gerados.map(p => p.id));
if (ids.size !== gerados.length) throw new Error('id repetido no histórico');

// Mensagens sem bloco precisam já existir em patches.js (ex.: 08/12, montado à mão).
for (const i of semBloco) {
  const m = mensagens[i];
  const d = m.publicado?.data || m.dataTitulo;
  if (!existentes.some(p => p.data === d)) throw new Error(`mensagem #${i} (${d}) não está na classificação nem em patches.js`);
}

const mantidos = existentes.filter(p => !ids.has(p.id));
const todos = [...mantidos, ...gerados].sort((a, b) => b.data.localeCompare(a.data) || b.id.localeCompare(a.id));
const cab = ler('patches.js').match(/^[\s\S]*?(?=self\.PATCHES)/)[0];
fs.writeFileSync(path.join(raiz, 'patches.js'), cab + 'self.PATCHES = ' + JSON.stringify(todos, null, 1) + ';\n');
const nItens = gerados.reduce((s, p) => s + p.itens.length, 0);
console.log(`${gerados.length} patches do histórico (${nItens} itens, ${usados.size} tópicos), ${mantidos.length} mantidos, ${todos.length} no total.`);
console.log('Mensagens que já estavam em patches.js:', semBloco.map(i => `#${i} ${mensagens[i].dataTitulo}`).join(', ') || 'nenhuma');
