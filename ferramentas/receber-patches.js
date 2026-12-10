// Confere e grava os patches que o robô do n8n manda (antes no servidor da VPS, agora no GitHub Actions).
// Uso: node ferramentas/receber-patches.js
// Lê cada entrada/*.json ({ patch, textoAnuncio }), confere o patch (só campos conhecidos, com tipo e tamanho),
// grava em patches.js, guarda o texto do anúncio em historico/anuncios/n8n/ e a foto dos dados de antes em estado/
// (o impacto na tier list sai da diferença entre essa foto e os dados novos). Patch recusado vai para
// historico/anuncios/n8n/recusados/ com a lista de erros e não entra no site.
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..');
function carregar(arq, chave) {
  const ctx = { self: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(SITE, arq), 'utf8'), ctx, { timeout: 5000 });
  return ctx.self[chave];
}
function gravarAtomico(arq, texto) {
  const tmp = arq + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, texto);
  fs.renameSync(tmp, arq);
}

// ---------- validação do patch que vem do n8n ----------
// Só passam os campos conhecidos, com tipo e tamanho conferidos. A página mostra tudo escapado, mas o servidor também limita.
const CATS = new Set(['buff', 'nerf', 'ajuste', 'novo', 'correcao']);
function validarPatch(p) {
  const D = carregar('dados.js', 'DADOS');
  const erros = [];
  const txt = (v, nome, max, obrig = true) => {
    if (v === undefined || v === null || v === '') { if (obrig) erros.push(`${nome} é obrigatório`); return undefined; }
    if (typeof v !== 'string') { erros.push(`${nome} precisa ser texto`); return undefined; }
    if (v.length > max) erros.push(`${nome} passa de ${max} caracteres`);
    return v;
  };
  const num = (v, nome, existe) => {
    if (!Number.isInteger(v)) { erros.push(`${nome} precisa ser número inteiro`); return undefined; }
    if (existe && !existe(v)) erros.push(`${nome} ${v} não existe nos dados`);
    return v;
  };
  const especie = d => !!D.especies[d], golpe = g => !!D.golpes[g];
  // Pokémon e golpes podem vir pelo número ou pelo nome (como na Poképédia). Nome que não existe nos dados sai da lista
  // e vira aviso: o texto do item continua, só não fica o vínculo com a ficha.
  const norm = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/♀/g, 'f').replace(/♂/g, 'm').replace(/[^a-z0-9]/g, '');
  const indice = obj => { const m = new Map(); for (const [id, x] of Object.entries(obj)) for (const n of [x.name, x.key]) if (n && !m.has(norm(n))) m.set(norm(n), +id); return m; };
  const nomesEsp = indice(D.especies), nomesGolpe = indice(D.golpes);
  const avisos = [];
  const resolver = (v, nome, existe, nomes, rotulo) => {
    if (typeof v === 'string' && v.trim()) {
      const id = nomes.get(norm(v));
      if (id === undefined) { avisos.push(`${nome}: ${rotulo} "${v.slice(0, 40)}" não existe nos dados, ficou sem vínculo`); return undefined; }
      return id;
    }
    return num(v, nome, existe);
  };
  const out = {};
  out.id = txt(p.id, 'id', 20);
  if (out.id && !/^\d{4}-\d{2}-\d{2}(-\d{1,4})?$/.test(out.id)) erros.push('id precisa ser AAAA-MM-DD ou AAAA-MM-DD-n (n com até 4 dígitos, ex.: hora HHMM)');
  out.data = txt(p.data, 'data', 10);
  if (out.data && !/^\d{4}-\d{2}-\d{2}$/.test(out.data)) erros.push('data precisa ser AAAA-MM-DD');
  out.titulo = txt(p.titulo, 'titulo', 120);
  out.fonte = txt(p.fonte, 'fonte', 200);
  out.resumo = txt(p.resumo, 'resumo', 600);
  const nota = txt(p.nota, 'nota', 600, false); if (nota) out.nota = nota;
  // Operações por cima dos dados e reconstrução do "antes" (ver aplicar-patches.js e ferramentas/impacto.js).
  const ops = (lista, nome, permitidas) => {
    if (lista === undefined) return [];
    if (!Array.isArray(lista) || lista.length > 50) { erros.push(`${nome} precisa ser uma lista (até 50)`); return []; }
    return lista.map((o, i) => {
      const n = `${nome}[${i}]`;
      if (!o || !permitidas.includes(o.op)) { erros.push(`${n}: operação não permitida`); return null; }
      const r = { op: o.op };
      const campos = (c, validos) => {
        if (!c || typeof c !== 'object') { erros.push(`${n}: campos ausentes`); return {}; }
        const s = {};
        for (const [k, v] of Object.entries(c)) {
          if (!validos.includes(k)) { erros.push(`${n}: campo ${k} não permitido`); continue; }
          if (k === 'type' || k === 'category' || k === 'shape') { if (typeof v !== 'string' || v.length > 20) erros.push(`${n}.${k} inválido`); else s[k] = v; }
          else if (typeof v !== 'number' || !isFinite(v) || v < 0 || v > 10000) erros.push(`${n}.${k} precisa ser número entre 0 e 10000`);
          else s[k] = v;
        }
        return s;
      };
      if (o.op === 'lucroRegiao') { r.regioes = (o.regioes || []).filter(x => typeof x === 'string').slice(0, 10); r.mult = o.mult; }
      if (o.op === 'lucroCaca') { r.cacas = (o.cacas || []).filter(x => typeof x === 'string' && D.cacas.some(c => c.id === x)); r.mult = o.mult; if (r.cacas.length !== (o.cacas || []).length) erros.push(`${n}: caça desconhecida`); }
      if (['lucroRegiao', 'lucroCaca'].includes(o.op) && !(typeof o.mult === 'number' && o.mult > 0 && o.mult <= 10)) erros.push(`${n}.mult precisa ser número entre 0 e 10`);
      if (o.op === 'golpe') { r.id = num(o.id, `${n}.id`, golpe); r.campos = campos(o.campos, ['power', 'accuracy', 'cd', 'category', 'type', 'shape', 'cast', 'range', 'radius']); }
      if (o.op === 'base') { r.dex = num(o.dex, `${n}.dex`, especie); r.campos = campos(o.campos, ['hp', 'atk', 'def', 'spa', 'spd', 'spe']); }
      if (o.op === 'aprende') { r.dex = num(o.dex, `${n}.dex`, especie); r.golpe = num(o.golpe, `${n}.golpe`, golpe); r.nivel = num(o.nivel, `${n}.nivel`); }
      if (o.op === 'bonusVenda') { r.regioes = (o.regioes || []).filter(x => typeof x === 'string').slice(0, 10); if (!(typeof o.valor === 'number' && o.valor >= 1 && o.valor <= 10)) erros.push(`${n}.valor precisa ser entre 1 e 10`); else r.valor = o.valor; }
      if (o.op === 'corte') { r.cacas = (o.cacas || []).filter(x => typeof x === 'string' && D.cacas.some(c => c.id === x)); if (r.cacas.length !== (o.cacas || []).length) erros.push(`${n}: caça desconhecida`); if (!(typeof o.valor === 'number' && o.valor >= 0 && o.valor <= 1)) erros.push(`${n}.valor precisa ser entre 0 e 1`); else r.valor = o.valor; }
      if (o.op === 'esquece') { r.golpes = (o.golpes || []).map((g, j) => num(g, `${n}.golpes[${j}]`, golpe)); if (o.dex) r.dex = o.dex.map((d, j) => num(d, `${n}.dex[${j}]`, especie)); }
      if (o.sempre === true) r.sempre = true;
      return r;
    }).filter(Boolean);
  };
  out.dados = ops(p.dados, 'dados', ['lucroRegiao', 'lucroCaca', 'golpe', 'aprende', 'base']);
  const rev = ops(p.reverter, 'reverter', ['golpe', 'base', 'esquece', 'categoriaPorTipo', 'corte', 'bonusVenda']);
  if (rev.length) out.reverter = rev;
  const metodo = txt(p.impactoMetodo, 'impactoMetodo', 600, false); if (metodo) out.impactoMetodo = metodo;
  if (!Array.isArray(p.itens) || !p.itens.length || p.itens.length > 200) erros.push('itens precisa ser uma lista com 1 a 200 itens');
  out.itens = (Array.isArray(p.itens) ? p.itens : []).map((it, i) => {
    const n = `itens[${i}]`, r = {};
    if (!CATS.has(it?.cat)) erros.push(`${n}.cat precisa ser buff, nerf, ajuste, novo ou correcao`);
    r.cat = it?.cat;
    r.titulo = txt(it?.titulo, `${n}.titulo`, 120);
    if (it?.tierList === true) r.tierList = true;
    if (it?.golpeNovo === true) r.golpeNovo = true;
    r.texto = txt(it?.texto, `${n}.texto`, 4000);
    if (it?.mudancas !== undefined) {
      if (!Array.isArray(it.mudancas) || it.mudancas.length > 30) erros.push(`${n}.mudancas precisa ser lista (até 30)`);
      else r.mudancas = it.mudancas.map((m, j) => {
        const x = { o: txt(m?.o, `${n}.mudancas[${j}].o`, 120) };
        const a = txt(m?.antes, `${n}.mudancas[${j}].antes`, 120, false); if (a) x.antes = a;
        x.depois = txt(m?.depois, `${n}.mudancas[${j}].depois`, 160);
        return x;
      });
    }
    if (it?.pokemon !== undefined) {
      if (!Array.isArray(it.pokemon) || it.pokemon.length > 60) erros.push(`${n}.pokemon precisa ser lista (até 60)`);
      else r.pokemon = [...new Set(it.pokemon.map((d, j) => resolver(d, `${n}.pokemon[${j}]`, especie, nomesEsp, 'Pokémon')).filter(x => x !== undefined))];
      if (!r.pokemon?.length) delete r.pokemon;
    }
    if (it?.golpe !== undefined && it.golpe !== null && it.golpe !== '') { const g = resolver(it.golpe, `${n}.golpe`, golpe, nomesGolpe, 'golpe'); if (g !== undefined) r.golpe = g; }
    if (it?.regioes !== undefined) r.regioes = (Array.isArray(it.regioes) ? it.regioes : []).filter(x => typeof x === 'string' && x.length < 40).slice(0, 10);
    const obs = txt(it?.obs, `${n}.obs`, 1000, false); if (obs) r.obs = obs;
    return r;
  });
  const orig = txt(p.original, 'original', 40000, false); if (orig) out.original = orig;
  return { patch: out, erros, avisos };
}

function gravarPatch(patch) {
  const arq = path.join(SITE, 'patches.js');
  const fonte = fs.readFileSync(arq, 'utf8');
  const lista = carregar('patches.js', 'PATCHES') || [];
  const antigo = lista.find(x => x.id === patch.id);
  const nova = lista.filter(x => x.id !== patch.id);
  nova.push(patch); // sem 'impacto': o ferramentas/impacto.js calcula na tarefa
  nova.sort((a, b) => b.data.localeCompare(a.data) || b.id.localeCompare(a.id));
  const cab = fonte.match(/^[\s\S]*?(?=self\.PATCHES)/)[0];
  fs.mkdirSync(path.join(SITE, 'historico', 'anuncios', 'n8n', 'substituidos'), { recursive: true });
  if (antigo) fs.writeFileSync(path.join(SITE, 'historico', 'anuncios', 'n8n', 'substituidos', `${patch.id}-${Date.now()}.json`), JSON.stringify(antigo, null, 1));
  gravarAtomico(arq, cab + 'self.PATCHES = ' + JSON.stringify(nova, null, 1) + ';\n');
  return !!antigo;
}


// ---------- entrada ----------
const ENTRADA = path.join(SITE, 'entrada'), N8N = path.join(SITE, 'historico', 'anuncios', 'n8n');
const arquivos = fs.existsSync(ENTRADA) ? fs.readdirSync(ENTRADA).filter(f => f.endsWith('.json')).sort() : [];
let publicados = 0;
for (const f of arquivos) {
  const arq = path.join(ENTRADA, f);
  let corpo;
  try { corpo = JSON.parse(fs.readFileSync(arq, 'utf8')); } catch (e) { corpo = null; }
  const { patch, erros, avisos } = corpo ? validarPatch(corpo.patch || corpo) : { patch: {}, erros: ['JSON inválido'], avisos: [] };
  if (erros.length) {
    fs.mkdirSync(path.join(N8N, 'recusados'), { recursive: true });
    fs.writeFileSync(path.join(N8N, 'recusados', f), JSON.stringify({ erros, avisos, corpo }, null, 1));
    fs.unlinkSync(arq);
    console.log(`RECUSADO ${f}: ${erros.join('; ')}`);
    continue;
  }
  // Foto dos dados de antes do anúncio (só a primeira vez: anúncio editado mantém a foto original).
  fs.mkdirSync(path.join(SITE, 'estado'), { recursive: true });
  const foto = path.join(SITE, 'estado', `antes-${patch.id}.js`);
  if (!fs.existsSync(foto)) fs.copyFileSync(path.join(SITE, 'dados.js'), foto);
  fs.mkdirSync(N8N, { recursive: true });
  if (typeof corpo.textoAnuncio === 'string') fs.writeFileSync(path.join(N8N, `${patch.id}.txt`), corpo.textoAnuncio.slice(0, 60000));
  const substituiu = gravarPatch(patch);
  fs.unlinkSync(arq);
  publicados++;
  console.log(`PUBLICADO ${patch.id}${substituiu ? ' (substituiu o anterior)' : ''}${avisos.length ? ' | avisos: ' + avisos.join('; ') : ''}`);
}
console.log(`${publicados} patch(es) publicado(s), ${arquivos.length - publicados} recusado(s).`);
