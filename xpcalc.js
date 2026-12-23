// Calculadora de XP/h do pokeAFK: XP do Pokémon e do treinador, abates e ₽ por hora em cada caça.
//
// EXATO (fórmulas copiadas do código da Poképédia, via dados.js → regras):
//   XP por abate, bônus de Treinador experiente, XP do treinador (1,1× o abate) e o XP de cada nível
//   (curva da espécie + curva extra do pokeAFK; curvas do treinador acima do 100, 225, 340 e 400).
// ESTIMADO (simulação): quantos selvagens você derruba por hora. Considera aparição (sozinhos ou em bando),
//   intervalo entre golpes (fórmula do jogo, com estágios de Velocidade), golpes de buff (Agility etc.), recarga e precisão, golpes de área pegando o bando,
//   esquiva nas faixas altas e o dano pela fórmula de dano do jogo. Não considera o tempo andando entre bandos:
//   esse tempo é o "deslocamento", ajustado pela calibração (XP/h medido no jogo).
(() => {
  const D = self.DADOS, R = D.regras;

  // ---------- Níveis (iguais ao jogo) ----------
  const nr = e => Math.max(0, Number.isFinite(e) ? Math.floor(e) : 0);
  function classica(curva, a) {
    a = nr(a);
    if (a <= 100) return curva[curva.length > 100 ? a : Math.max(0, a - 1)];
    const o = curva[curva.length - 1], t = (a * (a + 1) - 10100) / 2;
    return Math.floor(o + R.xpAlem100Taxa * o * t / 100);
  }
  function extra(e) { // curva extra do pokeAFK
    e = nr(e); const Q = R.xpExtraNivel; let o = 0;
    for (let t = 0; t < Q.length; t++) {
      const [r, n] = Q[t]; if (e <= r) break;
      const s = Q[t + 1], i = Q[t - 1];
      const c = s ? (s[1] - n) / (s[0] - r) : i ? (n - i[1]) / (r - i[0]) : 0;
      const l = Math.min(e, s?.[0] ?? e) - r;
      o += l * n + c * l * (l - 1) / 2;
    }
    return Math.round(o);
  }
  const Zo = (e, a, o, t = 0) => e <= 0 ? 0 : Math.round(t * e + (o - t * a) * (e / a) * ((e - 1) / (a - 1)));
  function alem100(e) {
    const { start: o, middle: t, target: r, extraAtMiddle: n, extraAtTarget: s } = R.xpAlem100, i = nr(e), c = t - o, l = r - t;
    if (i <= t) return Zo(Math.max(0, i - o), c, n);
    const m = n - Zo(c - 1, c, n), u = s - n;
    if (i <= r) return n + Zo(i - t, l, u, m);
    return s + (i - r) * (u - Zo(l - 1, l, u, m));
  }
  // XP total para estar no nível lv (Pokémon)
  const xpPokemon = (dex, lv) => classica(R.curvasXp[D.especies[dex].growthRate], lv) + extra(lv) + alem100(lv);

  // Treinador
  const curvas = Object.values(R.curvasXp), menor = Array.from({ length: 101 }, (_, a) => a <= 1 ? 0 : Math.min(...curvas.map(c => classica(c, a))));
  const mf100 = classica(R.curvasXp.medium_fast, 100);
  const t2 = e => e <= 100 ? menor[Math.max(0, Math.floor(e))] : Math.floor(menor[100] + 0.03 * mf100 * ((e * (e + 1) - 10100) / 2) / 100);
  const l0 = e => t2(e) + extra(e) + alem100(e);
  const T = R.treinador, Ci = l0(T.acima225.from);
  const fs = e => { const a = l0(e); return e <= T.acima225.from ? a : Ci + Math.round(T.acima225.mult * (a - Ci)); };
  const ma = T.outland, ua = fs(ma.from), m0 = fs(ma.past.from), u0 = ua + Math.round(ma.mult * (m0 - ua));
  const n2 = e => { const a = fs(e); return e <= ma.from ? a : e <= ma.past.from ? ua + Math.round(ma.mult * (a - ua)) : u0 + Math.round(ma.past.mult * (a - m0)); };
  const Ua = T.rampa, s2 = (() => {
    const n = Ua.to - Ua.from, a = u0 - ua, o = Array.from({ length: n }, (_, i) => Math.pow(Ua.rate, i)), t = o.reduce((s, i) => s + i, 0), r = [ua];
    let acc = 0; for (let i = 0; i < n; i++) { acc += o[i]; r.push(ua + Math.round(a * acc / t)); } return r;
  })();
  const xpTreinador = e => e <= Ua.from || e > Ua.to ? n2(e) : s2[Math.floor(e) - Ua.from];

  // ---------- XP por abate (igual ao jogo) ----------
  const xpAbate = (dex, lv, regiao) => Math.max(1, Math.round(Math.floor(D.especies[dex].expYield * (D.xp.cut[dex] ?? 1) * lv / 7) * D.xp.mult), D.xp.floor[regiao] || 0);
  const veterano = (treinador, lv, semente) => semente ? 0 : Math.min(R.veteran.max, Math.floor(Math.max(0, treinador - lv) / R.veteran.perLevels) * R.veteran.bonus);

  // ---------- Combate ----------
  // Atributos como no jogo: (2 × base + IV) × nível ÷ 100 (+ nível + 10 no PS, + 5 nos outros), natureza (×1,1 / ×0,9),
  // e tudo × (shiny ×1,5) × Classe de IV (IV total alto). ivs na ordem PS, Atq, Def, AtE, DfE, Vel.
  // lab = Boost do Laboratório: soma +1 a cada IV por etapa até +10 e +0,5 depois (só na conta, não na Classe de IV).
  const AT = R.atributos;
  function classeIv(ivs) {
    const t = ivs.reduce((s, v) => s + Math.max(0, Math.min(31, Math.floor(v || 0))), 0), c = AT.classeIv;
    return t >= c.perfeito ? c.multPerfeito : t >= c.de ? 1 + c.ganho * (t - c.de) / c.passo : 1;
  }
  function atributos(base, lv, ivs = [15, 15, 15, 15, 15, 15], natureza = 0, mult = 1, lab = 0) {
    const L = AT.laboratorio, extra = Math.min(lab, L.baseLevel) + Math.max(0, lab - L.baseLevel) / 2;
    const iv = ivs.map(v => v + extra), m = mult * classeIv(ivs);
    const sobe = AT.ordemNatureza[Math.floor(natureza / 5)], desce = AT.ordemNatureza[natureza % 5];
    const p = (b, v, k) => { const t = Math.floor((2 * b + v) * lv / 100) + 5; return sobe === desce ? t : Math.floor(t * (k === sobe ? AT.natureza.sobe : k === desce ? AT.natureza.desce : 1)); };
    return {
      hp: Math.floor((Math.floor((2 * base.hp + iv[0]) * lv / 100) + lv + 10) * m),
      atk: Math.floor(p(base.atk, iv[1], 'atk') * m), def: Math.floor(p(base.def, iv[2], 'def') * m),
      spa: Math.floor(p(base.spa, iv[3], 'spa') * m), spd: Math.floor(p(base.spd, iv[4], 'spd') * m), spe: Math.floor(p(base.spe, iv[5], 'spe') * m),
    };
  }
  const status = (base, lv) => atributos(base, lv);
  // Estágio de atributo (Agility +2 = Velocidade ×2), como no jogo: até ±6.
  const estagio = (v, n) => { n = Math.max(-R.combate.estagio.maxBaixo, Math.min(R.combate.estagio.maxBaixo, Math.round(n || 0))); return n >= 0 ? Math.floor(v * (2 + n) / 2) : Math.floor(v * 2 / (2 - n)); };
  const efetiv = (tipo, alvo) => alvo.reduce((m, t) => m * (D.tipos[tipo]?.[t] ?? 1), 1);
  // Intervalo entre golpes, fórmula do jogo: 1,2 s × √((1,75 × nível + 5) ÷ Velocidade), entre 0,7 e 2 s.
  const intervalo = (velocidade, lv) => { const g = R.combate.gcd; return Math.max(g.min, Math.min(g.max, g.base * Math.sqrt((1.75 * lv + 5) / Math.max(1, velocidade)))) / 1000; };
  const C = R.combate, AREA = { cone: 1, circle: 1, area: 1, leap: 1, beam: 0.6 }; // feixe: a linha pega parte do bando (estimado)
  // Salto com raio 0 (Close Combat, U-turn, Shadow Sneak) cai em um alvo só: não é golpe em área.
  const emArea = g => g.shape === 'leap' && g.radius === 0 ? 0 : AREA[g.shape] || 0;
  // Faixa da caça pelo nível recomendado, como no jogo: 1 (até 15) ... 6 (56+).
  const faixa = c => Math.max(1, Math.min(6, Math.ceil(((c.recLv ?? (c.levels[0] + c.levels[1]) / 2) - 5) / 10)));
  const CRIT_ALTO = new Set(C.critico.efeitosAlto);
  const chanceCritico = g => C.critico.chance[Math.min(C.critico.chance.length - 1, CRIT_ALTO.has(g.effect) ? 1 : 0)];
  // Precisão como no jogo: golpe esquivável erra metade do que erraria (a esquiva do selvagem já cobre o resto).
  const precisao = g => !g.accuracy ? 1 : g.dodge ? 1 - (1 - Math.min(g.accuracy, 100) / 100) * C.dodgeSoften : Math.min(g.accuracy, 100) / 100;
  // Acertos por uso: "2 a 5 vezes" (distribuição da 3ª geração: 3/8, 3/8, 1/8, 1/8), 2, 3, ou os do golpe (Thrash etc.).
  function acertos(g, r) {
    if (g.hits) return g.hits;
    if (g.rajada) return g.rajada + 1; // o último tiro vale por dois
    if (g.effect === 'EFFECT_MULTI_HIT') { const x = r(); return x < 0.375 ? 2 : x < 0.75 ? 3 : x < 0.875 ? 4 : 5; }
    if (g.effect === 'EFFECT_DOUBLE_HIT' || g.effect === 'EFFECT_TWINEEDLE') return 2;
    if (g.effect === 'EFFECT_TRIPLE_KICK') return 3;
    return 1;
  }
  const acertosMedios = g => g.hits || (g.rajada ? g.rajada + 1 : 0) || ({ EFFECT_MULTI_HIT: 3, EFFECT_DOUBLE_HIT: 2, EFFECT_TWINEEDLE: 2, EFFECT_TRIPLE_KICK: 3 })[g.effect] || 1;
  // Golpes sem poder fixo: regras do código do jogo (funções de dano fixo e de poder variável).
  // aviso = o resultado depende de algo que a calculadora não sabe; fora = o golpe não entra no cálculo.
  const ESPECIAIS = {
    SONIC_BOOM: { fixo: () => 20 }, DRAGON_RAGE: { fixo: () => 40 },
    SEISMIC_TOSS: { fixo: eu => eu.lv }, NIGHT_SHADE: { fixo: eu => eu.lv }, PSYWAVE: { fixo: eu => eu.lv },
    SUPER_FANG: { metade: true }, GUILLOTINE: { ohko: true }, HORN_DRILL: { ohko: true }, FISSURE: { ohko: true }, SHEER_COLD: { ohko: true },
    MAGNITUDE: { poder: r => { const s = Math.floor(r() * 100); return s < 5 ? 10 : s < 15 ? 30 : s < 35 ? 50 : s < 65 ? 70 : s < 85 ? 90 : s < 95 ? 110 : 150; }, medio: 71 },
    PRESENT: { poder: r => { const s = Math.floor(r() * 256); return s < 102 ? 40 : s < 178 ? 80 : s < 204 ? 120 : 0; }, medio: 52 },
    RETURN: { aviso: 'depende da amizade: usei o poder 102 (amizade alta)' }, FRUSTRATION: { aviso: 'depende da amizade: usei o poder 102 (amizade baixa)' },
    HIDDEN_POWER: { aviso: 'depende dos IVs: usei o poder 60' },
    FLAIL: { poderFixo: 20, aviso: 'depende da vida: usei vida cheia (poder 20)' }, REVERSAL: { poderFixo: 20, aviso: 'depende da vida: usei vida cheia (poder 20)' },
    COUNTER: { fora: 'depende do dano que o seu Pokémon recebe' }, MIRROR_COAT: { fora: 'depende do dano que o seu Pokémon recebe' },
    // Golpes de Sinnoh (22/12/2026): poderes do código do jogo e da página de cada golpe na Poképédia.
    WRING_OUT: { poderVida: hp => Math.max(60, Math.floor(120 * hp)) }, CRUSH_GRIP: { poderVida: hp => Math.max(60, Math.floor(120 * hp)) },
    TRUMP_CARD: { poder: r => [40, 50, 60, 80, 200][Math.floor(r() * 5)], medio: 86 }, FLING: { poder: r => [40, 60, 80][Math.floor(r() * 3)], medio: 60 },
    PAYBACK: { poderFixo: 100, aviso: 'dobra se o alvo bateu no seu Pokémon nos últimos 3 s: contei dobrado' },
    METAL_BURST: { poderFixo: 90, aviso: '1,5× mais forte se o seu Pokémon apanhou nos últimos 3 s: contei assim' },
    ASSURANCE: { poderVida: (hp, g) => poderDe(g) * (hp < 1 ? 2 : 1) },
    LAST_RESORT: { aviso: '1,5× mais forte com os outros golpes recarregando: usei o poder base' },
    WAKE_UP_SLAP: { aviso: 'dobra em alvo dormindo: usei o poder base' }, PUNISHMENT: { aviso: 'mais forte se o alvo subiu atributos: usei o poder base' },
    CLOSE_COMBAT: { aviso: 'baixa a sua Defesa e Defesa Esp. depois de usar (não considerado)' },
    BIDE: { fora: 'depende do dano que o seu Pokémon recebe' }, ENDEAVOR: { fora: 'depende da vida do seu Pokémon' },
  };
  // Efeitos que mudam a conta numa caça (revisados um a um em 10/12/2026; a lista completa está em extrator/cobertura.json).
  const EFEITOS = {
    EFFECT_FALSE_SWIPE: { fora: 'deixa o alvo com 1 de vida: nunca derruba' },
    EFFECT_EXPLOSION: { fora: 'o seu Pokémon desmaia ao usar' },
    EFFECT_DREAM_EATER: { fora: 'só acerta alvo dormindo' }, EFFECT_SNORE: { fora: 'só funciona com o seu Pokémon dormindo' },
    EFFECT_SPIT_UP: { fora: 'precisa de Stockpile antes' }, EFFECT_FUTURE_SIGHT: { aviso: 'acerta o local marcado pouco depois de usar: o alvo pode sair antes' },
    EFFECT_PAIN_SPLIT: { fora: 'não é dano comum' }, EFFECT_PERISH_SONG: { fora: 'não é dano comum' }, EFFECT_ROAR: { fora: 'não derruba' },
    EFFECT_OVERHEAT: { aviso: 'baixa o seu Ataque Esp. depois de usar (não considerado)' },
    EFFECT_SUPERPOWER: { aviso: 'baixa o seu Ataque e Defesa depois de usar (não considerado)' },
    EFFECT_ROLLOUT: { aviso: 'o poder cresce com usos seguidos: usei o poder base' }, EFFECT_FURY_CUTTER: { aviso: 'o poder cresce com usos seguidos: usei o poder base' },
    EFFECT_RAGE: { aviso: 'o poder cresce quando apanha: usei o poder base' }, EFFECT_BEAT_UP: { aviso: 'depende da sua equipe: usei o poder base' },
    EFFECT_FOCUS_PUNCH: { aviso: 'falha se o seu Pokémon apanhar durante o preparo' },
    EFFECT_FAKE_OUT: { aviso: 'nos jogos originais só funciona no 1º turno (não confirmado no pokeAFK)' },
    EFFECT_FACADE: { aviso: 'o poder muda com a situação: usei o poder base' }, EFFECT_REVENGE: { aviso: 'o poder muda com a situação: usei o poder base' },
    EFFECT_SMELLINGSALT: { aviso: 'o poder muda com a situação: usei o poder base' }, EFFECT_PURSUIT: { aviso: 'o poder muda com a situação: usei o poder base' },
    EFFECT_WEATHER_BALL: { aviso: 'o poder muda com o clima: usei sem clima' },
  };
  const poderDe = g => g.power > 1 ? g.power : (g.powerCombate || 0);
  // Diz como um golpe entra no cálculo: 'ok', 'aviso' ou 'fora' (com o motivo).
  function situacao(g) {
    if (!g) return { tipo: 'fora', motivo: 'golpe desconhecido' };
    if (g.category === 'status') return (g.fx || []).some(e => e.kind === 'stage' && e.on === 'self') ? { tipo: 'ok', motivo: 'sobe os seus atributos; usado quando o efeito acaba' } : { tipo: 'fora', motivo: 'não dá dano nem sobe os seus atributos' };
    const e = ESPECIAIS[g.key] || EFEITOS[g.effect];
    if (e?.fora) return { tipo: 'fora', motivo: e.fora };
    if (e?.aviso) return { tipo: 'aviso', motivo: e.aviso };
    if (g.shape === 'rampage') return { tipo: 'aviso', motivo: 'acertos vão em inimigos colados ao acaso; depois o Pokémon fica confuso' };
    return { tipo: 'ok' };
  }
  // Dano de um acerto, na ordem de arredondamento do jogo (3ª geração), × escala de dano do combate e × 0,75 se pega 2+ alvos.
  // Variação média 92,5% (a do jogo). est = estágios de quem ataca. hpAlvo = vida atual (Super Fang). r = sorteio (Magnitude, Present).
  function dano(g, eu, alvo, est = {}, critico = false, varios = false, hpAlvo = alvo.st.hp, r = null) {
    if (!g || g.category === 'status') return 0;
    const e = ESPECIAIS[g.key] || {}, escala = C.dmgScale * (varios ? C.areaFactor : 1);
    if (e.fora || EFEITOS[g.effect]?.fora) return 0;
    if (e.ohko) return eu.lv >= alvo.lv ? hpAlvo : 0;
    if (e.metade) return Math.max(1, Math.floor(hpAlvo / 2));
    if (e.fixo) return efetiv(g.type, alvo.types) === 0 ? 0 : Math.max(1, Math.round(e.fixo(eu) * escala));
    const poder = e.poder ? (r ? e.poder(r) : e.medio) : e.poderVida ? e.poderVida(Math.min(1, hpAlvo / alvo.st.hp), g) : e.poderFixo || poderDe(g);
    if (poder <= 1) return 0;
    const f = g.category === 'physical', A = estagio(f ? eu.st.atk : eu.st.spa, f ? est.atk : est.spa), Df = Math.max(1, f ? alvo.st.def : alvo.st.spd);
    let d = Math.floor(Math.floor(Math.floor(2 * eu.lv / 5 + 2) * poder * A / Df) / 50) + 2;
    if (critico) d *= 2;
    if (eu.types.includes(g.type)) d = Math.floor(d * 1.5);
    d = Math.floor(d * efetiv(g.type, alvo.types));
    d = Math.floor(d * 92.5 / 100); // variação média que o próprio jogo usa nas estimativas (rand: 92.5)
    return d <= 0 ? 0 : Math.max(1, Math.round(d * escala));
  }
  // XP do treinador por abate, como no jogo: máx(xp + 1, arredondar(xp × 1,1))
  const TPA = R.treinadorPorAbate, xpTreinadorAbate = xp => xp > 0 ? Math.max(xp + 1, Math.round(xp * TPA.mult)) : 0;
  // Nível real do selvagem nos atributos (Hoenn: nominal convertido); o XP usa o nível nominal, como no jogo.
  const NR = R.nivelRegiao, nivelReal = (regiao, lv) => regiao !== NR.regiao ? lv : Math.round(NR.para[0] + (lv - NR.de[0]) * (NR.para[1] - NR.para[0]) / (NR.de[1] - NR.de[0]));
  // Hoenn e Sinnoh: o jogo ajusta o XP da espécie principal para o XP de treinador por abate ficar no alvo (ko).
  // Hoenn ajusta de milésimo em milésimo; Sinnoh, de 0,00001 em 0,00001.
  const cacheHoenn = new Map();
  function multHoenn(c) {
    if (cacheHoenn.has(c.id)) return cacheHoenn.get(c.id);
    const sin = R.ajustesSinnoh?.[c.id], h = R.ajustesHoenn[c.id] || sin, q = sin ? 1e5 : 1e3; let res = null;
    if (h) {
      const A = s => { let d = 0, i = 0; for (const [dex, w] of c.slots) { let soma = 0; for (let v = c.levels[0]; v <= c.levels[1]; v++) { const m = xpAbate(dex, v, c.region); soma += xpTreinadorAbate(dex === h.dex && m > 0 ? Math.max(1, Math.round(m * s)) : m); } d += w * soma / (c.levels[1] - c.levels[0] + 1); i += w; } return i ? d / i : 0; };
      const r1 = A(1); let s = 1;
      if (r1 > 0) { let k = Math.floor(h.ko / r1 * q) + (sin ? 100 : 0); while (k > 1 && A(k / q) > h.ko) k--; s = k / q; }
      res = { dex: h.dex, mult: s, bulk: h.bulk };
    }
    cacheHoenn.set(c.id, res); return res;
  }
  // Todos os ajustes de uma caça: selvagens ao mesmo tempo (quota), vida/Defesas (bulk) e XP por espécie.
  function ajustes(c) {
    const a = R.ajustesCaca[c.id] || {}, h = multHoenn(c);
    const xp = { ...(a.xp || {}) }; if (h) xp[h.dex] = h.mult;
    return { quota: a.quota, bulk: a.bulk ?? h?.bulk ?? 1, xp };
  }
  const xpNaCacaAbate = (aj, dex, lv, regiao) => { const t = xpAbate(dex, lv, regiao), m = aj.xp[dex]; return m !== undefined && t > 0 ? Math.max(1, Math.round(t * m)) : t; };

  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // Simula SEG segundos de caça e devolve abates/h e XP base/h (antes de bônus). Não conta o tempo andando até o bando.
  function simular(caca, dex, lv, golpes, deslocamento, semente = 1, opcoes = {}) {
    const SEG = 1800, sp = D.especies[dex];
    const eu = { lv, types: sp.types, st: atributos(sp.base, lv, opcoes.ivs, opcoes.natureza || 0, opcoes.shiny ? R.shinyAtributos : 1, opcoes.lab || 0) };
    const todos = golpes.map(id => ({ id, g: D.golpes[id] })).filter(x => x.g);
    const gs = todos.filter(x => x.g.category !== 'status' && situacao(x.g).tipo !== 'fora');
    // Buff em si mesmo (Swords Dance, Calm Mind…): só os que sobem atributo. Golpe de dano que BAIXA o próprio atributo
    // (Overheat, Leaf Storm, Psycho Boost: −2 At. Esp. por 10 s; Superpower: −1 Ataque) aplica o efeito depois de bater.
    // Golpe de dano com CHANCE de subir atributo (Metal Claw 10%, Meteor Mash 20%, Charge Beam 70%) não é buff: sorteia a cada acerto.
    const sobe = e => e.kind === 'stage' && e.on === 'self' && Object.values(e.stages).every(n => n > 0);
    const buffs = todos.filter(x => x.g.category === 'status' && (x.g.fx || []).some(sobe));
    if (!gs.length) return { abatesH: 0, xpBaseH: 0, dinheiroH: 0 };
    const est = { atk: 0, spa: 0, spe: 0 }, fim = { atk: 0, spa: 0, spe: 0 }, prontoBuff = buffs.map(() => 0);
    const atual = t => { const o = {}; for (const k in est) o[k] = fim[k] > t ? est[k] : 0; return o; };
    const gcdEm = t => intervalo(estagio(eu.st.spe, atual(t).spe), lv);
    const fx = faixa(caca), esquiva = C.dodge[fx] ?? 0, emBando = fx >= C.packSpawn.from, aj = ajustes(caca);
    const cada = (emBando ? C.packSpawn.everyMs : C.wildSpawnEveryMs) / 1000, cap = Math.max(C.wildsPorJogador, aj.quota ?? fx + C.quotaPlus);
    const peso = caca.slots.reduce((s, [, w]) => s + w, 0), r = rng(semente);
    const sortear = () => { let x = r() * peso; for (const [d, w] of caca.slots) if ((x -= w) <= 0) return d; return caca.slots[0][0]; };
    const lvSel = () => caca.levels[0] + Math.floor(r() * (caca.levels[1] - caca.levels[0] + 1));
    // cada selvagem sorteia os 6 IVs (0 a 31) e a natureza ao aparecer, como no jogo
    const alvoDe = (d, l) => {
      const e = D.especies[d], lr = nivelReal(caca.region, l);
      const st = atributos(e.base, lr, Array.from({ length: 6 }, () => Math.floor(r() * 32)), Math.floor(r() * AT.naturezas.length));
      if (aj.bulk !== 1) for (const k of ['hp', 'def', 'spd']) st[k] = Math.max(1, Math.round(st[k] * aj.bulk));
      return { dex: d, lv: lr, lvNominal: l, types: e.types, st };
    };
    const pronto = gs.map(() => 0);
    let t = 0, prox = 0, vivos = [], abates = 0, xp = 0, xpT = 0, din = 0, confusoAte = 0;
    // ₽ por abate pela regra de loot do jogo (calc.js), por espécie desta caça.
    const cacheLucro = {}, lucroAbate = dex => cacheLucro[dex] ??= (typeof Calc !== 'undefined' && Calc?.lucroNaCaca ? Calc.lucroNaCaca(D, caca, dex).total : 0);
    const matar = v => { abates++; const x = xpNaCacaAbate(aj, v.a.dex, v.a.lvNominal, caca.region); xp += x; xpT += xpTreinadorAbate(x); din += lucroAbate(v.a.dex); };
    while (t < SEG) {
      while (prox <= t) {
        const n = emBando ? C.packSpawn.size[0] + Math.floor(r() * (C.packSpawn.size[1] - C.packSpawn.size[0] + 1)) : 1;
        for (let i = 0; i < n && vivos.length < cap; i++) { const a = alvoDe(sortear(), lvSel()); vivos.push({ a, hp: a.st.hp }); }
        prox += cada;
      }
      if (!vivos.length) { t = prox + deslocamento; continue; }
      const gcd = gcdEm(t), e0 = atual(t);
      // buff em si mesmo quando o efeito acabou (até +2 estágios; repetir só renova o tempo)
      const ib = buffs.findIndex((b, i) => prontoBuff[i] <= t && b.g.fx.some(e => sobe(e) && Object.keys(e.stages).some(k => k in est && fim[k] <= t)));
      if (ib >= 0) {
        for (const e of buffs[ib].g.fx) if (sobe(e)) for (const [k, n] of Object.entries(e.stages)) if (k in est) { est[k] = Math.min(C.estagio.maxCima, (fim[k] > t ? est[k] : 0) + n); fim[k] = t + (e.ms || C.stageMs) / 1000; }
        prontoBuff[ib] = t + Math.max(buffs[ib].g.cd || 0, gcd);
        t += Math.max(gcd, buffs[ib].g.cast || 0);
        continue;
      }
      // escolhe o golpe pronto que mais mata agora (valor esperado; desempate: mais dano)
      // Golpe que não gasta a vez (Bullet Punch, Aqua Jet, Quick Attack…): sai assim que recarrega, junto com os outros.
      const livre = gs.some((x, i) => x.g.semVez && pronto[i] <= t);
      let melhor = -1, nota = -1;
      for (let i = 0; i < gs.length; i++) {
        if (pronto[i] > t || (livre && !gs[i].g.semVez)) continue;
        const g = gs[i].g, area = emArea(g) && vivos.length > 1, ok = precisao(g) * (g.dodge ? 1 - esquiva : 1), h = acertosMedios(g), pc = chanceCritico(g);
        const alvos = area ? vivos : [vivos.reduce((m, v) => v.hp < m.hp ? v : m)];
        let mortes = 0, dmg = 0;
        for (const v of alvos) {
          const dN = dano(g, eu, v.a, e0, false, area, v.hp) * h, dC = dano(g, eu, v.a, e0, true, area, v.hp) * h;
          const mata = (dN >= v.hp ? 1 - pc : 0) + (dC >= v.hp ? pc : 0);
          mortes += mata * (area ? emArea(g) : 1); dmg += Math.min(dN, v.hp);
        }
        const s = (mortes * 1000 + dmg / 1000) * ok;
        if (s > nota) { nota = s; melhor = i; }
      }
      if (melhor < 0) { t = Math.min(...pronto.filter(p => p > t)); continue; }
      const g = gs[melhor].g, area = emArea(g) && vivos.length > 1;
      pronto[melhor] = t + Math.max(g.cd || 0, gcd);
      let dur = g.semVez ? 0 : Math.max(gcd, g.cast || 0), acertou = false;
      if (!(confusoAte > t && r() < C.confusaoFalha)) {
        if (g.shape === 'rampage') {
          // Thrash/Outrage/Petal Dance: cada acerto vai num inimigo colado, ao acaso; no fim, o Pokémon fica confuso
          for (let k = 0; k < acertos(g, r) && vivos.length; k++) {
            const v = vivos[Math.floor(r() * vivos.length)];
            if (r() > precisao(g)) continue;
            v.hp -= dano(g, eu, v.a, e0, r() < chanceCritico(g), false, v.hp, r);
            if (v.hp <= 0) { matar(v); vivos = vivos.filter(x => x !== v); }
          }
          dur = Math.max(dur, g.span || 0);
          const conf = (g.fx || []).find(e => e.kind === 'conf' && e.on === 'self'); if (conf) confusoAte = t + dur + conf.ms / 1000;
        } else {
          const alvos = area ? vivos.filter(() => r() < emArea(g)) : [vivos.reduce((m, v) => v.hp < m.hp ? v : m)];
          const varios = area && alvos.length >= 2, n = acertos(g, r);
          for (const v of alvos) {
            if (r() > precisao(g) || (g.dodge && r() < esquiva)) continue;
            acertou = true;
            for (let k = 0; k < n && v.hp > 0; k++) v.hp -= dano(g, eu, v.a, e0, r() < chanceCritico(g), varios, v.hp, r);
            if (v.hp <= 0) matar(v);
          }
          vivos = vivos.filter(v => v.hp > 0);
          if (g.effect === 'EFFECT_RECHARGE') dur += C.rechargeMs / 1000;
        }
        if (acertou) for (const e of g.fx || []) if (sobe(e) && r() * 100 < (e.chance ?? 100))
          for (const [k, n] of Object.entries(e.stages)) if (k in est) { est[k] = Math.min(C.estagio.maxCima, (fim[k] > t ? Math.max(0, est[k]) : 0) + n); fim[k] = t + (e.ms || C.stageMs) / 1000; }
        for (const e of g.fx || []) if (e.kind === 'stage' && e.on === 'self' && !sobe(e) && r() * 100 < (e.chance ?? 100))
          for (const [k, n] of Object.entries(e.stages)) if (k in est && n < 0) { est[k] = Math.max(-C.estagio.maxBaixo, (fim[k] > t ? est[k] : 0) + n); fim[k] = t + (e.ms || C.stageMs) / 1000; }
      }
      t += dur;
    }
    const h = 3600 / SEG;
    return { abatesH: abates * h, xpBaseH: xp * h, xpTreinadorBaseH: xpT * h, dinheiroH: din * h, faixa: fx, simultaneos: cap, ajustes: aj };
  }

  // Resultado de uma caça. op: { dex, lv, golpes, treinador, semente, shiny, ivs, natureza, lab, bonus (soma dos bônus de XP, ex.: 0.35),
  //   expShare: { outros (quantos seguram além de quem caça), eleSegura }, fator (calibração) }
  function caca(c, op) {
    const s = simular(c, op.dex, op.lv, op.golpes, op.deslocamento || 0, 7 + c.name.length, { shiny: op.shiny, ivs: op.ivs, natureza: op.natureza, lab: op.lab });
    const fator = op.fator ?? 1, vet = veterano(op.treinador, op.lv, op.semente), bonus = 1 + (op.bonus || 0);
    // Semente de Arceus: só 10% da EXP em Kanto, Johto, Hoenn e castelos (inteira em Sinnoh, na Outland, na Fronteira, em Orre e no Nightmare)
    const corteSemente = op.semente && ['kanto', 'johto', 'hoenn', 'castelo'].includes(c.region) ? (R.sementeArceus.keep) : 1;
    const xpCheio = s.xpBaseH * fator * (1 + vet) * bonus * corteSemente;
    // Exp. Share: quem segura divide metade da EXP de quem lutou; quem lutou fica com o resto
    const outros = op.expShare?.outros || 0, ele = !!op.expShare?.eleSegura, seguram = outros + (ele ? 1 : 0);
    const parteLutador = seguram ? 0.5 + (ele ? 0.5 / seguram : 0) : 1;
    return {
      abatesH: s.abatesH * fator, faixa: s.faixa, simultaneos: s.simultaneos, veterano: vet,
      xpPokemonH: xpCheio * parteLutador,           // só o Pokémon que caça
      xpPainelH: xpCheio,                            // o que o ANALISADOR soma (quem caça + quem segura o Exp. Share)
      xpTreinadorH: s.xpTreinadorBaseH * fator * bonus,
      ajustes: s.ajustes,
      dinheiroH: s.dinheiroH * fator,
    };
  }

  // Avisos de uma caça que a simulação de abates não mede (ela não conta o dano que o Pokémon toma nem o que o selvagem faz):
  //  - area: quantos dos golpes de farm pegam mais de um selvagem (cone, círculo, área, raio). Com 0, em bando o Pokémon
  //    mata um por vez e o Abates/h real sai bem abaixo do simulado.
  //  - pressao: fração da vida do Pokémon que UM selvagem tira por segundo, na média da caça (peso de cada espécie).
  //    Estimativa: golpes do selvagem pela escolha de golpesSelvagem (abaixo), com IVs médios.
  //    Medido no jogo (16/12): até ~4% foi tranquilo; perto de 8% gastou poção ou morreu; acima de 10% apanhou muito.
  //  - especiais: golpes do selvagem que atrasam a caça (cura, sono, esquiva).
  const ehArea = g => !!g && g.category !== 'status' && emArea(g) > 0; // as mesmas formas que a simulação trata como área
  const ESPECIAL = { EFFECT_RESTORE_HP: 'cura', EFFECT_SOFTBOILED: 'cura', EFFECT_REST: 'cura', EFFECT_MORNING_SUN: 'cura', EFFECT_SYNTHESIS: 'cura', EFFECT_MOONLIGHT: 'cura', EFFECT_WISH: 'cura', EFFECT_SLEEP: 'sono', EFFECT_YAWN: 'sono', EFFECT_EVASION_UP: 'esquiva', EFFECT_MINIMIZE: 'esquiva' };
  // Golpes do selvagem: a regra exata fica no servidor. O site usa a mesma escolha que o código do jogo usa para montar um
  // time a partir do learnset (o melhor golpe de dano de cada tipo do Pokémon, depois os mais fortes de outros tipos,
  // depois o resto), com os golpes aprendidos até o nível dele.
  function golpesSelvagem(dex, lv) {
    const e = D.especies[dex], s = [...new Set(e.learnset.filter(([l]) => l <= lv).map(([, g]) => g))].filter(g => D.golpes[g]);
    const i = s.filter(g => D.golpes[g].power > 0), n = g => D.golpes[g].power * (D.golpes[g].accuracy || 100) / 100 * (e.types.includes(D.golpes[g].type) ? 1.5 : 1), o = [];
    for (const t of e.types) { const l = i.filter(g => D.golpes[g].type === t).sort((a, b) => n(b) - n(a))[0]; if (l && !o.includes(l)) o.push(l); }
    for (const g of [...i].sort((a, b) => n(b) - n(a))) { if (o.length >= 4) break; if (!o.includes(g) && !o.some(x => D.golpes[x].type === D.golpes[g].type)) o.push(g); }
    for (const g of [...s].sort((a, b) => n(b) - n(a))) if (o.length < 4 && !o.includes(g)) o.push(g);
    return o.length ? o : s.slice(-4);
  }
  function risco(caca, op) {
    const sp = D.especies[op.dex];
    const eu = { lv: op.lv, types: sp.types, st: atributos(sp.base, op.lv, op.ivs, op.natureza || 0, op.shiny ? R.shinyAtributos : 1, op.lab || 0) };
    const area = (op.golpes || []).filter(id => ehArea(D.golpes[id]) && situacao(D.golpes[id]).tipo !== 'fora').length;
    const peso = caca.slots.reduce((s, [, w]) => s + w, 0) || 1, lv = Math.round((caca.levels[0] + caca.levels[1]) / 2);
    let pressao = 0;
    const especiais = new Map();
    for (const [d, w] of caca.slots) {
      const e = D.especies[d], lr = nivelReal(caca.region, lv);
      const sel = { lv: lr, types: e.types, st: atributos(e.base, lr) };
      // Em Sinnoh o jogo dá golpes fixos ao selvagem de várias caças.
      const fixos = R.ajustesSinnoh?.[caca.id]?.golpes, gs = (fixos && d === R.ajustesSinnoh[caca.id].dex ? fixos : golpesSelvagem(d, lv)).map(id => D.golpes[id]);
      // golpes que atrasam a caça: os que a espécie já aprendeu até esse nível (pode ter, não é certeza que usa)
      for (const [l, id] of e.learnset) if (l <= lv && ESPECIAL[D.golpes[id]?.effect]) especiais.set(D.golpes[id].name, ESPECIAL[D.golpes[id].effect]);
      // um golpe por intervalo; cada golpe no máximo uma vez por recarga; os mais fortes primeiro
      const gcd = intervalo(sel.st.spe, lr);
      let sobra = 1 / gcd, dps = 0;
      for (const [dmg, cd] of gs.map(g => [dano(g, sel, eu) * ((g.accuracy || 100) / 100), Math.max(g.cd || 0, gcd)]).filter(([x]) => x > 0).sort((a, b) => b[0] - a[0])) {
        const taxa = Math.min(1 / cd, sobra); dps += taxa * dmg; sobra -= taxa; if (sobra <= 1e-9) break;
      }
      pressao += (w / peso) * dps / Math.max(1, eu.st.hp);
    }
    return { area, pressao, especiais: [...especiais].map(([nome, tipo]) => ({ nome, tipo })) };
  }

  // Quanto falta para o próximo nível e em quanto tempo, a partir do % atual no nível.
  function proximoNivel(totalDe, lv, pct, xpH) {
    const span = totalDe(lv + 1) - totalDe(lv), falta = span * (1 - (pct || 0) / 100);
    return { span, falta, horas: xpH > 0 ? falta / xpH : Infinity };
  }

  self.XPCalc = { EFEITOS, ESPECIAIS, risco, ehArea, atributos, classeIv, ajustes, xpNaCacaAbate, nivelReal, xpTreinadorAbate, xpPokemon, xpTreinador, xpAbate, veterano, simular, caca, proximoNivel, dano, status, intervalo, estagio, faixa, situacao };
})();
