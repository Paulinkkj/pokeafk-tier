// Lê os dados do jogo direto da Poképédia do pokeafk.io, sem executar código do site.
// 1) baixa https://pokeafk.io/pokepedia/ e todos os arquivos .js que ela importa (os nomes mudam a cada deploy);
// 2) analisa cada arquivo e pega só as tabelas escritas como dados (literais.js);
// 3) reconhece cada tabela pelo FORMATO do conteúdo, não pelo nome da variável (que muda a cada deploy).
// Uso: node ler-pokeafk.js <pasta-para-os-downloads> <saida.json> [--local]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { tabelas } = require('./literais.js');

const BASE = 'https://pokeafk.io';
const [pasta, saida] = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!pasta || !saida) { console.error('uso: node ler-pokeafk.js <pasta-downloads> <saida.json>'); process.exit(1); }
fs.mkdirSync(pasta, { recursive: true });

// Arquivos que não têm dados de jogo: traduções para outras línguas e nomes traduzidos.
const PULAR = /^(de|en|es|fr|it|zh-CN|items|moves|natures|people|places|species|types|darkStyles|legal|browser|embed|walletTerms|ow-frames|pack)-[\w-]+\.js$/;

// --local: não baixa nada, usa os arquivos que já estão na pasta (para reprocessar sem rede).
const LOCAL = process.argv.includes('--local');
function baixar(url, destino) {
  if (LOCAL) return fs.readFileSync(destino, 'utf8');
  for (let tentativa = 1; ; tentativa++) {
    try {
      execFileSync('curl', ['-sSfL', '--max-time', '60', '-o', destino + '.tmp', url], { stdio: ['ignore', 'ignore', 'pipe'] });
      fs.renameSync(destino + '.tmp', destino);
      return fs.readFileSync(destino, 'utf8');
    } catch (e) {
      if (tentativa >= 3) throw new Error(`não consegui baixar ${url} depois de 3 tentativas`);
      execFileSync('sleep', [String(10 * tentativa)]);
    }
  }
}

// 1) páginas (Poképédia e o cliente do jogo, que tem as regras de combate por caça) + árvore de imports
const html = baixar(BASE + '/pokepedia/', path.join(pasta, 'pokepedia.html'));
const htmlJogo = baixar(BASE + '/', path.join(pasta, 'jogo.html'));
const fila = [...(html + htmlJogo).matchAll(/(?:src|href)="(\/assets\/[\w.-]+\.js)"/g)].map(m => m[1].split('/').pop());
const vistos = new Set(), arquivos = [];
while (fila.length) {
  const nome = fila.shift();
  if (vistos.has(nome) || PULAR.test(nome)) continue;
  vistos.add(nome);
  const destino = path.join(pasta, nome);
  const src = baixar(`${BASE}/assets/${nome}`, destino);
  arquivos.push({ nome, bytes: src.length });
  for (const m of src.matchAll(/(?:from|import\()\s*"\.\/([\w.-]+\.js)"/g)) fila.push(m[1]);
}

// 2) tabelas de todos os arquivos
const todas = [];
for (const a of arquivos) {
  const t = tabelas(path.join(pasta, a.nome));
  for (const [variavel, valor] of Object.entries(t)) todas.push({ arquivo: a.nome, variavel, valor, tam: JSON.stringify(valor).length });
}

// 3) reconhecimento pelo formato
const vals = v => (v && typeof v === 'object' ? Object.values(v) : []);
const todos = (v, f) => { const x = vals(v); return x.length > 0 && x.every(f); };
const obj = v => v && typeof v === 'object' && !Array.isArray(v);
const RECONHECER = {
  especies:     v => obj(v) && vals(v).length >= 386 && todos(v, e => e?.base && e?.learnset && e?.types),
  golpes:       v => obj(v) && vals(v).length >= 300 && todos(v, g => g && 'effect' in g && 'category' in g && 'power' in g),
  golpesCombate:v => obj(v) && vals(v).length >= 300 && todos(v, g => g && 'shape' in g && 'cd' in g),
  tipos:        v => obj(v) && v.fire && v.water && todos(v, x => obj(x) && vals(x).every(n => typeof n === 'number')),
  drops:        v => obj(v) && vals(v).length >= 386 && todos(v, l => Array.isArray(l) && l.every(d => Array.isArray(d) && typeof d[0] === 'string' && typeof d[1] === 'number')),
  itens:        v => obj(v) && vals(v).length >= 100 && todos(v, i => obj(i) && 'sell' in i && 'cat' in i),
  tms:          v => obj(v) && Object.keys(v).length > 10 && Object.keys(v).every(k => k.startsWith('tm-')) && todos(v, t => 'move' in t && Array.isArray(t.dex)),
  hms:          v => obj(v) && Object.keys(v).length > 2 && Object.keys(v).every(k => k.startsWith('hm-')) && todos(v, t => 'move' in t),
  megas:        v => obj(v) && vals(v).length > 5 && vals(v).filter(m => m?.form === 'mega' && m.base).length >= vals(v).length * 0.8,
  cacas:        v => Array.isArray(v) && v.length > 100 && v.every(c => c?.slots && c.region && c.levels),
  treinadores:  v => obj(v) && Object.keys(v).length > 500 && Object.keys(v).every(k => k.startsWith('TRAINER_')),
  ligas:        v => obj(v) && Array.isArray(v.regions) && v.regions.some(r => Array.isArray(r.gyms)),
  tmsSinnoh:    v => Array.isArray(v) && v.length > 40 && v.every(t => t?.item?.startsWith('tm-') && t.move && t.name) && v.some(t => t.box === true),
  lideresSinnoh:v => Array.isArray(v) && v.length === 8 && v.every(g => g?.key && g.badge && g.ace && Array.isArray(g.coaches)),
  config:       v => obj(v) && 'koExpMult' in v && 'combat' in v,
  curvasXp:     v => obj(v) && Array.isArray(v.medium_fast) && Array.isArray(v.fast),
  regioes:      v => Array.isArray(v) && v.length >= 5 && v.every(r => r?.id && r.name && 'ready' in r && r.size),
  tiersCaptura: v => obj(v) && Array.isArray(v[0]) && v[0].includes(150) && Object.keys(v).every(k => /^\d$/.test(k)) && todos(v, l => Array.isArray(l) && l.every(Number.isInteger)),
  xpExtraNivel: v => Array.isArray(v) && v.length > 10 && JSON.stringify(v[0]) === '[1,0]' && v.every(p => Array.isArray(p) && p.length === 2 && p.every(n => typeof n === 'number')),
  xpAlem100:    v => obj(v) && 'start' in v && 'middle' in v && 'target' in v && 'extraAtMiddle' in v,
  treinadorAcima225: v => obj(v) && Object.keys(v).join() === 'from,mult' && v.from > 100 && v.from < 340,
  treinadorOutland:  v => obj(v) && Object.keys(v).join() === 'from,mult,past' && obj(v.past),
  treinadorRampa:    v => obj(v) && Object.keys(v).join() === 'from,to,rate',
  precoHMs:     v => obj(v) && Object.keys(v).length > 2 && Object.keys(v).every(k => k.startsWith('hm-')) && todos(v, n => typeof n === 'number'),
  tmBox:        v => Array.isArray(v) && v.length > 5 && v.every(t => t?.item?.startsWith('tm-') && t.move && t.tm),
  missoes:      v => obj(v) && obj(v.dojo) && obj(v.dojo.freeItems),
  naturezas:    v => Array.isArray(v) && v.length === 25 && v.includes('Adamant') && v.includes('Hardy'),
  laboratorio:  v => obj(v) && 'baseLevel' in v && 'maxLevel' in v && 'minTrainerLevel' in v && 'pvpLevel' in v,
  ajustesFixos: v => Array.isArray(v) && v.length >= 1 && v.every(x => Array.isArray(x) && typeof x[0] === 'string' && obj(x[1]) && ('xp' in x[1] || 'bulk' in x[1] || 'quota' in x[1])),
  ajustesJohto: v => obj(v) && Object.keys(v).length > 3 && Object.keys(v).every(k => k.startsWith('johto-')) && todos(v, a => obj(a) && 'dex' in a && ('bulk' in a || 'xp' in a)),
  ajustesHoenn: v => obj(v) && Object.keys(v).length > 50 && todos(v, a => obj(a) && 'dex' in a && 'ko' in a && 'cut' in a),
  cacasOutland: v => Array.isArray(v) && v.length > 20 && v.every(c => typeof c?.id === 'string' && c.id.startsWith('outland-') && typeof c.tier === 'string' && Array.isArray(c.species)),
  ouroFronteira: v => obj(v) && Object.keys(v).length > 20 && Object.keys(v).every(k => /^frontier-\d+-[\w-]+$/.test(k)) && todos(v, a => Array.isArray(a) && a.length === 2 && a.every(n => typeof n === 'number')),
};
const DESCR = {
  especies: 'Pokémon: tipos, status base, golpes aprendidos por nível, EXP base, evoluções, taxa de captura.',
  golpes: 'Golpes: tipo, poder, precisão, PP, prioridade, efeito e chance do efeito, categoria.',
  golpesCombate: 'Golpes no combate em tempo real do pokeAFK: formato (melee, área, feixe...), alcance, recarga (cd, em s), conjuração (cast), esquivável, efeitos de status com chance e duração.',
  tipos: 'Tabela de tipos (multiplicador do atacante contra o defensor; 1 quando não aparece).',
  drops: 'Drops de cada Pokémon: [item, chance da tabela, quantidade]. O site mostra a chance ÷ 4.',
  itens: 'Itens: nome, preço de compra, venda, categoria, descrição.',
  tms: 'TMs: golpe e quais Pokémon aprendem.',
  hms: 'HMs: golpe e quais Pokémon aprendem.',
  megas: 'Megaevoluções: tipos, status base, pedra.',
  cacas: 'Caças: região, níveis, mapa e espécies com peso de aparição.',
  treinadores: 'Todos os treinadores do jogo: classe, dinheiro, time (espécie, nível, IV, golpes).',
  ligas: 'Estrutura de ginásios, Elite Four e campeões por região (quais treinadores).',
  config: 'Configuração geral do jogo: combate, XP por abate, economia das caças, captura, Outland, Fronteira etc.',
  curvasXp: 'Curvas de XP por ritmo de crescimento (XP total por nível).',
  regioes: 'Regiões do mapa.',
  tiersCaptura: 'Tier de captura de cada espécie (0 = lendários ... 5).',
  xpExtraNivel: 'Curva extra de XP do pokeAFK: [nível, XP a mais por nível], somada à curva clássica da espécie.',
  xpAlem100: 'XP extra dos níveis acima de 100 (Doce Dourado).',
  treinadorAcima225: 'Treinador: acima deste nível, cada nível pede mult× a XP da curva.',
  treinadorOutland: 'Treinador: multiplicadores da faixa da Outland (340+ e 400+).',
  treinadorRampa: 'Treinador: rampa de XP entre 340 e 400.',
  precoHMs: 'Preço das HMs na loja.',
  tmBox: 'TMs que saem da TM Box.',
  tmsSinnoh: 'TMs dos golpes de Sinnoh; box = sai da Sinnoh TM Box.',
  lideresSinnoh: 'Líderes de Sinnoh (nome, insígnia, tipo, nível do mais forte). O time sai de constantes.sinnoh.times.',
  missoes: 'Missões: nível, requisitos e prêmios (inclui os TMs grátis do Dojo).',
  naturezas: 'As 25 naturezas, na ordem do jogo (índice n: sobe ordemNatureza[n÷5], desce ordemNatureza[n%5]).',
  laboratorio: 'Boost do Laboratório: +1 IV por etapa até baseLevel, +0,5 até maxLevel.',
  ajustesFixos: 'Regras fixas por caça (cliente do jogo): selvagens ao mesmo tempo (quota), golpes, XP por espécie.',
  ajustesJohto: 'Caças de Johto com vida/Defesas (bulk) e XP ajustados.',
  ajustesHoenn: 'Caças de Hoenn: o XP da espécie principal é ajustado para o XP de treinador por abate ficar no alvo (ko); bulk = vida/Defesas; cut = corte do loot.',
  cacasOutland: 'Caças da Outland com a faixa (tier) de cada uma, que decide o teto de ₽ e a taxa de loot.',
  ouroFronteira: 'Batalha da Fronteira: [bulk, teto de ₽ por abate] de cada caça.',
};
const achadas = {}, usadas = new Set();
for (const [nome, teste] of Object.entries(RECONHECER)) {
  const cand = todas.filter(t => { try { return teste(t.valor); } catch { return false; } }).sort((a, b) => b.tam - a.tam);
  if (cand[0]) { achadas[nome] = cand[0]; usadas.add(cand[0]); }
}

// 4) Números que não são tabela: achados no código por uma âncora de texto e seguidos até o valor.
// Se uma âncora sumir (o jogo mudou o texto ou a regra), a constante fica ausente e a auditoria reprova.
const fontes = Object.fromEntries(arquivos.map(a => [a.nome, fs.readFileSync(path.join(pasta, a.nome), 'utf8')]));
const exportsDe = nome => { const ex = [...fontes[nome].matchAll(/export\{([^}]*)\}/g)].pop(); return ex ? Object.fromEntries(ex[1].split(',').map(b => { const [o, a] = b.trim().split(' as '); return [a ?? o, o]; })) : {}; };
function valorNumerico(src, local) {
  const m = src.match(new RegExp('[,;\\s{]' + local.replace(/\$/g, '\\$') + '=(-?[\\d.]+(?:e-?\\d+)?)(?=[,;])'));
  return m ? Number(m[1]) : undefined;
}
// Segue um apelido usado num arquivo (import {X as apelido}) até o número no arquivo que o exporta.
function seguir(arquivo, apelido) {
  const src = fontes[arquivo];
  const local = valorNumerico(src, apelido); if (local !== undefined) return local;
  for (const m of src.matchAll(/import\{([^}]*)\}from"\.\/([^"]+)"/g)) {
    for (const b of m[1].split(',')) {
      const [o, a] = b.trim().split(' as ');
      if ((a ?? o) === apelido && fontes[m[2]]) { const loc = exportsDe(m[2])[o]; if (loc) return valorNumerico(fontes[m[2]], loc); }
    }
  }
}
const shell = Object.keys(fontes).find(n => n.startsWith('shell-')), dadosJs = Object.keys(fontes).find(n => fontes[n].includes('extraAtTarget'));
function ancora(arquivo, regex) { const m = arquivo && fontes[arquivo].match(regex); return m || null; }
const constantes = { _como: 'Cada valor foi achado no código por uma âncora de texto (ver ler-pokeafk.js).' };
let m;
if ((m = ancora(shell, /você ganha \$\{Math\.round\(\(([\w$]+)-1\)\*100\)\}% a mais de EXP do que um Pokémon sozinho/))) constantes.treinadorMultAbate = seguir(shell, m[1]);
if ((m = ancora(dadosJs, /extraAtTarget:\d+\},[\w$]+=([\d.]+)/))) constantes.xpAlem100Taxa = Number(m[1]);
if ((m = ancora(dadosJs, /stage:\{ms:[\w$.]+,max:(\d+),up:(\d+)\}/))) constantes.estagio = { maxBaixo: Number(m[1]), maxCima: Number(m[2]) };
if ((m = ancora(dadosJs, /=new Set\((\["EFFECT_HIGH_CRITICAL"[^\]]*\])\);function [\w$]+\([\w$]+,[\w$]+=0\)\{return 1\/(\[[\d,]+\])/))) constantes.critico = { efeitosAlto: JSON.parse(m[1]), chance: JSON.parse(m[2]).map(n => 1 / n) };
const BONUS = { vip: 'VIP', boostXp: 'Boost de XP', discord: 'Discord vinculado', live: 'Bônus de live de XP', castelo: 'Hora do castelo de Cerulean', cla: 'Boost de XP do Clã' };
constantes.bonusXp = {};
for (const [k, rot] of Object.entries(BONUS)) if ((m = ancora(shell, new RegExp('\\["' + rot + '",`\\+\\$\\{Math\\.round\\(([\\w$]+)\\*100\\)\\}%`')))) constantes.bonusXp[k] = seguir(shell, m[1]);
if ((m = ancora(shell, /\["Boost da Guilda",`até \+\$\{([\w$]+)\}%`/))) { const v = seguir(shell, m[1]); if (v !== undefined) constantes.bonusXp.guildaMax = v / 100; }
if ((m = ancora(shell, /Crítico: 1 em (\d+) \(1 em (\d+) nos golpes de crítico alto\)/))) constantes.criticoTexto = [Number(m[1]), Number(m[2])];
if ((m = ancora(dadosJs, /"EFFECT_MULTI_HIT"&&t\.push\("Acerta de (\d) a (\d) vezes/))) constantes.multiHit = [Number(m[1]), Number(m[2])];
if ((m = ancora(dadosJs, /conf:\{ms:[\w$.]+,selfHitChance:([\d.]+)\}/))) constantes.confusaoFalha = Number(m[1]);
// Classe de IV: força extra pelo IV total (o jogo: total>=186 → ×1,05; >=163 → 1 + 0,025×(total−163)/22)
if ((m = ancora(dadosJs, /return a>=(\d+)\?([\d.]+):a>=(\d+)\?1\+([\d.]+)\*\(a-\d+\)\/(\d+):1\}function [\w$]+\([\w$]+,[\w$]+,[\w$]+,[\w$]+,[\w$]+=!1/))) constantes.classeIv = { perfeito: Number(m[1]), multPerfeito: Number(m[2]), de: Number(m[3]), ganho: Number(m[4]), passo: Number(m[5]) };
// Ordem dos atributos das naturezas: a lista declarada logo depois das 25 naturezas (há outras listas com os mesmos nomes)
if ((m = ancora(dadosJs, /"Quirky"\],[\w$]+=(\["\w+","\w+","\w+","\w+","\w+"\]);function/))) constantes.ordemNatureza = JSON.parse(m[1]);
// Natureza: ×1,1 no atributo que sobe e ×0,9 no que desce
if ((m = ancora(dadosJs, /return [\w$]+===[\w$]+\?([\w$]+):Math\.floor\(\1\*\(([\w$]+)===[\w$]+\?([\d.]+):\2===[\w$]+\?([\d.]+):1\)\)/))) constantes.natureza = { sobe: Number(m[3]), desce: Number(m[4]) };
// Lista de XP por caça de Kanto: ...[["kanto-kingler",99,.8],...].map(([a,e,t])=>[a,{xp:new Map([[e,t]])}])
// Só é lida se a transformação for exatamente essa (caça, espécie, multiplicador de XP).
for (const [nome, src] of Object.entries(fontes)) {
  const mm = src.match(/\.\.\.(\[\["kanto-[\w-]+",\d+,[\d.]+\](?:,\["[\w-]+",\d+,[\d.]+\])*\])\.map\(\(\[([\w$]+),([\w$]+),([\w$]+)\]\)=>\[\2,\{xp:new Map\(\[\[\3,\4\]\]\)\}\]\)/);
  if (mm) { constantes.xpPorCacaLista = JSON.parse(mm[1].replace(/,\./g, ',0.')); constantes.xpPorCacaArquivo = nome; }
}
// Nível real dos selvagens de Hoenn: round(x0 + (lv − n0) × (x1 − x0) / (n1 − n0)); nas outras regiões, o próprio nível
if ((m = ancora(dadosJs, /function [\w$]+\(e,a\)\{return e!=="(\w+)"\?a:Math\.round\(([\w$]+)\+\(a-([\w$]+)\)\*\(([\w$]+)-\2\)\/\(([\w$]+)-\3\)\)\}/))) {
  const [, regiao, x0, n0, x1, n1] = m, v = k => valorNumerico(fontes[dadosJs], k);
  constantes.nivelRegiao = { regiao, de: [v(n0), v(n1)], para: [v(x0), v(x1)] };
}
// XP do treinador por abate: máx(xp + 1, arredondar(xp × mult))
for (const [nome, src] of Object.entries(fontes)) {
  const mm = src.match(/=([\w$]+)=>\1>0\?Math\.max\(\1\+1,Math\.round\(\1\*([\w$]+)\)\):0/);
  if (mm) { const v = seguir(nome, mm[2]); if (v !== undefined) constantes.treinadorPorAbate = { mult: v, minimoMaisUm: true }; }
}
// Semente de Arceus: "ganha só X% da EXP" → objeto {keep:...} no arquivo que o exporta
if ((m = ancora(shell, /ganha só \$\{Math\.round\(([\w$]+)\.keep\*100\)\}% da EXP/))) {
  for (const im of fontes[shell].matchAll(/import\{([^}]*)\}from"\.\/([^"]+)"/g)) for (const b of im[1].split(',')) {
    const [o, a] = b.trim().split(' as ');
    if ((a ?? o) === m[1] && fontes[im[2]]) { const loc = exportsDe(im[2])[o]; const k = loc && fontes[im[2]].match(new RegExp('[,;\\s]' + loc.replace(/\$/g, '\\$') + '=\\{keep:([\\d.]+)\\}')); if (k) constantes.sementeKeep = Number(k[1]); }
  }
}

// Captura: quanto cada bola vale na conta da captura (preço na Poké Mart) e o valor da AFK Ball, que não é vendida.
// Tabela de preços da loja: {"poke-ball":5,"great-ball":20,"net-ball":60,"ultra-ball":130,potion:...}
for (const src of Object.values(fontes)) {
  const mm = src.match(/\{"poke-ball":(\d+),"great-ball":(\d+),"net-ball":(\d+),"ultra-ball":(\d+),potion:\d+/);
  if (mm) { constantes.precoBolas = { 'poke-ball': +mm[1], 'great-ball': +mm[2], 'net-ball': +mm[3], 'ultra-ball': +mm[4] }; break; }
}
// AFK Ball: número logo depois da lista de nomes das bolas ({..."afk-ball":{name:"AFK Ball"}},I=260).
for (const src of Object.values(fontes)) {
  const mm = src.match(/"afk-ball":\{name:"AFK Ball"\}\},[\w$]+=(\d+)[,;]/);
  if (mm) { if (constantes.precoBolas) constantes.precoBolas['afk-ball'] = +mm[1]; break; }
}
// Loot: taxa de loot das caças da Fronteira, logo antes da tabela de XP por abate de cada faixa ({300:3e3,...})
for (const [nome, src] of Object.entries(fontes)) {
  const mm = src.match(/[,;\s]([\w$]+)=([\d.]+),[\w$]+=\{300:[\d.e]+,320:/);
  if (mm) { constantes.lootFronteira = Number(mm[2]); break; }
}
// Loot: itens que valem 0 na conta de ₽ (Te = has(e) || !item ? 0 : sell)
for (const src of Object.values(fontes)) {
  const mm = src.match(/([\w$]+)=new Set\((\[[^\]]*\])\),[\w$]+=e=>\1\.has\(e\)\|\|![\w$]+\(e\)\?0:[\w$]+\[e\]\.sell/);
  if (mm) { constantes.itensSemValor = JSON.parse(mm[2]); break; }
}
// Loot: itens fora do teto de chance 1 e do bônus de venda por região (Mg / Sg)
for (const src of Object.values(fontes)) {
  const mm = src.match(/([\w$]+)=new Set\(\[([\w$]+),((?:"[\w-]+",?)+)\]\);function [\w$]+\(e,a,o=1\)\{if\(\1\.has\(e\)\)return a;/);
  if (mm) {
    const primeiro = src.match(new RegExp('(?<![\\w$.])' + mm[2].replace(/\$/g, '\\$') + '="([\\w-]+)"'));
    if (primeiro) constantes.itensForaDoTeto = [primeiro[1], ...JSON.parse('[' + mm[3] + ']')];
    break;
  }
}
// ---------- Sinnoh ("boreal" no código) ----------
// Tabela de tipos: o jogo guarda a tabela antiga e muda por cima, em código:
//   lista=["ghost","dark"];for(const e of lista)tabela[e].steel=1;let ligado=!0
// Só vale se o interruptor começa ligado.
for (const src of Object.values(fontes)) {
  const mm = src.match(/([\w$]+)=(\["[a-z]+"(?:,"[a-z]+")*\]);for\(const ([\w$]+) of \1\)[\w$]+\[\3\]\.([a-z]+)=([\d.]+);let [\w$]+=(!0|!1)/);
  if (mm) { constantes.tiposAjuste = mm[6] === '!0' ? JSON.parse(mm[2]).map(t => [t, mm[4], Number(mm[5])]) : []; break; }
}
// Golpes, times dos ginásios e da Liga: tabelas montadas por funções pequenas; aqui só se leem os números.
for (const src of Object.values(fontes)) {
  const fimGolpes = src.indexOf('shared/sinnohGolpes.ts'), iniLiga = src.indexOf('[{trainer:"TRAINER_BOREAL_LIGA_');
  if (fimGolpes < 0 || iniLiga < 0) continue;
  const bloco = src.slice(src.lastIndexOf('({m:', fimGolpes), fimGolpes), golpesDe = {};
  for (const x of bloco.matchAll(/[{,](?:(\d+)|"(\w+:\d+)"):[\w$]+\(\[(\d+(?:,\d+)*)\],"/g)) golpesDe[x[1] || x[2]] = x[3].split(',').map(Number);
  const mv = (quem, dex) => golpesDe[quem + ':' + dex] || golpesDe[dex];
  const marca = nome => { const r = src.match(new RegExp('[{,]' + nome + ':\\{(?:lab:\\d+,)?star:"(\\d+)",shiny:"(\\d+)"\\}')); return r ? r[2] : ''; };
  const sinnoh = { ginasios: {}, liga: [] };
  // Time do ginásio: níveis dados um a um, ou o do mais forte descendo de 2 em 2 (o - 2 × (n - 1 - r)).
  const passo = src.match(/lv:Array\.isArray\(([\w$]+)\)\?\1\[([\w$]+)\]:\1-(\d+)\*\(([\w$]+)\.length-1-\2\)/);
  if (passo) for (const x of src.matchAll(/[{,]([A-Z][a-z]+):[\w$]+\("\1",\[([\d,]+)\],(?:(\d+)|\[([\d,]+)\])\)/g)) {
    const dex = x[2].split(',').map(Number), lv = x[4] ? x[4].split(',').map(Number) : dex.map((_, i) => +x[3] - passo[3] * (dex.length - 1 - i)), sh = marca(x[1]);
    sinnoh.ginasios[x[1]] = dex.map((d, i) => ({ dex: d, lv: lv[i], moves: mv(x[1], d), shiny: sh[i] === '1' }));
  }
  for (const x of src.slice(iniLiga, iniLiga + 4000).matchAll(/trainer:"(TRAINER_BOREAL_LIGA_\w+)",name:"([^"]+)",[^[]*?team:[\w$]+\("\2",(\[\[[\d,\[\]]+\]\])\)/g)) {
    const sh = marca(x[2]);
    sinnoh.liga.push({ trainer: x[1], name: x[2], party: JSON.parse(x[3]).map(([d, lv], i) => ({ dex: d, lv, moves: mv(x[2], d), shiny: sh[i] === '1' })) });
  }
  constantes.sinnoh = sinnoh;
}
// Caças de Sinnoh: XP de treinador por abate no alvo teto × 1e6 ÷ abatesH, com o teto pela faixa de nível
// (e um teto próprio depois da 8ª insígnia); vida/Defesas (bulk) e golpes do selvagem por caça.
const numeros = t => JSON.parse(t.replace(/([\[,:])\./g, '$10.'));
for (const src of Object.values(fontes)) {
  // Desde 23/12/2026: teto por insígnia da caça, depois por faixa de nível; e o teto de ₽ por hora pela faixa de nível, com um próprio depois da 8ª insígnia.
  const lista = '\\[\\[0,[\\d.]+\\](?:,\\[\\d+,[\\d.]+\\])+\\]', id = '[\\w$]+';
  const mm = src.match(new RegExp(`(${id})=(\\[[\\d.,]+\\]),(${id})=(${lista}),(${id})=(\\d+),(${id})=(${lista}),(${id})=([\\d.]+),${id}=${id}\\.hunts\\.filter\\(${id}=>${id}\\.region==="boreal"\\);`));
  if (!mm) continue;
  const resto = src.slice(mm.index, mm.index + 4500), q = s => s.replace(/\$/g, '\\$');
  const bulk = resto.match(/=(\{"boreal-[\w-]+":[\d.]+(?:,"boreal-[\w-]+":[\d.]+)*\})/);
  // Confere que o código usa as listas do jeito que esta leitura supõe.
  const teto = new RegExp(`\\(${id},(${id})=0\\)=>${q(mm[1])}\\[\\1\\]\\?\\?${id}\\(${q(mm[3])},`).test(resto);
  const ouro = resto.match(new RegExp(`\\(${id},(${id})=0\\)=>\\1>=(\\d+)\\?${q(mm[9])}:${id}\\(${q(mm[7])},`));
  if (bulk && teto && ouro && resto.includes('.teto*1e6/' + mm[5]) && resto.includes('*1e6/' + mm[5] + '}')) constantes.cacasSinnoh = {
    porInsignia: numeros(mm[2]), faixas: numeros(mm[4]), abatesH: Number(mm[6]), bulk: numeros(bulk[1]),
    ouroFaixas: numeros(mm[8]), ouroFinal: Number(mm[10]), insigniaFinal: Number(ouro[2]) };
  else if (resto.includes('.teto*1e6/' + mm[5])) console.warn('AVISO: tabela de XP de Sinnoh achada, mas a conta mudou de forma', !!bulk, teto, !!ouro);
}
for (const src of Object.values(fontes)) {
  const mm = src.match(/=(\{"boreal-[\w-]+":\[\d+(?:,\d+)*\](?:,"boreal-[\w-]+":\[\d+(?:,\d+)*\])+\})/);
  if (mm) { constantes.golpesCacasSinnoh = JSON.parse(mm[1]); break; }
}
// Campos de dados que a leitura não conseguiu montar, em qualquer nível da configuração (a auditoria reprova os usados).
function camposFaltando(v, caminho, out) {
  if (!v || typeof v !== 'object') return out;
  if (v.__faltam) for (const k of v.__faltam) out.push(caminho + '.' + k);
  for (const [k, x] of Object.entries(v)) camposFaltando(x, caminho + '.' + k, out);
  return out;
}

const contar = v => Array.isArray(v) ? v.length : Object.keys(v).length;
const out = {
  _leia_me: {
    fonte: BASE + '/pokepedia/',
    lido_em: new Date().toISOString(),
    como: 'Arquivos do site baixados e analisados sem executar código. Cada tabela foi reconhecida pelo formato do conteúdo.',
    arquivos_lidos: arquivos,
    tabelas: Object.fromEntries(Object.entries(achadas).map(([k, t]) => [k, { itens: contar(t.valor), arquivo: t.arquivo, descricao: DESCR[k] }])),
    nao_encontradas: Object.keys(RECONHECER).filter(k => !achadas[k]),
    campos_da_config_que_nao_sao_dados: achadas.config?.valor.__faltam ?? [],
    campos_da_config_faltando: achadas.config ? camposFaltando(achadas.config.valor, 'config', []) : [],
  },
  ...Object.fromEntries(Object.entries(achadas).map(([k, t]) => [k, t.valor])),
  constantes,
  outras_tabelas: todas.filter(t => !usadas.has(t) && t.tam > 400).sort((a, b) => b.tam - a.tam)
    .map(t => ({ arquivo: t.arquivo, variavel: t.variavel, itens: contar(t.valor), amostra: JSON.stringify(t.valor).slice(0, 200) })),
};
fs.writeFileSync(saida, JSON.stringify(out, null, 1));
console.log('arquivos:', arquivos.length, '| tabelas reconhecidas:', Object.keys(achadas).join(', '));
console.log('não encontradas:', out._leia_me.nao_encontradas.join(', ') || 'nenhuma');
