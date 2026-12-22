// Calculadora de captura do pokeAFK: as mesmas regras do jogo (guia "Captura" e cliente do jogo), com os números de dados.js.
// - Preço de captura: preço do nível em que o Pokémon chega × fator do Tier da espécie (piso por região em Johto/Hoenn;
//   shiny, IV Tier 1 e IV100 com preço próprio).
// - Cada bola vale o preço dela na Poké Mart (AFK Ball tem valor próprio); uma bola mais cara conta como várias Poké Balls.
// - Sorte acumulada (só com VIP): cada ₽ gasto em bolas naquela espécie desde a última captura aumenta a chance da próxima;
//   quando o gasto chega a certainAt × o preço, a bola é certa. Em média, sem boost, gasta-se o preço ÷ (1 + margem do dia).
// - Bônus de captura multiplicam a chance (Boost ×2, live +10%, buff de mundo, tag do Discord +10%).
// Uso: Captura.calcular({ dex, nivel (do selvagem), regiao (da caça), tipo: 'comum'|'shiny'|'iv1'|'iv100', gasto, vip, mult })
(function (raiz) {
  'use strict';
  const D = raiz.DADOS, C = D.captura;
  const BOLAS = ['poke-ball', 'great-ball', 'net-ball', 'ultra-ball', 'afk-ball'];
  const valorBola = b => C.bolas?.[b] || 0;
  const pokeBall = () => C.bolas['poke-ball'];

  // ---------- Tier de captura e preço ----------
  const tierDe = new Map();
  for (const [t, l] of Object.entries(C.tier)) for (const dex of l) tierDe.set(dex, Number(t));
  // Fator da tabela pelo Tier (os "first" são os Tier 5 mais fáceis).
  function fator(dex, tabela = C.groups) {
    const t = tierDe.get(dex);
    if (t === undefined) return undefined;
    return C.first.includes(dex) ? tabela.first : tabela[t];
  }
  // Preço pelo nível: curva log-log entre os pontos da tabela (e seguindo a última reta acima do último ponto).
  function precoNivel(lv) {
    const cv = C.curve;
    if (!(lv > cv[0][0])) return cv[0][1];
    let i = cv.findIndex(([l]) => l >= lv);
    if (i < 0) i = cv.length - 1;
    const [[l0, p0], [l1, p1]] = [cv[i - 1], cv[i]];
    return p0 * Math.pow(p1 / p0, Math.log(lv / l0) / Math.log(l1 / l0));
  }
  const arred = x => { const a = x < 100 ? 5 : x < 1e3 ? 10 : x < 1e4 ? 100 : 1e3; return Math.max(a, Math.round(x / a) * a); };
  const pisoRegiao = dex => { const r = C.regionFloor.find(f => dex >= f.dex[0] && dex <= f.dex[1]); return r ? (r.lines.includes(dex) ? r.strong : r.min) : 0; };
  // Venda mínima de Hoenn (regionSale): entra no preço comum como piso.
  function vendaRegiao(dex) {
    const { dex: [a, b], share } = C.regionSale, r = dex >= a && dex <= b ? pisoRegiao(dex) : 0;
    return r ? arred(r * share / (1 + C.profitSchedule.to)) : 0;
  }
  function precoComum(dex, lv) {
    const f = fator(dex);
    if (f === undefined || !(lv >= 1)) return 0;
    return Math.max(arred(precoNivel(lv) * f), vendaRegiao(dex), C.speciesSale[dex] ?? 0);
  }
  const precoShiny = dex => { const f = fator(dex, C.shinyCatch); return f === undefined ? 0 : Math.max(f, C.speciesCatch[dex] ?? 0); };
  function preco(dex, lv, tipo) {
    if (tipo === 'shiny') return precoShiny(dex);
    const r = precoComum(dex, lv);
    if (!r) return 0;
    const piso = pisoRegiao(dex), s = Math.max(r, C.speciesCatch[dex] ?? 0, piso);
    const teto = tipo === 'iv1' ? C.ivCatch.iv1 : tipo === 'iv100' ? fator(dex, C.ivCatch.iv100) : undefined;
    return teto ? Math.max(Math.min(s, teto), piso) : s;
  }

  // ---------- Nível em que o Pokémon chega ----------
  const veioDe = new Map(), vaiPara = new Map();
  for (const [id, e] of Object.entries(D.especies)) for (const into of e.evo || []) {
    if (!veioDe.has(into)) veioDe.set(into, Number(id));
    vaiPara.set(Number(id), [...(vaiPara.get(Number(id)) || []), into]);
  }
  // [estágio na linha, tamanho da linha] (o estágio conta as pré-evoluções; o tamanho é a maior linha a partir da base).
  function estagio(dex) {
    // Regra do jogo: numa espécie até o nº 386, as evoluções novas de Sinnoh não contam no tamanho da linha.
    const vale = n => dex > 386 || n <= 386;
    let a = dex, st = 1; const vistos = new Set();
    while (veioDe.has(a) && !vistos.has(a)) { vistos.add(a); a = veioDe.get(a); st++; }
    const prof = (n, d) => d > 0 ? 1 + Math.max(0, ...(vaiPara.get(n) || []).filter(vale).map(x => prof(x, d - 1))) : 1;
    return [st, prof(a, 5)];
  }
  // Kanto: 70% a 80% do nível do selvagem (de 5 a 50); a calculadora do jogo usa o meio (75%).
  // Johto/Hoenn: pelo estágio na linha; Outland, Orre e Nightmare: nível fixo da região.
  function nivelCapturado(lvSelvagem, regiao, dex, f = 0.5) {
    const est = regiao && C.caughtStageLevel[regiao];
    if (est) { const [st, tam] = estagio(dex), lv = est[tam]?.[st - 1]; if (lv) return Math.min(C.maxLevel, lv); }
    const fixo = regiao && C.caughtRegionLevel[regiao];
    if (fixo) return Math.min(C.maxLevel, fixo);
    const [a, b] = C.caughtLevel;
    return Math.min(C.caughtMaxLevel, C.maxLevel, Math.max(5, Math.round(lvSelvagem * (a + (b - a) * f))));
  }

  // ---------- Margem do dia (o jogo ajusta quanto se gasta em média) ----------
  const DIA = 864e5, TRES_H = 3 * 36e5;
  function margem(agora = Date.now(), dias) {
    const { start, from, stepPerDay, to } = C.profitSchedule;
    const d = dias ?? Math.floor((agora - (Date.parse(start + 'T00:00:00Z') + TRES_H)) / DIA);
    const v = from + stepPerDay * Math.max(0, d);
    return Math.round(Math.min(Math.max(from, to), Math.max(Math.min(from, to), v)) * 1e6) / 1e6;
  }

  // ---------- Curva da chance pela sorte acumulada ----------
  // Gasto médio até capturar, jogando Poké Balls, com chance (p0 + k·gasto^pot)·mult e bola certa no teto.
  function gastoMedio(p0, k, teto, mult = 1, pot = 1) {
    const pb = pokeBall(); let g = 0, viva = 1, m = 0;
    while (viva > 1e-12) { const p = g + pb >= teto ? 1 : Math.min(1, (p0 + k * (pot === 1 ? g : g ** pot)) * mult); g += pb; m += viva * p * g; viva *= 1 - p; }
    return m;
  }
  const simpson = f => { const h = C.certainAt / 2000; let s = 0; for (let i = 0; i <= 2000; i++) s += (i === 0 || i === 2000 ? 1 : i % 2 ? 4 : 2) * f(i * h); return s * h / 3; };
  function bissecMaior(f, alvo, x = 1) { let a = 0; for (let i = 0; i < 400 && f(x) > alvo; i++) { a = x; x *= 2; } for (let i = 0; i < 100; i++) { const m = (a + x) / 2; f(m) > alvo ? a = m : x = m; } return (a + x) / 2; }
  const cache = new Map(), lembra = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
  // Regra linear (antiga): p0 = Poké Ball ÷ (2 × preço); k tal que o gasto médio = preço ÷ (1 + margem).
  function c1(mg) { return lembra('c1|' + mg, () => { const t = c => { const l = C.certainAt / 2000; let s = 0; for (let u = 0; u <= 2000; u++) s += (u === 0 || u === 2000 ? 1 : u % 2 ? 4 : 2) * Math.exp(-(u * l / 2 + c * (u * l) ** 2 / 2)); return s * l / 3; }; let a = 0, b = 50; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; t(m) > 1 / (1 + mg) ? a = m : b = m; } return (a + b) / 2; }); }
  function linear(pr, mg) {
    return lembra(`lin|${pr}|${mg}`, () => {
      const pb = pokeBall(), p0 = Math.min(1, pb / (2 * pr));
      let k;
      if (pr >= 3e3) k = c1(mg) * pb / (pr * pr);
      else {
        const alvo = pr / (1 + mg), teto = C.certainAt * pr;
        if (gastoMedio(p0, 0, teto) <= alvo) k = 0;
        else { let a = 0, b = 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; gastoMedio(p0, m, teto) > alvo ? a = m : b = m; } k = b; }
      }
      return { p0, k };
    });
  }
  // Regra atual: começa em 28,9% do p0 linear e cresce com gasto^1,5, com o mesmo gasto médio.
  const RA = { start: 0.289, power: 1.5 };
  const d1 = (c, mult = 1) => { const a = RA.start / 2, p = RA.power + 1; return r => Math.exp(-mult * (a * r + c * r ** p / p)); };
  const l1 = mg => lembra('l1|' + mg, () => bissecMaior(c => simpson(d1(c)), 1 / (1 + mg), 50));
  function curva(pr, mg) {
    return lembra(`cur|${pr}|${mg}`, () => {
      const pb = pokeBall(), teto = C.certainAt * pr, lin = linear(pr, mg), p0 = lin.p0 * RA.start;
      if (pr >= 3e3) return { p0, k: l1(mg) * pb / pr ** (RA.power + 1) };
      const m = gastoMedio(lin.p0, lin.k, teto);
      if (gastoMedio(p0, 1e30, teto, 1, RA.power) > m || gastoMedio(p0, 0, teto, 1, RA.power) < m) return { ...lin, antiga: true };
      return { p0, k: bissecMaior(u => gastoMedio(p0, u, teto, 1, RA.power), m, 1e-6) };
    });
  }
  // Na regra atual, o bônus de captura vira um multiplicador equivalente para cada valor de bola (bola cara sobe um pouco menos).
  function gastoComBola(pr, vb, mg, regra, mult) {
    const teto = C.certainAt * pr, n = vb / pokeBall(), c = regra === 2 ? curva(pr, mg) : linear(pr, mg), pot = regra === 2 ? RA.power : 1;
    let g = 0, viva = 1, m = 0;
    while (viva > 1e-12) { const u = Math.min(1, (c.p0 + c.k * g ** pot) * mult), p = g + vb >= teto ? 1 : 1 - (1 - u) ** n; g += vb; m += viva * p * g; viva *= 1 - p; }
    return m;
  }
  function multGrande(pr, mg, mult) {
    if (mult === 1) return 1;
    return lembra(`mg|${mg}|${mult}`, () => {
      const c = c1(mg), l = l1(mg), alvo = simpson(r => Math.exp(-mult * (r / 2 + c * r * r / 2)));
      return bissecMaior(x => simpson(d1(l, x)), alvo, Math.max(1, mult));
    });
  }
  function multEquivalente(pr, vb, mg, mult) {
    if (C.certainAt * pr / vb > 500) {
      if (mult === 1) return 1;
      if (pr >= 3e3) return multGrande(pr, mg, mult);
      return lembra(`mp|${mg}|${pr}|${mult}`, () => {
        const lin = linear(pr, mg), cur = curva(pr, mg), teto = C.certainAt * pr, alvo = gastoMedio(lin.p0, lin.k, teto, mult);
        return alvo <= pokeBall() * (1 + 1e-12) ? 1 / cur.p0 : bissecMaior(u => gastoMedio(cur.p0, cur.k, teto, u, RA.power), alvo, Math.max(1, mult));
      });
    }
    return lembra(`me|${mg}|${pr}|${vb}|${mult}`, () => {
      const alvo = gastoComBola(pr, vb, mg, 1, mult), cur = curva(pr, mg);
      return alvo <= vb * (1 + 1e-12) ? 1 / cur.p0 : bissecMaior(u => gastoComBola(pr, vb, mg, 2, u), alvo, Math.max(1, mult));
    });
  }
  // Chance de uma Poké Ball com gasto g acumulado.
  function chancePoke(pr, g, mult, mg, regra, vb) {
    if (regra === 2) { const c = curva(pr, mg); if (!c.antiga) return Math.min(1, (c.p0 + c.k * Math.max(0, g) ** RA.power) * multEquivalente(pr, vb, mg, mult)); }
    const { p0, k } = linear(pr, mg);
    return Math.min(1, (p0 + k * Math.max(0, g)) * mult);
  }
  // Chance de uma bola qualquer (ela vale vb/5 Poké Balls de uma vez).
  function chanceBola(pr, bola, g, mult, mg, regra) {
    const vb = valorBola(bola);
    if (!pr || !vb || !(mult > 0)) return 0;
    if (g + vb >= C.certainAt * pr) return 1;
    const u = chancePoke(pr, g, mult, mg, regra, vb);
    return Math.min(1, 1 - Math.pow(1 - u, vb / pokeBall()));
  }

  // ---------- Resultado por bola ----------
  // Com VIP: a chance cresce a cada bola que erra e há um número de bolas que garante a captura.
  // Sem VIP: toda bola tem a chance da primeira (regra linear, gasto zero) e nenhuma é certa.
  function porBola(pr, bola, op) {
    const vb = valorBola(bola), mg = op.margem, regra = op.regra === 1 ? 1 : 2, teto = C.certainAt * pr;
    if (!op.vip) {
      const p = chanceBola(pr, bola, 0, op.mult, mg, 1);
      return { bola, valor: vb, chance: p, media: p >= 1 ? 1 : 1 / p, garantia: null };
    }
    const g0 = Math.max(0, op.gasto || 0);
    let g = g0, viva = 1, media = 0, n = 0;
    while (viva > 1e-12 && n < 2e6) {
      const p = chanceBola(pr, bola, g, op.mult, mg, regra);
      media += viva; viva *= 1 - p; g += vb; n++;
      if (p >= 1) break;
    }
    // Bolas até a primeira bola certa (pelo teto do gasto, ou antes, se o bônus já levar a chance a 100%): busca binária, como o jogo.
    const certa = i => chanceBola(pr, bola, g0 + (i - 1) * vb, op.mult, mg, regra) >= 1;
    let lo = 1, hi = Math.max(1, Math.ceil((teto - g0) / vb));
    while (lo < hi) { const m = lo + Math.floor((hi - lo) / 2); certa(m) ? hi = m : lo = m + 1; }
    const garantia = lo;
    return { bola, valor: vb, chance: chanceBola(pr, bola, g0, op.mult, mg, regra), media, garantia };
  }

  function calcular(op) {
    const dex = Number(op.dex), tipo = op.tipo || 'comum';
    const lvChega = nivelCapturado(op.nivel, op.regiao, dex);
    const pr = preco(dex, lvChega, tipo);
    if (!pr) return null;
    // Shiny e IV usam a margem do primeiro dia; o comum, a do dia de hoje.
    const mg = tipo === 'comum' ? margem(op.agora) : margem(undefined, 0);
    const o = { ...op, margem: mg, mult: op.mult > 0 ? op.mult : 1 };
    return { preco: pr, tier: tierDe.get(dex), facil: C.first.includes(dex), nivelChega: lvChega, teto: C.certainAt * pr, margem: mg,
      gastoMedioSemBoost: pr / (1 + mg), bolas: BOLAS.map(b => porBola(pr, b, o)) };
  }

  raiz.Captura = { calcular, preco, nivelCapturado, margem, chanceBola, BOLAS, valorBola, tierDe };
})(typeof self !== 'undefined' ? self : globalThis);
