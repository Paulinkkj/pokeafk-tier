// Converte a leitura do pokeafk.io (ler-pokeafk.js) no dados.js que o site usa.
// Mantém o formato do dados.js original (para calc.js funcionar sem mudança) e acrescenta 'regras',
// com as fórmulas de XP e de combate que a calculadora de XP/h usa.
// Uso: node gerar-dados.js <leitura.json> <saida dados.js>
const fs = require('fs');
const [entrada, saida] = process.argv.slice(2);
const L = JSON.parse(fs.readFileSync(entrada, 'utf8'));
const C = L.config;

const especies = Object.fromEntries(Object.entries(L.especies).map(([id, e]) => [id, {
  key: e.key, name: e.name, types: e.types, base: e.base, learnset: e.learnset, expYield: e.expYield,
  evo: [...new Set((e.evolutions || []).map(v => v.into))], growthRate: e.growthRate,
}]));

const golpes = Object.fromEntries(Object.entries(L.golpes).map(([id, g]) => {
  const c = L.golpesCombate[id] || {};
  const out = { name: g.name, type: g.type, power: g.power, accuracy: g.accuracy, category: g.category, effect: g.effect };
  out.key = g.key;
  if (c.power !== undefined && c.power !== g.power) out.powerCombate = c.power; // o jogo usa este poder quando o golpe não tem um fixo
  for (const k of ['cd', 'cast', 'shape']) if (k in c) out[k] = c[k];
  if (c.effect) out.fx = c.effect;
  if (c.offGcd) out.semVez = true; // sai mesmo logo depois de outro golpe: não gasta o intervalo geral
  if (c.volley) out.rajada = c.volley; // Ice Shard: tiros em sequência, o último com o dobro do poder
  for (const k of ['dodge', 'range', 'radius', 'hits', 'span']) if (k in c) out[k] = c[k];
  return [id, out];
}));

const itens = Object.fromEntries(Object.entries(L.itens).map(([k, i]) => [k, { name: i.name, sell: i.sell, cat: i.cat }]));

// Onde conseguir cada TM/HM: loja (HMs, com preço), Dojo (grátis na missão), TM Box, ou minigame (o resto).
const naBox = new Set(L.tmBox.map(t => t.item)), noDojo = new Set(Object.keys(L.missoes.dojo.freeItems));
const tms = {};
const boxSinnoh = new Set(L.tmsSinnoh.filter(t => t.box).map(t => t.item)), soSinnoh = new Set(L.tmsSinnoh.map(t => t.item));
// 'sinnoh' = sai da Sinnoh TM Box; 'sem' = o TM existe no jogo, mas a Poképédia não mostra nenhum lugar onde conseguir.
for (const t of [L.tms, L.hms]) for (const [k, v] of Object.entries(t)) {
  const fonte = k in L.precoHMs ? 'loja' : noDojo.has(k) ? 'dojo' : naBox.has(k) ? 'box' : boxSinnoh.has(k) ? 'sinnoh' : soSinnoh.has(k) ? 'sem' : 'mini';
  tms[k] = { move: v.move, dex: v.dex, preco: L.precoHMs[k] ?? 0, fonte };
}

const liga = {};
for (const r of L.ligas.regions) {
  if (r.id === 'boreal') continue; // Sinnoh: logo abaixo
  // O campeão de Kanto muda com o inicial escolhido: a liga cita uma versão (_FIRST_SQUIRTLE) e o jogo tem as outras.
  const variantes = k => { const m = k.match(/^(.*_FIRST_)[A-Z]+$/); return m ? Object.keys(L.treinadores).filter(x => x.startsWith(m[1])) : [k]; };
  const chaves = [...new Set([...r.gyms.map(g => g.trainer), ...r.league.map(l => l.trainer)].flatMap(variantes))];
  for (const k of chaves) {
    const t = L.treinadores[k];
    if (!t) continue;
    liga[k] = { name: t.name, cls: t.cls, region: r.id, party: t.party.map(p => ({ dex: p.dex, lv: p.lv, moves: p.moves })) };
  }
}

// Sinnoh: os times saem de constantes.sinnoh. shiny: no treinador, o shiny tem os status × shinyNpc (e não × 1,5).
const TS = L.constantes.sinnoh;
for (const g of L.lideresSinnoh) liga['TRAINER_BOREAL_' + g.key.toUpperCase() + '_LEADER'] = { name: g.name.toUpperCase(), cls: 'LEADER', region: 'boreal', party: TS.ginasios[g.key] };
for (const t of TS.liga) liga[t.trainer] = { name: t.name.toUpperCase(), cls: t.name === 'Cynthia' ? 'CHAMPION' : 'ELITE FOUR', region: 'boreal', party: t.party };

// Tabela de tipos já com a mudança que o jogo aplica em código (22/12/2026: Fantasma e Sombrio dão dano normal no Aço).
const tipos = JSON.parse(JSON.stringify(L.tipos));
for (const [atk, def, mult] of L.constantes.tiposAjuste) if (mult === 1) delete tipos[atk][def]; else tipos[atk][def] = mult;

const cap = C.capture;
const captura = {
  curve: cap.curve, first: cap.first, groups: cap.groups, speciesSale: cap.speciesSale, regionSale: cap.regionSale,
  regionFloor: cap.regionFloor, profitTo: cap.profitSchedule?.to, caughtLevel: C.caughtLevel, caughtMaxLevel: C.caughtMaxLevel,
  maxLevel: C.maxLevel, caughtStageLevel: C.caughtStageLevel, caughtRegionLevel: C.caughtRegionLevel, tier: L.tiersCaptura,
  // Calculadora de captura: preço do shiny, de IV Tier 1/IV100 e de espécies especiais; gasto que garante a bola; margem do jogo por dia.
  shiny: cap.shiny, shinyCatch: cap.shinyCatch, speciesCatch: cap.speciesCatch, ivCatch: cap.ivCatch, certainAt: cap.certainAt,
  profitSchedule: cap.profitSchedule, bolas: L.constantes.precoBolas,
};

// Chance de shiny nas caças: por Pokémon que aparece (config.shinyOdds), e o teto do multiplicador de boosts (shinyBonusCap).
const shiny = { chance: C.shinyOdds, teto: C.shinyBonusCap };

// slot = [espécie, peso, forma, [nível mín, nível máx] do slot]. main/hand/mode decidem a caça "de referência"
// de cada espécie no loot; brake é um freio de loot por caça (quando existe).
const cacas = L.cacas.map(c => {
  const o = { name: c.name, region: c.region, levels: c.levels, slots: c.slots.map(s => [s.dex, s.w, s.fm || '', s.lv || c.levels]), recLv: c.recLv, badge: c.badge, id: c.id, main: c.main };
  if (c.hand) o.hand = true;
  if (c.mode) o.mode = c.mode;
  if (c.brake !== undefined) o.brake = c.brake;
  // Requisitos da caça no site: ambiente (sea = mar aberto, pede Surf; underwater = fundo do mar, pede Mergulho),
  // água rasa (slot na água fora do mar: pede a roupa de Mergulhador) e vara, se for pesca.
  if (c.env) o.env = c.env;
  if (c.slots.some(s => s.on === 'surf' || s.on === 'water')) o.agua = 1;
  if (c.mode === 'fish' && c.rod) o.vara = c.rod;
  if (c.shinyOdds !== undefined) o.shinyOdds = c.shinyOdds; // caça com chance de shiny própria (0 = só pela chance geral da região)
  if (c.anyShiny !== undefined) o.anyShiny = c.anyShiny;
  return o;
});

// Regras para a calculadora de XP/h. Tudo vem da leitura: tabelas, config e as constantes achadas por âncora no código.
const K = L.constantes;
// Ajustes por caça (cliente do jogo, shared/huntCombatRules): selvagens ao mesmo tempo, XP por espécie e vida/Defesas (bulk).
const ajustesCaca = {};
const juntar = (id, a) => { const o = ajustesCaca[id] ||= {}; if (a.quota !== undefined) o.quota = a.quota; if (a.bulk !== undefined) o.bulk = a.bulk; if (a.xp) o.xp = { ...(o.xp || {}), ...a.xp }; };
for (const [id, a] of L.ajustesFixos) juntar(id, { quota: a.quota, xp: a.xp });
for (const [id, dex, mult] of K.xpPorCacaLista || []) juntar(id, { xp: { [dex]: mult } });
for (const [id, a] of Object.entries(L.ajustesJohto)) juntar(id, { bulk: a.bulk, xp: a.xp !== undefined ? { [a.dex]: a.xp } : undefined });
const idsCacas = new Set(L.cacas.map(c => c.id));
const ajusteSemCaca = Object.keys(ajustesCaca).filter(id => !idsCacas.has(id));
if (ajusteSemCaca.length) console.warn('AVISO: ajuste para caça que não existe na Poképédia:', ajusteSemCaca.join(', '));
// Sinnoh: alvo de XP de treinador por abate (ko), vida/Defesas (bulk) e golpes do selvagem de cada caça.
const CS = K.cacasSinnoh, ajustesSinnoh = {};
if (!CS) throw new Error('Tabela de XP das caças de Sinnoh não encontrada na leitura (constantes.cacasSinnoh): o jogo mudou o formato, ver ler-pokeafk.js.');
const daFaixa = (faixas, meio) => { let v = faixas[0][1]; for (const [n, t] of faixas) if (meio >= n) v = t; return v; };
for (const c of L.cacas) if (c.region === 'boreal') {
  const meio = (c.levels[0] + c.levels[1]) / 2, ins = c.badge || 0;
  const teto = CS.porInsignia[ins] ?? daFaixa(CS.faixas, meio), ouro = ins >= CS.insigniaFinal ? CS.ouroFinal : daFaixa(CS.ouroFaixas, meio);
  const o = ajustesSinnoh[c.id] = { dex: c.main, ko: teto * 1e6 / CS.abatesH, ouro: ouro * 1e6 / CS.abatesH };
  if (CS.bulk[c.id] !== undefined) o.bulk = CS.bulk[c.id];
  if (K.golpesCacasSinnoh[c.id]) o.golpes = K.golpesCacasSinnoh[c.id];
}
const regras = {
  curvasXp: L.curvasXp, xpExtraNivel: L.xpExtraNivel, xpAlem100: L.xpAlem100, xpAlem100Taxa: K.xpAlem100Taxa,
  treinador: { multAbate: K.treinadorMultAbate, acima225: L.treinadorAcima225, outland: L.treinadorOutland, rampa: L.treinadorRampa },
  veteran: C.veteran, maxLevel: C.maxLevel, shinyAtributos: C.shinyStats,
  atributos: { naturezas: L.naturezas, ordemNatureza: K.ordemNatureza, natureza: K.natureza, classeIv: K.classeIv, laboratorio: L.laboratorio }, sementeArceus: { ...C.arceusSeed, keep: K.sementeKeep },
  combate: { dmgScale: C.combat.dmgScale, gcd: C.combat.gcd, areaFactor: C.combat.areaFactor, dodge: C.combat.dodge, dodgeSoften: C.combat.dodgeSoften,
    packSpawn: C.combat.packSpawn, quotaPlus: C.combat.quotaPlus, wildsPorJogador: C.instanceWildsPerPlayer, wildSpawnEveryMs: C.wildSpawnEveryMs,
    stageMs: C.combat.stageMs, rechargeMs: C.combat.rechargeMs, estagio: K.estagio, critico: K.critico, multiHit: K.multiHit, confusaoFalha: K.confusaoFalha },
  bonusXp: { ...K.bonusXp, topIdle: C.topIdle?.xpBonus },
  treinadorPorAbate: K.treinadorPorAbate, nivelRegiao: K.nivelRegiao,
  ajustesCaca, ajustesHoenn: L.ajustesHoenn, ajustesSinnoh, shinyNpc: C.npcVisualShinyStats,
  bonusVendaRegiao: C.huntLoot?.regionSellBoost || {},
  // Loot das caças, como o jogo calcula (cliente do jogo, funções de loot): ver calc.js lootDaCaca.
  loot: {
    taxa: C.huntLoot?.rate, iniciantes: C.huntLoot?.beginnerSpecies, fimIniciante: C.huntLoot?.beginnerEndTrainerLv,
    tetoBase: C.huntLoot?.baseGoldPerKoCap, tetoCaca: C.huntLoot?.huntGoldPerKoCap, corte: C.huntLoot?.huntCut,
    fortesAvulsos: C.huntLoot?.strongStandaloneSpecies, bonusVendaRegiao: C.huntLoot?.regionSellBoost,
    comumPorNivel: C.huntEconomy?.commonByWildLevel, inicio: C.earlyLoot,
    outland: { taxa: C.outland?.lootRate, taxaCaca: C.outland?.lootRateHunt, teto: C.outland?.levelCap, faixaDaCaca: Object.fromEntries((L.cacasOutland || []).map(c => [c.id, c.tier])) },
    fronteira: { taxa: K.lootFronteira, teto: Object.fromEntries(Object.entries(L.ouroFronteira || {}).map(([id, [, ouro]]) => [id, ouro])) },
    semValor: K.itensSemValor, foraDoTeto: K.itensForaDoTeto,
  },
};
const faltando = ['lootFronteira', 'itensSemValor', 'itensForaDoTeto', 'treinadorMultAbate', 'xpAlem100Taxa', 'estagio', 'critico', 'multiHit', 'confusaoFalha', 'sementeKeep', 'classeIv', 'natureza', 'ordemNatureza', 'xpPorCacaLista', 'treinadorPorAbate', 'nivelRegiao', 'tiposAjuste', 'sinnoh', 'cacasSinnoh', 'golpesCacasSinnoh'].filter(k => K[k] === undefined);
if (faltando.length) { console.error('ERRO: constantes não encontradas no código do jogo:', faltando.join(', ')); process.exit(1); }

const D = {
  geradoEm: new Date().toISOString(), fonte: 'https://pokeafk.io/pokepedia/',
  especies, golpes, tipos, itens, drops: L.drops, liga, tms,
  xp: { mult: C.koExpMult, cut: C.koExpCut, floor: C.koExpFloor }, captura, shiny, cacas, regras,
};
fs.writeFileSync(saida, '// Gerado por extrator/gerar-dados.js a partir da Poképédia do pokeafk.io. Não edite à mão.\nself.DADOS = ' + JSON.stringify(D) + ';\n');
console.log('dados.js gerado:', Object.keys(especies).length, 'espécies,', Object.keys(golpes).length, 'golpes,', cacas.length, 'caças,', Object.keys(liga).length, 'treinadores de liga');
