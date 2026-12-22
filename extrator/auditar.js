// Checagem dupla do dados.js antes de publicar. Reprova (sai com código 1) se:
//  1) a leitura não achou alguma tabela ou constante do jogo;
//  2) a estrutura está quebrada (contagens, referências entre tabelas);
//  3) apareceu regra, efeito de golpe ou formato que ninguém revisou (extrator/cobertura.json);
//  4) algum número real do jogo (extrator/testes.json) não bate com o cálculo.
// Também lista o que mudou em relação ao dados.js anterior.
// Uso: node auditar.js <leitura.json> <dados.js novo> [dados.js anterior] [--json relatorio.json]
const fs = require('fs'), vm = require('vm'), path = require('path');
const args = process.argv.slice(2), iJson = args.indexOf('--json');
const saidaJson = iJson >= 0 ? args.splice(iJson, 2)[1] : null;
const [arqLeitura, arqNovo, arqAntigo] = args;
const L = JSON.parse(fs.readFileSync(arqLeitura, 'utf8'));
const lerDados = f => { const c = { self: {} }; vm.runInNewContext(fs.readFileSync(f, 'utf8'), c); return c.self.DADOS; };
const D = lerDados(arqNovo), A = arqAntigo && fs.existsSync(arqAntigo) ? lerDados(arqAntigo) : null;
const COB = JSON.parse(fs.readFileSync(path.join(__dirname, 'cobertura.json'), 'utf8'));
const TES = JSON.parse(fs.readFileSync(path.join(__dirname, 'testes.json'), 'utf8')).testes;
const falhas = [], avisos = [], ok = [];
const checar = (cond, msg) => (cond ? ok : falhas).push(msg);

// 1) leitura
checar(!(L._leia_me.nao_encontradas || []).length, 'Todas as tabelas do jogo foram encontradas' + (L._leia_me.nao_encontradas?.length ? ': faltam ' + L._leia_me.nao_encontradas.join(', ') : ''));
const constantes = ['precoBolas', 'treinadorMultAbate', 'xpAlem100Taxa', 'estagio', 'critico', 'multiHit', 'confusaoFalha', 'sementeKeep', 'classeIv', 'natureza', 'ordemNatureza', 'xpPorCacaLista', 'treinadorPorAbate', 'nivelRegiao'];
const semConst = constantes.filter(k => L.constantes?.[k] === undefined);
{ // Calculadora de captura: as 5 bolas com valor, o gasto que garante a bola e a margem do jogo por dia.
  const pb = L.constantes?.precoBolas || {}, cap = L.config?.capture || {}, ps = cap.profitSchedule || {};
  const bolasOk = ['poke-ball', 'great-ball', 'net-ball', 'ultra-ball', 'afk-ball'].every(k => pb[k] > 0) && pb['poke-ball'] < pb['great-ball'] && pb['great-ball'] < pb['net-ball'] && pb['net-ball'] < pb['ultra-ball'] && pb['ultra-ball'] < pb['afk-ball'];
  checar(bolasOk, `Valor das bolas na captura em ordem crescente (${['poke-ball', 'great-ball', 'net-ball', 'ultra-ball', 'afk-ball'].map(k => pb[k]).join(' < ')})`);
  checar(cap.certainAt > 1 && cap.shiny > 0 && cap.shinyCatch && cap.ivCatch?.iv1 > 0 && cap.ivCatch?.iv100 && typeof ps.start === 'string' && ps.from > 0 && ps.to > 0 && typeof ps.stepPerDay === 'number',
    `Regras da captura completas (bola certa com ${cap.certainAt}× o preço, shiny, IV, margem ${ps.from} → ${ps.to})`);
}
{ // Chance de shiny das caças (aba Caças: tempo médio até o shiny).
  const c = L.config || {};
  checar(c.shinyOdds > 0 && c.shinyOdds < 1 && c.shinyBonusCap >= 1, `Chance de shiny nas caças (1 em ${c.shinyOdds ? Math.round(1 / c.shinyOdds) : '?'}, teto dos boosts ${c.shinyBonusCap}×)`);
}
checar(!semConst.length, 'Todas as constantes do código foram encontradas' + (semConst.length ? ': faltam ' + semConst.join(', ') : ''));
const bonusEsperados = ['vip', 'boostXp', 'discord', 'live', 'castelo', 'cla', 'guildaMax'];
const semBonus = bonusEsperados.filter(k => L.constantes?.bonusXp?.[k] === undefined);
checar(!semBonus.length, 'Todos os bônus de XP foram encontrados' + (semBonus.length ? ': faltam ' + semBonus.join(', ') : ''));

// 2) estrutura
const n = o => Object.keys(o || {}).length;
checar(n(D.especies) >= 386, `Espécies: ${n(D.especies)} (mínimo 386)`);
checar(n(D.golpes) >= 300, `Golpes: ${n(D.golpes)}`);
checar(D.cacas.length >= 500, `Caças: ${D.cacas.length}`);
checar(n(D.liga) >= 30, `Treinadores de liga: ${n(D.liga)}`);
const golpeFalta = Object.values(D.especies).flatMap(e => e.learnset.map(([, g]) => g)).filter(g => !D.golpes[g]);
checar(!golpeFalta.length, 'Todo golpe aprendido existe na tabela de golpes' + (golpeFalta.length ? ': faltam ' + [...new Set(golpeFalta)].join(', ') : ''));
const dexFalta = D.cacas.flatMap(c => c.slots.map(s => s[0])).filter(d => !D.especies[d]);
checar(!dexFalta.length, 'Toda espécie das caças existe' + (dexFalta.length ? ': faltam ' + [...new Set(dexFalta)].join(', ') : ''));
const semRec = D.cacas.filter(c => c.recLv === undefined);
checar(!semRec.length, 'Toda caça tem nível recomendado (define a faixa)' + (semRec.length ? `: ${semRec.length} sem` : ''));
const itemFalta = [...new Set(Object.values(D.drops).flat().map(d => d[0]))].filter(i => !D.itens[i]);
(itemFalta.length ? avisos : ok).push('Itens de drop com preço' + (itemFalta.length ? ': sem preço ' + itemFalta.join(', ') : ''));

// conferência com fatos conhecidos dos jogos: Adamant +Atq −AtE, Timid +Vel −Atq, Modest +AtE −Atq, Hardy neutra
{
  const A = D.regras.atributos, nat = nome => { const i = A.naturezas.indexOf(nome); return i < 0 ? null : [A.ordemNatureza[Math.floor(i / 5)], A.ordemNatureza[i % 5]]; };
  const ok2 = JSON.stringify([nat('Adamant'), nat('Timid'), nat('Modest'), nat('Jolly')]) === JSON.stringify([['atk', 'spa'], ['spe', 'atk'], ['spa', 'atk'], ['spe', 'spa']]);
  checar(ok2, 'Naturezas batem com os jogos (Adamant, Timid, Modest, Jolly)');
}

// Conferido na Poképédia em 22/12/2026: tabela de tipos (Aço não resiste mais a Fantasma e Sombrio) e níveis dos times de Sinnoh.
{
  const ef = (a, d) => D.tipos[a]?.[d] ?? 1;
  checar(ef('ghost', 'steel') === 1 && ef('dark', 'steel') === 1 && ef('fire', 'steel') === 2 && ef('poison', 'steel') === 0, 'Tabela de tipos com a regra do Aço de 22/12/2026');
  const S = Object.entries(D.liga).filter(([, t]) => t.region === 'boreal'), ruim = S.filter(([, t]) => !t.party || t.party.length !== 6 || t.party.some(p => !D.especies[p.dex] || !p.lv || p.moves?.length !== 4 || p.moves.some(g => !D.golpes[g]))).map(([k]) => k);
  checar(S.length === 13 && !ruim.length, `Sinnoh: 8 ginásios e 5 da Liga com time completo (${S.length})` + (ruim.length ? ': INCOMPLETOS ' + ruim.join(', ') : ''));
  const faixas = { ROARK: 425, GARDENIA: 439, FANTINA: 450, MAYLENE: 459, 'CRASHER WAKE': 470, BYRON: 481, CANDICE: 488, VOLKNER: 492, AARON: 487, BERTHA: 490, FLINT: 493, LUCIAN: 496, CYNTHIA: 500 };
  const fora = S.filter(([, t]) => faixas[t.name] !== Math.max(...(t.party || []).map(p => p.lv))).map(([, t]) => t.name);
  (fora.length ? avisos : ok).push('Nível máximo de cada líder de Sinnoh' + (fora.length ? ' mudou: ' + fora.join(', ') : ' igual ao do guia oficial'));
}

// regras de loot completas (o site copia a conta de loot do jogo; sem uma delas o ₽ por abate sai errado)
{
  const Lt = D.regras.loot || {}, falta = [];
  for (const k of ['taxa', 'iniciantes', 'fimIniciante', 'tetoBase', 'tetoCaca', 'corte', 'fortesAvulsos', 'bonusVendaRegiao', 'comumPorNivel', 'inicio', 'semValor', 'foraDoTeto']) if (Lt[k] === undefined || Lt[k] === null) falta.push(k);
  if (!Lt.outland?.taxa || !Lt.outland?.teto || !Object.keys(Lt.outland?.faixaDaCaca || {}).length) falta.push('outland');
  if (!Lt.fronteira?.taxa || !Object.keys(Lt.fronteira?.teto || {}).length) falta.push('fronteira');
  const hoennComCorte = Object.values(D.regras.ajustesHoenn || {}).filter(h => h.cut < 1).length;
  const corteHoenn = Object.keys(Lt.corte || {}).filter(k => k.startsWith('hoenn-')).length;
  if (corteHoenn !== hoennComCorte) falta.push(`corte de Hoenn (${corteHoenn} × ${hoennComCorte})`);
  checar(!falta.length, 'Regras de loot completas' + (falta.length ? ': FALTAM ' + falta.join(', ') : ''));
  const usados = ['config.huntLoot', 'config.huntEconomy', 'config.earlyLoot', 'config.combat', 'config.outland.lootRate', 'config.outland.levelCap', 'config.koExp', 'config.veteran'];
  const buracos = (L._leia_me.campos_da_config_faltando || []).filter(c => usados.some(u => c.startsWith(u)));
  checar(!buracos.length, 'Nenhuma regra usada no cálculo ficou sem ler' + (buracos.length ? ': SEM LER ' + buracos.join(', ') : ''));
}

// 3) cobertura
const novasConfig = Object.keys(L.config).filter(k => !COB.config[k]);
checar(!novasConfig.length, 'Toda regra da config foi revisada' + (novasConfig.length ? ': NOVAS ' + novasConfig.join(', ') : ''));
const novasCombate = Object.keys(L.config.combat).filter(k => !COB.combat[k]);
checar(!novasCombate.length, 'Toda regra de combate foi revisada' + (novasCombate.length ? ': NOVAS ' + novasCombate.join(', ') : ''));
const somem = [...Object.entries(COB.config).filter(([k, v]) => v[0] === 'usado' && !(k in L.config)).map(([k]) => k), ...Object.entries(COB.combat).filter(([k, v]) => v[0] === 'usado' && !(k in L.config.combat)).map(([k]) => 'combat.' + k)];
checar(!somem.length, 'Toda regra usada no cálculo ainda existe no jogo' + (somem.length ? ': SUMIRAM ' + somem.join(', ') : ''));
const efeitos = [...new Set(Object.values(D.golpes).filter(g => g.category !== 'status').map(g => g.effect))];
const novosEf = efeitos.filter(e => !COB.efeitos[e]);
checar(!novosEf.length, 'Todo efeito de golpe de dano foi revisado' + (novosEf.length ? ': NOVOS ' + novosEf.join(', ') : ''));
const formas = [...new Set(Object.values(D.golpes).map(g => g.shape).filter(Boolean))];
const novasF = formas.filter(f => !COB.formas[f]);
checar(!novasF.length, 'Todo formato de golpe foi revisado' + (novasF.length ? ': NOVOS ' + novasF.join(', ') : ''));

// 4) testes com números reais do jogo
const ctx = vm.createContext({ self: {}, console });
ctx.self.DADOS = D; ctx.Calc = null;
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'xpcalc.js'), 'utf8'), ctx);
const X = ctx.self.XPCalc;
const golpeId = nome => +Object.entries(D.golpes).find(([, g]) => g.name.toLowerCase() === nome.toLowerCase())?.[0];
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'calc.js'), 'utf8'), ctx);
const CALC = vm.runInContext('Calc', ctx);
for (const t of TES) {
  if (t.tipo === 'drops_pokepedia') {
    // Mesmo arredondamento da Poképédia: 1 casa; 2 abaixo de 1%; 3 abaixo de 0,01%.
    const fmt = e => (e * 100).toLocaleString('en', { maximumFractionDigits: e < 1e-4 ? 3 : e < 0.01 ? 2 : 1 }) + '%';
    const dif = [];
    for (const [chave, lista] of Object.entries(t.esperado)) {
      const id = Object.keys(D.especies).find(i => D.especies[i].key === chave);
      const nos = id ? CALC.lucroPorAbate(D, id).itens.map(x => fmt(x.chance)).sort() : [];
      if (JSON.stringify(nos) !== JSON.stringify([...lista].sort())) dif.push(chave);
    }
    checar(!dif.length, `Teste "${t.nome}"` + (dif.length ? `: DIFERENTES ${dif.join(', ')}` : ` (${Object.keys(t.esperado).length} de ${Object.keys(t.esperado).length})`));
    continue;
  }
  let valor;
  if (t.tipo === 'falta_treinador') valor = (X.xpTreinador(t.nivel + 1) - X.xpTreinador(t.nivel)) * (1 - t.pct / 100);
  else if (t.tipo === 'falta_pokemon') valor = (X.xpPokemon(t.dex, t.nivel + 1) - X.xpPokemon(t.dex, t.nivel)) * (1 - t.pct / 100);
  else if (t.tipo === 'xp_hora') { const c = D.cacas.find(x => x.name === t.caca); valor = c && X.caca(c, { dex: t.dex, lv: t.nivel, golpes: t.golpes.map(golpeId), treinador: t.treinador, bonus: t.bonus || 0, shiny: t.shiny }).xpPainelH; }
  const erro = valor === undefined ? Infinity : Math.abs(valor - t.esperado) / t.esperado;
  checar(erro <= t.tolerancia, `Teste "${t.nome}": calculado ${Math.round(valor ?? NaN).toLocaleString('pt-BR')} × jogo ${t.esperado.toLocaleString('pt-BR')} (erro ${(erro * 100).toFixed(1)}%, tolerância ${(t.tolerancia * 100).toFixed(0)}%)`);
}

// ajustes por caça: toda caça ajustada existe, e a regra de Hoenn chega ao alvo do jogo (XP de treinador por abate ≈ ko)
{
  const ids = new Set(D.cacas.map(c => c.id));
  const orfaos = [...Object.keys(D.regras.ajustesCaca || {}), ...Object.keys(D.regras.ajustesHoenn || {})].filter(id => !ids.has(id));
  checar(!orfaos.length, `Ajustes por caça apontam para caças que existem (${n(D.regras.ajustesCaca)} fixos, ${n(D.regras.ajustesHoenn)} de Hoenn)` + (orfaos.length ? ': SEM CAÇA ' + orfaos.join(', ') : ''));
  const longe = [];
  for (const [id, h] of Object.entries({ ...D.regras.ajustesHoenn, ...D.regras.ajustesSinnoh })) {
    const c = D.cacas.find(x => x.id === id); if (!c) continue;
    const aj = X.ajustes(c), m = aj.xp[h.dex];
    let soma = 0, peso = 0;
    for (const [dex, w] of c.slots) { let s2 = 0; for (let v = c.levels[0]; v <= c.levels[1]; v++) { const t = X.xpAbate(dex, v, c.region); s2 += X.xpTreinadorAbate(dex === h.dex && t > 0 ? Math.max(1, Math.round(t * m)) : t); } soma += w * s2 / (c.levels[1] - c.levels[0] + 1); peso += w; }
    const media = soma / peso; if (Math.abs(media - h.ko) / h.ko > 0.02) longe.push(`${id} (${Math.round(media)} × alvo ${h.ko})`);
  }
  checar(!longe.length, 'Regra de XP de Hoenn e Sinnoh chega ao alvo do jogo em todas as caças' + (longe.length ? ': LONGE ' + longe.slice(0, 5).join(', ') : ''));
}

// 5) o que mudou
const mudancas = [];
if (A) {
  const eq = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  const dif = (nome, a, b, campos) => { const l = Object.keys(b).filter(k => !a[k] || !eq(campos ? campos.map(c => a[k][c]) : a[k], campos ? campos.map(c => b[k][c]) : b[k])); if (l.length) mudancas.push(`${nome}: ${l.length} mudaram (${l.slice(0, 8).map(k => b[k].name || k).join(', ')}${l.length > 8 ? '…' : ''})`); };
  dif('Espécies', A.especies, D.especies, ['types', 'base', 'learnset', 'expYield']);
  dif('Golpes', A.golpes, D.golpes, ['type', 'power', 'accuracy', 'category', 'effect', 'cd', 'cast', 'shape', 'fx']);
  dif('Drops', A.drops, D.drops);
  const ca = Object.fromEntries(A.cacas.map(c => [c.name, c])), cb = Object.fromEntries(D.cacas.map(c => [c.name, c]));
  dif('Caças', ca, cb);
  if (A.liga) dif('Treinadores de liga', A.liga, D.liga);
  if (A.regras && !eq(A.regras, D.regras)) mudancas.push('Regras mudaram (' + Object.keys(D.regras).filter(k => !eq(A.regras[k], D.regras[k])).join(', ') + ')');
  // Todo o resto dos dados também conta: nada pode mudar sem aparecer aqui.
  for (const k of Object.keys(D)) if (!['geradoEm', 'fonte', 'icones', 'retratos', 'especies', 'golpes', 'drops', 'cacas', 'liga', 'regras'].includes(k) && !eq(A[k], D[k])) mudancas.push(`${k}: mudou`);
}

const rel = { em: new Date().toISOString(), aprovado: !falhas.length, falhas, avisos, ok, mudancas };
console.log(`\nAUDITORIA: ${rel.aprovado ? 'APROVADO' : 'REPROVADO'}  (${ok.length} ok, ${avisos.length} avisos, ${falhas.length} falhas)`);
for (const f of falhas) console.log('  ✗ ' + f);
for (const a of avisos) console.log('  ! ' + a);
for (const o of ok) console.log('  ✓ ' + o);
console.log(mudancas.length ? '\nMudanças em relação à versão anterior:\n  ' + mudancas.join('\n  ') : (A ? '\nNenhuma mudança nos dados do jogo.' : ''));
if (saidaJson) fs.writeFileSync(saidaJson, JSON.stringify(rel, null, 1));
process.exit(rel.aprovado ? 0 : 1);
