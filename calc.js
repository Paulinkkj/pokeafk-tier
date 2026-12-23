// Cálculos do app: dano, confrontos 1x1, notas de ginásio/liga e lucro de farm.
// Combate: modelo do combate em tempo real do pokeAFK com as regras achadas no código do jogo (dados.js → regras.combate):
// dano da 3ª geração, STAB 1,5×, tipos, crítico, precisão suavizada nos golpes esquiváveis, recarga de cada golpe
// e intervalo entre golpes pela fórmula do jogo. Continua sendo um modelo: o combate real roda no servidor.
// Loot: cópia das funções de loot do cliente do jogo (lootDaEspecie / lucroNaCaca).
const Calc = (() => {
  const NIVEL_PADRAO = 100;
  const MULTI = { EFFECT_MULTI_HIT: 3, EFFECT_DOUBLE_HIT: 2, EFFECT_TWINEEDLE: 2, EFFECT_TRIPLE_KICK: 6, EFFECT_RAMPAGE: 3 };
  // Future Sight (e Doom Desire, que tem o mesmo efeito) não fica de fora: no pokeAFK é golpe de área que acerta o local
  // marcado pouco depois (moveshapes do jogo: impactDelayMs; patch de 08/11/2026) e dá para desviar, como os outros esquiváveis.
  const IGNORAR = new Set(['EFFECT_EXPLOSION', 'EFFECT_COUNTER', 'EFFECT_MIRROR_COAT', 'EFFECT_BIDE', 'EFFECT_ENDEAVOR', 'EFFECT_PAIN_SPLIT', 'EFFECT_PERISH_SONG', 'EFFECT_DREAM_EATER', 'EFFECT_SNORE', 'EFFECT_SPIT_UP']);

  // Golpes de Sinnoh com poder que varia (código do jogo): valor médio num 1x1.
  const PODER_1X1 = { WRING_OUT: 75, CRUSH_GRIP: 75, TRUMP_CARD: 86, FLING: 60, PAYBACK: 100, ASSURANCE: 100, METAL_BURST: 90 };
  const poder1x1 = g => PODER_1X1[g.key] ?? g.power;

  let D = null;

  // Atributos no nível, com IV 15 em tudo (a média de um selvagem, que sorteia de 0 a 31) e natureza neutra.
  function status(base, nivel) {
    const f = b => Math.floor((2 * b + 15) * nivel / 100);
    return { hp: f(base.hp) + nivel + 10, atk: f(base.atk) + 5, def: f(base.def) + 5, spa: f(base.spa) + 5, spd: f(base.spd) + 5, spe: f(base.spe) + 5 };
  }

  function efetividade(tipo, tiposAlvo) {
    let m = 1;
    for (const t of tiposAlvo) m *= D.tipos[tipo]?.[t] ?? 1;
    return m;
  }

  // Intervalo geral entre golpes, fórmula do jogo: base × √((1,75 × nível + 5) ÷ Velocidade), entre o mínimo e o máximo.
  const intervalo = (vel, nivel) => { const g = D.regras.combate.gcd; return Math.max(g.min, Math.min(g.max, g.base * Math.sqrt((1.75 * nivel + 5) / Math.max(1, vel)))) / 1000; };
  // Precisão: nos golpes esquiváveis o jogo suaviza o erro (dodgeSoften). Crítico: ×2, chance maior nos de crítico alto.
  const precisao = g => !(g.accuracy > 0) ? 1 : g.dodge ? 1 - (1 - Math.min(g.accuracy, 100) / 100) * D.regras.combate.dodgeSoften : Math.min(g.accuracy, 100) / 100;
  const critico = g => { const c = D.regras.combate.critico; return 1 + c.chance[Math.min(c.chance.length - 1, c.efeitosAlto.includes(g.effect) ? 1 : 0)]; };

  function golpeCausaDano(id) {
    const g = D.golpes[id];
    if (!g || g.category === 'status' || IGNORAR.has(g.effect)) return false;
    if (g.power > 1) return true;
    return ['EFFECT_OHKO', 'EFFECT_LEVEL_DAMAGE', 'EFFECT_DRAGON_RAGE', 'EFFECT_SONICBOOM', 'EFFECT_SUPER_FANG', 'EFFECT_PSYWAVE'].includes(g.effect);
  }

  // Dano esperado de um uso do golpe (já com precisão).
  function dano(id, atacante, alvo) {
    const g = D.golpes[id];
    const ef = efetividade(g.type, alvo.types);
    if (ef === 0) return 0;
    const prec = precisao(g);
    const L = atacante.nivel;
    let d;
    if (g.power <= 1) {
      d = { EFFECT_OHKO: alvo.st.hp / 4, EFFECT_SUPER_FANG: alvo.st.hp / 4, EFFECT_LEVEL_DAMAGE: L, EFFECT_PSYWAVE: L, EFFECT_DRAGON_RAGE: 40, EFFECT_SONICBOOM: 20 }[g.effect] ?? 0;
      return d * prec * (atacante.fator ? atacante.fator(id) : 1);
    }
    const fisico = g.category === 'physical';
    const a = fisico ? atacante.st.atk : atacante.st.spa;
    const def = fisico ? alvo.st.def : alvo.st.spd;
    d = ((2 * L / 5 + 2) * poder1x1(g) * a / def / 50 + 2);
    if (atacante.types.includes(g.type)) d *= 1.5;
    // Focus Punch falha se o usuário apanhar durante a concentração: chance de o alvo não atacar nesse tempo.
    if (g.effect === 'EFFECT_FOCUS_PUNCH') d *= Math.exp(-(g.cast || 1) / (alvo.gcd || 1));
    return d * ef * prec * critico(g) * (g.rajada ? g.rajada + 1 : MULTI[g.effect] ?? 1) * (atacante.fator ? atacante.fator(id) : 1);
  }

  // Faixas das caças (código do jogo): faixa = 1 a 6 pelo nível recomendado; 1–3 soltam um selvagem por vez,
  // 4–6 em bandos de 2 ou 3 (contamos 2,5). Esquiva dos selvagens e dano de cada um vêm das regras do jogo.
  const faixaDaCaca = c => Math.max(1, Math.min(6, Math.ceil(((c.recLv ?? (c.levels[0] + c.levels[1]) / 2) - 5) / 10)));
  function FAIXA(f) {
    const C = D.regras.combate;
    return [f >= C.packSpawn.from ? 2.5 : 1, C.dodge[f] ?? 0, 1 / f];
  }
  const VARIOS = { cone: 1, circle: 1, area: 1, leap: 1, beam: 0.6 }; // feixe: a linha pega parte do bando (estimado)
  const emVarios = g => g.shape === 'leap' && g.radius === 0 ? 0 : VARIOS[g.shape] || 0; // salto com raio 0 (Close Combat, U-turn) pega um alvo só
  // Quanto um golpe rende na caça em relação ao 1x1: acerta mais do bando (fator de área do jogo), mas pode ser esquivado.
  function fatorCaca(faixa) {
    const [bando, esq] = FAIXA(faixa), area = D.regras.combate.areaFactor;
    return id => {
      const g = D.golpes[id];
      const alvos = 1 + (bando - 1) * emVarios(g);
      return (alvos > 1 ? alvos * area : 1) * (g.dodge ? 1 - esq : 1);
    };
  }

  // Ritmo com até 4 golpes: os mais fortes primeiro, cada um limitado pela própria recarga e todos juntos
  // pelo intervalo geral. Devolve o dano por segundo, os golpes por segundo e quanto do tempo o Pokémon fica confuso.
  // Golpes de fúria (Outrage, Thrash, Petal Dance): dão os golpes ao longo de "span" segundos, tempo em que o Pokémon
  // não usa outro golpe, e no fim ele fica confuso (texto do jogo). Na confusão, cada golpe tem a chance de
  // regras.combate.confusaoFalha de falhar e acertar o próprio Pokémon.
  function ritmo(danos, golpes, gcd) {
    const ordem = danos.map((d, i) => i).sort((x, y) => danos[y] - danos[x]);
    let sobra = 1 / gcd, total = 0, acoes = 0, confuso = 0;
    const taxas = [];
    for (const i of ordem) {
      const g = D.golpes[golpes[i]];
      if (danos[i] <= 0) break;
      // Não gasta a vez (Bullet Punch, Aqua Jet, Quick Attack…): soma por cima, só limitado pela própria recarga.
      if (g.semVez) { const tx = 1 / Math.max(g.cd || 1, gcd); total += tx * danos[i]; acoes += tx; taxas[i] = tx; continue; }
      if (sobra <= 0) continue;
      const ocupa = g.effect === 'EFFECT_RECHARGE' ? gcd + D.regras.combate.rechargeMs / 1000 : g.shape === 'rampage' && g.span ? Math.max(gcd, g.span) : gcd;
      const custo = ocupa / gcd;
      const taxa = Math.min(1 / Math.max(g.cd || 1, gcd, ocupa), sobra / custo);
      total += taxa * danos[i];
      acoes += taxa; taxas[i] = taxa;
      for (const e of g.fx || []) if (e.kind === 'conf' && e.on === 'self') confuso += taxa * (e.chance / 100) * (e.ms / 1000);
      sobra -= taxa * custo;
    }
    // Golpe que baixa o próprio atributo (Overheat, Leaf Storm, Psycho Boost: −2 At. Esp. por 10 s; Superpower: −1 Ataque):
    // enquanto o efeito dura, os golpes do mesmo lado (especial ou físico) batem × 2/(2 + n). Ele mesmo só sai fraco
    // se for usado de novo antes do efeito acabar (com recarga de 12 s e efeito de 10 s, não sai).
    for (const j of ordem) {
      if (!taxas[j]) continue;
      for (const e of D.golpes[golpes[j]].fx || []) {
        if (e.kind !== 'stage' || e.on !== 'self' || (e.chance ?? 100) < 100) continue;
        for (const [k, n] of Object.entries(e.stages)) {
          if (n >= 0 || (k !== 'atk' && k !== 'spa')) continue;
          const corte = 1 - 2 / (2 - n), dura = (e.ms || D.regras.combate.stageMs) / 1000, cobre = Math.min(1, taxas[j] * dura);
          for (const i of ordem) {
            if (!taxas[i] || (D.golpes[golpes[i]].category === 'physical' ? 'atk' : 'spa') !== k) continue;
            total -= taxas[i] * danos[i] * corte * (i === j ? (1 / taxas[j] < dura ? 1 : 0) : cobre);
          }
        }
      }
    }
    const falha = (D.regras.combate.confusaoFalha ?? 0) * Math.min(1, confuso);
    return { dps: total * (1 - falha), autoGolpes: acoes * falha };
  }
  const dpsDeDanos = (danos, golpes, gcd) => ritmo(danos, golpes, gcd).dps;
  // Dano de acertar a si mesmo na confusão (regra da 3ª geração: golpe físico de poder 40, sem tipo, sem crítico).
  const autoDano = A => (2 * A.nivel / 5 + 2) * 40 * A.st.atk / A.st.def / 50 + 2;

  function lutador(id, nivel, golpes) {
    const s = D.especies[id];
    const st = status(s.base, nivel);
    return { id: +id, name: s.name, types: s.types, nivel, st, gcd: intervalo(st.spe, nivel), golpes };
  }

  // Golpes que a espécie aprende subindo de nível (o moveset "natural").
  function golpesNaturais(id) {
    return [...new Set(D.especies[id].learnset.map(([, g]) => g))].filter(golpeCausaDano);
  }

  // Golpes disponíveis em cada modo: só por nível; + HMs da Loja de Celadon (compra garantida com ₽);
  // + todos os TMs que dá para conseguir (TM Box, Sinnoh TM Box, Mini TM Box e Dojo de Saffron, que dependem de sorteio ou missão).
  const MODOS = { natural: [], loja: ['loja'], tm: ['loja', 'box', 'sinnoh', 'mini', 'dojo', 'tm'] };
  let modo = 'natural';
  function golpesDisponiveis(id) {
    const fontes = MODOS[modo];
    const extra = Object.values(D.tms || {}).filter(t => fontes.includes(t.fonte) && t.dex.includes(+id)).map(t => t.move);
    return [...new Set([...golpesNaturais(id), ...extra.filter(golpeCausaDano)])];
  }

  function dps(atacante, alvo, golpes = atacante.golpes) {
    return dpsDeDanos(golpes.map(g => dano(g, atacante, alvo)), golpes, atacante.gcd);
  }
  // Vida por segundo que o próprio Pokémon perde batendo em si mesmo na confusão (só quem usa golpe de fúria).
  function autoDps(atacante, alvo, golpes = atacante.golpes) {
    const r = ritmo(golpes.map(g => dano(g, atacante, alvo)), golpes, atacante.gcd);
    return r.autoGolpes ? r.autoGolpes * autoDano(atacante) : 0;
  }

  // Escolhe 4 golpes, um de cada vez, o que mais aumenta o dano contra o conjunto de alvos.
  function escolher4(atacante, candidatos, alvos) {
    const mat = candidatos.map(g => alvos.map(a => dano(g, atacante, a) / a.st.hp));
    const escolhidos = [];
    while (escolhidos.length < 4 && escolhidos.length < candidatos.length) {
      let melhor = -1, nota = -1;
      for (let c = 0; c < candidatos.length; c++) {
        if (escolhidos.includes(c)) continue;
        const set = [...escolhidos, c];
        let soma = 0;
        for (let t = 0; t < alvos.length; t++) soma += dpsDeDanos(set.map(i => mat[i][t]), set.map(i => candidatos[i]), atacante.gcd);
        if (soma > nota) { nota = soma; melhor = c; }
      }
      escolhidos.push(melhor);
    }
    return escolhidos.map(i => candidatos[i]);
  }

  // Fração de vitória de A contra B (0 a 1): quanto antes A derruba B do que B derruba A.
  function confronto(A, B) {
    const da = dps(A, B), db = dps(B, A);
    // Cada um perde vida pelo golpe do outro e pelo próprio golpe quando está confuso.
    const pa = db + autoDps(A, B), pb = da + autoDps(B, A);
    const tA = pb > 0 ? B.st.hp / pb : Infinity, tB = pa > 0 ? A.st.hp / pa : Infinity;
    if (tA === Infinity && tB === Infinity) return 0.5;
    if (tA === Infinity) return 0;
    if (tB === Infinity) return 1;
    return tB / (tA + tB);
  }

  // Fração de vitórias de um Pokémon (já com os golpes de farm) numa caça, contra o bando de cada faixa.
  // selvagem(dex, faixa) devolve o lutador selvagem daquela espécie.
  function vitoriaNaCaca(eu, caca, selvagem) {
    const faixa = faixaDaCaca(caca);
    const slots = caca.slots.filter(([d]) => D.especies[d]);
    const w = slots.reduce((s, [, p]) => s + p, 0);
    if (!w) return null;
    const meu = { ...eu, fator: fatorCaca(faixa) };
    return slots.reduce((s, [d, p]) => s + p * confronto(meu, selvagem(d, faixa)), 0) / w;
  }

  // Para a tela: vitórias de um Pokémon em todas as caças, com os golpes de farm dele e os golpes de cada selvagem.
  function farmPorCaca(dados, id, golpesFarm, golpesDe) {
    D = dados;
    const eu = lutador(id, NIVEL_PADRAO, golpesFarm);
    const base = {};
    const selvagem = (d, f) => ({ ...(base[d] ||= lutador(d, NIVEL_PADRAO, golpesDe(d))), fator: () => FAIXA(f)[2] * FAIXA(f)[0] });
    return D.cacas.map(c => vitoriaNaCaca(eu, c, selvagem));
  }

  // Treinadores da Liga agrupados (o Campeão de Kanto tem 3 times, um por inicial).
  function grupoTreinadores() {
    const g = new Map();
    for (const [k, t] of Object.entries(D.liga)) {
      const id = t.region + ':' + t.cls + ':' + t.name;
      if (!g.has(id)) g.set(id, { id, name: t.name, cls: t.cls, region: t.region, times: [], ordem: Math.max(...t.party.map(p => p.lv)) });
      g.get(id).times.push(t.party);
    }
    return [...g.values()].sort((a, b) => a.ordem - b.ordem);
  }

  // progresso(fração de 0 a 1) é chamado durante o cálculo, para a tela mostrar quanto falta.
  function analisar(dados, progresso = () => {}, modoGolpes = 'natural') {
    D = dados;
    modo = modoGolpes;
    const ids = Object.keys(D.especies);
    // 1) moveset recomendado (no modo de golpes escolhido) contra todas as espécies, no nível 100.
    const alvos100 = ids.map(id => lutador(id, NIVEL_PADRAO, []));
    const porId = {};
    let passo = 0;
    for (const a of alvos100) {
      progresso(0.35 * passo++ / alvos100.length);
      a.golpes = escolher4(a, golpesDisponiveis(a.id), alvos100);
      porId[a.id] = a;
    }
    // 2) % de counter: contra quantas espécies vence no 1x1 (mesmo nível).
    const res = {};
    passo = 0;
    for (const A of alvos100) {
      progresso(0.35 + 0.1 * passo++ / alvos100.length);
      let vence = 0;
      const lista = [];
      for (const B of alvos100) {
        if (B === A) continue;
        const f = confronto(A, B);
        if (f > 0.5) vence++;
        lista.push([B.id, f]);
      }
      lista.sort((x, y) => y[1] - x[1]);
      res[A.id] = { id: A.id, golpes: A.golpes, counter: vence / (alvos100.length - 1), vence: lista.slice(0, 8), perde: lista.slice(-8).reverse(), treinadores: {} };
    }
    // 3) ginásios e liga: para cada treinador, o melhor moveset natural contra o time dele.
    const treinadores = grupoTreinadores();
    passo = 0;
    for (const t of treinadores) {
      progresso(0.45 + 0.35 * passo++ / treinadores.length);
      for (const id of ids) {
        let somaFrac = 0, somaMargem = 0, golpesMelhor = null, venceMelhor = -1;
        for (const time of t.times) {
          const rivais = time.map(p => lutador(p.dex, p.lv, p.moves.filter(golpeCausaDano)));
          const nivelMedio = Math.round(rivais.reduce((s, r) => s + r.nivel, 0) / rivais.length);
          const eu = lutador(id, nivelMedio, []);
          eu.golpes = escolher4(eu, golpesDisponiveis(id), rivais);
          let v = 0;
          for (const r of rivais) {
            const meu = { ...eu, nivel: r.nivel, st: status(D.especies[id].base, r.nivel) };
            const f = confronto(meu, r);
            if (f > 0.5) v++;
            somaMargem += f / rivais.length;
          }
          somaFrac += v / rivais.length;
          if (v > venceMelhor) { venceMelhor = v; golpesMelhor = eu.golpes; }
        }
        res[id].treinadores[t.id] = { frac: somaFrac / t.times.length, margem: somaMargem / t.times.length, vence: venceMelhor, total: t.times[0].length, golpes: golpesMelhor };
      }
    }
    // 3b) farm: quem vence as caças que mais rendem. Cada caça pesa pelo ₽/abate dela.
    // Na caça o seu Pokémon enfrenta bandos: golpes em área acertam vários, mas os selvagens esquivam
    // e cada um bate mais fraco (o bando todo ataca junto).
    const cacas = (D.cacas || []).map(c => ({ ...c, lucro: lucroPorCaca(D, c) }));
    const pesoFarm = cacas.reduce((s, c) => s + c.lucro, 0) || 1;
    const melhoresCaca = cacas.map(() => []);
    const selvagens = {};
    for (let f = 1; f <= 6; f++) {
      const [bando, , forca] = FAIXA(f);
      selvagens[f] = {};
      for (const B of alvos100) selvagens[f][B.id] = { ...B, fator: () => forca * bando };
    }
    passo = 0;
    for (const A of alvos100) {
      progresso(0.8 + 0.2 * passo++ / alvos100.length);
      // Moveset de farm: os 4 golpes que mais rendem na faixa 6, onde ficam quase todas as caças.
      const golpesFarm = escolher4({ ...A, fator: fatorCaca(6) }, golpesDisponiveis(A.id), alvos100);
      const eu = { ...A, golpes: golpesFarm };
      let soma = 0;
      cacas.forEach((c, i) => {
        const v = vitoriaNaCaca(eu, c, (d, f) => selvagens[f][d]);
        if (v == null) return;
        soma += c.lucro * v;
        melhoresCaca[i].push([A.id, v]);
      });
      res[A.id].farm = soma / pesoFarm;
      res[A.id].golpesFarm = golpesFarm;
    }
    for (const l of melhoresCaca) { l.sort((a, b) => b[1] - a[1]); l.length = Math.min(l.length, 40); }

    // 4) notas por critério.
    const media = (id, filtro) => {
      const ts = treinadores.filter(filtro);
      return ts.reduce((s, t) => s + res[id].treinadores[t.id].frac, 0) / ts.length;
    };
    const regioes = [...new Set(treinadores.map(t => t.region))];
    for (const id of ids) {
      const r = res[id];
      r.notas = { counter: r.counter };
      for (const reg of regioes) {
        r.notas['gin-' + reg] = media(id, t => t.region === reg && t.cls === 'LEADER');
        r.notas['liga-' + reg] = media(id, t => t.region === reg && t.cls !== 'LEADER');
      }
      r.notas.ginasios = media(id, t => t.cls === 'LEADER');
      r.notas.liga = media(id, t => t.cls !== 'LEADER');
      r.notas.geral = 0.4 * r.counter + 0.3 * r.notas.ginasios + 0.3 * r.notas.liga;
      r.notas.farm = r.farm;
    }
    return { res, treinadores, regioes, melhoresCaca };
  }

  // S = 5% melhores, A = 15%, B = 30%, C = 30%, D = resto.
  function tiers(lista, nota) {
    const ord = [...lista].sort((a, b) => nota(b) - nota(a));
    const cortes = [['S', 0.05], ['A', 0.20], ['B', 0.50], ['C', 0.80], ['D', 1]];
    const out = Object.fromEntries(cortes.map(([t]) => [t, []]));
    // Lista grande: corte pela posição de cada um. Lista pequena (menos de 20, quando nem um cabe nos 5% do S): conta só
    // quem está à frente, para o melhor ficar no S, e nota empatada fica na mesma tier (antes 1 Pokémon sozinho caía no D).
    const pequena = ord.length < 20;
    let ant = null;
    ord.forEach((x, i) => {
      const t = pequena && i > 0 && nota(x) === nota(ord[i - 1]) ? ant
        : cortes.find(([, c]) => (pequena ? i / ord.length < c - 1e-9 : (i + 1) / ord.length <= c + 1e-9))[0];
      out[t].push(x); ant = t;
    });
    return out;
  }

  // ---------- Loot (cópia das funções de loot do cliente do jogo) ----------
  // Como o jogo calcula o drop de um selvagem numa caça:
  //  1. taxa de loot: 0,25 da tabela da espécie (1 para os iniciantes de Kanto enquanto o treinador é baixo; Fronteira e
  //     Outland têm taxa própria);
  //  2. a tabela escala com o nível do selvagem em relação à caça de referência da espécie (economia por nível);
  //  3. pedras só caem em Kanto de evoluções e de Pokémon fortes avulsos;
  //  4. teto de ₽ por abate da espécie e da caça (Johto, Hoenn, Sinnoh, Outland, Fronteira) e corte por caça (huntCut);
  //  5. bônus de venda por região (+25% em Hoenn, Fronteira e Outland) na CHANCE dos itens de venda, até 100%.
  // O resultado é a chance de cada item num abate; ₽ por abate = soma de chance × preço de venda ao balconista.
  const cacheLoot = new WeakMap();
  function preparoLoot(dados) {
    if (cacheLoot.has(dados)) return cacheLoot.get(dados);
    const L = dados.regras.loot, I = dados.itens;
    const semValor = new Set(L.semValor), foraDoTeto = new Set(L.foraDoTeto);
    const evolucoes = new Set(Object.values(dados.especies).flatMap(e => e.evo || []).map(Number).filter(n => n <= 386)); // o jogo não conta aqui as evoluções de Sinnoh
    // Caça de referência de cada espécie (a primeira em que ela é a principal; na mesma região, a de nível mais baixo).
    const ref = new Map();
    for (const c of dados.cacas) {
      if (c.mode || c.hand || c.main == null) continue;
      const r = ref.get(c.main);
      if (!r || (r.region === c.region && c.levels[0] < r.levels[0])) ref.set(c.main, c);
    }
    const P = { L, I, semValor, foraDoTeto, evolucoes, ref, porId: new Map(dados.cacas.map(c => [c.id, c])), cacheTeto: new Map(), ouroSinnoh: dados.regras.ajustesSinnoh };
    cacheLoot.set(dados, P);
    return P;
  }
  function lootDe(dados) {
    const P = preparoLoot(dados), { L, I } = P;
    const valor = item => P.semValor.has(item) || !I[item] ? 0 : I[item].sell;
    const cat = item => I[item]?.cat;
    const regiaoBase = r => r === 'frontier' ? 'outland' : r ?? '';
    const tetoFronteira = c => c?.region === 'frontier' && c.id && L.fronteira.teto[c.id] !== undefined ? L.fronteira.teto[c.id] : undefined;
    const faixaOutland = c => regiaoBase(c?.region) === 'outland' && c?.id !== undefined ? L.outland.faixaDaCaca[c.id] : undefined;
    const tetoPorNivel = n => { const t = L.outland.teto; return Math.round(t.base + t.perLevel * Math.max(0, n - t.from)); };
    function teto(tabela, c) {
      if (c?.region === 'frontier' && c.id) return tetoFronteira(c);
      // Sinnoh (23/12/2026): o jogo limita o ₽ por abate pela faixa da caça.
      if (c?.region === 'boreal' && P.ouroSinnoh?.[c.id]?.ouro) return P.ouroSinnoh[c.id].ouro;
      const o = regiaoBase(c?.region), t = faixaOutland(c), chave = `${o}:${t}`;
      if (t && Object.hasOwn(tabela, chave)) return tetoPorNivel(c.levels[0]);
      const n = t && Object.hasOwn(tabela, chave) ? chave : o;
      return Object.hasOwn(tabela, n) ? tabela[n] : undefined;
    }
    const freio = c => { const a = c?.brake; return a !== undefined && Number.isFinite(a) && a >= 0 && a < 1 ? a : 1; };
    const comumPorNivel = lv => {
      const a = L.comumPorNivel;
      if (!Number.isFinite(lv) || lv < 1) return 0;
      if (lv <= a[0][0]) return a[0][1];
      for (let i = 1; i < a.length; i++) { const [t, r] = a[i], [n, s] = a[i - 1]; if (lv <= t) return s + (r - s) * (lv - n) / (t - n); }
      return a.at(-1)[1];
    };
    const economia = lv => lv * comumPorNivel(lv);
    const escalaNivel = (dex, lv) => { const o = P.ref.get(dex); return o ? economia(lv) / economia((o.levels[0] + o.levels[1]) / 2) : 1; };
    const taxaRegiao = c => {
      if (c?.region === 'frontier' && c.id && tetoFronteira(c) !== undefined) return L.fronteira.taxa;
      const a = faixaOutland(c);
      const t = a ? (L.outland.taxaCaca?.[c.id] ?? L.outland.taxa?.[a]) : undefined;
      return t !== undefined && Number.isFinite(t) && t > 0 ? t : 1;
    };
    const taxa = (dex, principal = dex, nivelTreinador = 1, c) => {
      const ini = L.iniciantes.includes(principal), fim = c?.region === 'kanto' && nivelTreinador >= L.fimIniciante;
      return ini && !fim ? 1 : L.taxa * taxaRegiao(c);
    };
    const pedraLiberada = (dex, c) => c?.region !== 'kanto' || P.evolucoes.has(+dex) || L.fortesAvulsos.includes(+dex);
    // Escala a tabela: abaixo de 1 reduz os itens não garantidos; acima de 1 põe o valor extra no item mais caro.
    function escalarTabela(dex, a) {
      const t = dados.drops[dex] || [];
      let n = -1;
      if (a > 1) t.forEach(([i, , fixo], l) => { const m = cat(i); if (!fixo && m !== 'stone' && m !== 'evo' && valor(i) > 0 && (n < 0 || valor(i) > valor(t[n][0]))) n = l; });
      if (n < 0) return t.map(([i, c, fixo]) => [i, fixo ? c : Math.min(1, c * a)]);
      const extra = (a - 1) * t.reduce((s, [i, c, fixo]) => s + (fixo ? 0 : c * valor(i)), 0);
      return t.map(([i, c], l) => [i, Math.min(1, l === n ? c + extra / valor(i) : c)]);
    }
    const corte = c => { const a = c?.id !== undefined && Object.hasOwn(L.corte, c.id) ? L.corte[c.id] : 1; return Number.isFinite(a) && a >= 0 && a <= 1 ? a : 1; };
    function base(dex, lv, nivelTreinador, principal, c) {
      const n = taxa(dex, principal, nivelTreinador, c), pedra = pedraLiberada(dex, c);
      const itens = escalarTabela(dex, escalaNivel(dex, lv)).map(([u, p]) => [u, !pedra && cat(u) === 'stone' ? 0 : p * n]);
      const t = teto(L.tetoBase, c) ?? NaN;
      const soma = Number.isFinite(t) && t >= 0 ? itens.reduce((s, [u, p]) => s + p * valor(u), 0) : 0;
      const m = Number.isFinite(t) && t >= 0 && soma > t ? t / soma : 1;
      return { itens, fator: m * corte(c) };
    }
    // Teto de ₽ por abate da caça inteira (média das espécies e níveis dela).
    function tetoCaca(c, nivelTreinador = 1) {
      const t = teto(L.tetoCaca, c) ?? NaN, h = c?.id !== undefined ? P.porId.get(c.id) : undefined;
      if (!h || h.region !== c.region || !Number.isFinite(t) || t < 0) return 1;
      const chave = [h.id, t, teto(L.tetoBase, c), corte(c), taxa(h.main, h.main, nivelTreinador, c)].join('|');
      let s = P.cacheTeto.get(chave);
      if (s === undefined) {
        let soma = 0, peso = 0;
        for (const [dex, w, , lv] of h.slots) {
          let u = 0;
          for (let n = lv[0]; n <= lv[1]; n++) { const { itens, fator } = base(dex, n, nivelTreinador, h.main, c); u += itens.reduce((x, [g, p]) => x + (valor(g) > 0 ? p * fator * valor(g) : 0), 0); }
          soma += w * u / (lv[1] - lv[0] + 1); peso += w;
        }
        const media = peso ? soma / peso : 0;
        s = media > t ? t / media : 1;
        P.cacheTeto.set(chave, s);
      }
      return s;
    }
    const bonusVenda = c => { const b = c?.region && Object.hasOwn(L.bonusVendaRegiao, c.region) ? L.bonusVendaRegiao[c.region] : 1; return Number.isFinite(b) && b >= 1 ? b : 1; };
    const itemDeVenda = i => valor(i) > 0 && !P.foraDoTeto.has(i) && cat(i) !== 'stone' && cat(i) !== 'evo';
    const limitar = (i, a, boost = 1) => P.foraDoTeto.has(i) ? a : Math.min(1, a * Math.max(1, boost));
    function chances(dex, lv, nivelTreinador, principal, boost = 1, c) {
      const { itens, fator } = base(dex, lv, nivelTreinador, principal, c);
      const tc = tetoCaca(c, nivelTreinador), m = (tc < 1 ? fator * tc : fator) * freio(c), u = c?.id !== undefined ? bonusVenda(c) : 1;
      return itens.map(([i, p]) => { const A = m < 1 && valor(i) > 0 ? p * m : p; return [i, limitar(i, u !== 1 && itemDeVenda(i) ? A * u : A, boost)]; });
    }
    const corte01 = (x, a, o) => Math.max(0, Math.min(1, (o - x) / (o - a)));
    function inicio(lv, nivelTreinador) {
      const o = L.inicio; if (!Number.isFinite(lv) || !Number.isFinite(nivelTreinador) || lv < 1 || nivelTreinador < 1) return 0;
      return Math.max(o.minWildLv, lv) * o.extraPerLevel * corte01(nivelTreinador, o.fullTrainerLv, o.endTrainerLv) * corte01(lv, o.fullWildLv, o.endWildLv) * corte01(nivelTreinador - lv, o.fullGap, o.endGap);
    }
    const frutaMaisBarata = dex => (dados.drops[dex] || []).map(([i]) => i).filter(i => I[i]?.cat === 'berry' && I[i].sell > 0).sort((a, b) => I[a].sell - I[b].sell)[0] ?? 'razz-berry';
    // Chance de cada item num abate da espécie dex, no nível lv, na caça c (nível do treinador: alto = sem regras de início).
    function lootDaEspecie(dex, lv, c, nivelTreinador = 1000, boost = 1) {
      if (!dados.drops[dex] || !(lv >= 1)) return [];
      const principal = c?.main ?? dex, s = chances(dex, lv, nivelTreinador, principal, boost, c);
      const extra = inicio(lv, nivelTreinador) * taxa(dex, principal, nivelTreinador, c);
      if (extra > 0) { const f = frutaMaisBarata(dex), q = extra / I[f].sell, x = s.find(([u]) => u === f); x ? x[1] += q : s.push([f, q]); }
      return s.filter(([, p]) => p > 0);
    }
    return { lootDaEspecie, valor, ref: P.ref };
  }
  const itensComValor = (dados, lista) => {
    const out = lista.map(([item, chance]) => { const it = dados.itens[item] || { name: item, sell: 0 }; const preco = lootDe(dados).valor(item); return { item, nome: it.name, chance, preco, valor: chance * preco }; });
    return { total: out.reduce((s, x) => s + x.valor, 0), itens: out.sort((a, b) => b.valor - a.valor) };
  };
  // Drops de uma espécie como a Poképédia mostra: na caça de referência de Johto, pela regra completa no meio da faixa;
  // nas outras, a tabela × a taxa de loot (lendários: a tabela inteira).
  function lucroPorAbate(dados, id) {
    const Lt = lootDe(dados), c = Lt.ref.get(+id);
    if (c?.region === 'johto') return itensComValor(dados, Lt.lootDaEspecie(+id, (c.levels[0] + c.levels[1]) / 2, c, 1000));
    const lend = (dados.captura?.tier?.[0] || []).includes(+id), L = dados.regras.loot;
    const taxa = lend ? 1 : L.iniciantes.includes(+id) ? 1 : L.taxa;
    return itensComValor(dados, (dados.drops[id] || []).map(([i, p]) => [i, p * taxa]));
  }
  // ₽ por abate de uma espécie numa caça, na média dos níveis em que ela aparece ali (regra completa do jogo).
  function lucroNaCaca(dados, caca, dex, nivelTreinador = 1000) {
    const Lt = lootDe(dados), slot = caca.slots.find(([d]) => +d === +dex);
    if (!slot) return { total: 0, itens: [] };
    const [a, b] = slot[3] || caca.levels, soma = new Map();
    for (let n = a; n <= b; n++) for (const [i, p] of Lt.lootDaEspecie(+dex, n, caca, nivelTreinador)) soma.set(i, (soma.get(i) || 0) + p / (b - a + 1));
    return itensComValor(dados, [...soma]);
  }
  // ₽ médio por abate numa caça (espécies pesadas pela chance de aparecer). multLucro: bônus de patch ainda não extraído.
  function lucroPorCaca(dados, caca, nivelTreinador = 1000) {
    const peso = caca.slots.reduce((s, [, w]) => s + w, 0) || 1;
    const bonus = (dados.multLucro?.[caca.region] ?? 1) * (dados.multLucroCaca?.[caca.id] ?? 1);
    return bonus * caca.slots.reduce((s, [dex, w]) => s + lucroNaCaca(dados, caca, dex, nivelTreinador).total * w / peso, 0);
  }

  // Venda ao balconista (código do jogo): o maior entre preço do nível × fator do Tier de captura,
  // o piso regional de Hoenn e o piso da espécie. A curva interpola em escala log entre os pontos e segue além do último.
  function vendaBalconista(dados, dex, nivel) {
    const c = dados.captura, k = c.curve;
    let preco = k[0][1];
    if (nivel > k[0][0]) {
      let i = k.findIndex(([l]) => l >= nivel); if (i < 0) i = k.length - 1;
      const [[l0, p0], [l1, p1]] = [k[i - 1], k[i]];
      preco = p0 * Math.pow(p1 / p0, Math.log(nivel / l0) / Math.log(l1 / l0));
    }
    const arred = x => { const a = x < 100 ? 5 : x < 1e3 ? 10 : x < 1e4 ? 100 : 1e3; return Math.max(a, Math.round(x / a) * a); };
    const tier = Object.keys(c.tier).find(t => c.tier[t].includes(+dex));
    const fator = c.first.includes(+dex) ? c.groups.first : c.groups[tier];
    if (fator === undefined) return 0;
    const [ini, fim] = c.regionSale.dex, piso = c.regionFloor.find(f => dex >= f.dex[0] && dex <= f.dex[1]);
    const pisoRegiao = dex >= ini && dex <= fim && piso ? arred((piso.lines.includes(+dex) ? piso.strong : piso.min) * c.regionSale.share / (1 + c.profitTo)) : 0;
    return Math.max(arred(preco * fator), pisoRegiao, c.speciesSale[dex] ?? 0);
  }

  // Nível de quem você captura numa caça: Johto/Hoenn pelo estágio na linha de evolução, Outland/Orre/Nightmare fixo,
  // o resto 70–80% do nível do selvagem (aqui o meio, 75%), de 5 até o teto.
  function nivelCapturado(dados, dex, regiao, nivelSelvagem) {
    const c = dados.captura, E = dados.especies;
    // Regra do jogo: numa espécie até o nº 386, as evoluções novas de Sinnoh não contam no tamanho da linha.
    const vale = n => +dex > 386 || n <= 386;
    const pre = {}; for (const id in E) for (const n of (E[id].evo || []).filter(vale)) pre[n] ??= +id;
    let base = +dex, estagio = 1; while (pre[base] && estagio < 10) { base = pre[base]; estagio++; }
    const comp = (id, n) => n > 0 ? 1 + Math.max(0, ...(E[id]?.evo || []).filter(vale).map(x => comp(x, n - 1))) : 1;
    const nv = c.caughtStageLevel[regiao]?.[comp(base, 5)]?.[estagio - 1];
    if (nv) return Math.min(c.maxLevel, nv);
    if (c.caughtRegionLevel[regiao]) return Math.min(c.maxLevel, c.caughtRegionLevel[regiao]);
    const [a, b] = c.caughtLevel;
    return Math.min(c.caughtMaxLevel, c.maxLevel, Math.max(5, Math.round(nivelSelvagem * (a + b) / 2)));
  }

  // Mude VERSAO sempre que o cálculo mudar: invalida o resultado guardado no navegador.
  return { VERSAO: 16, MODOS, analisar, farmPorCaca, tiers, lucroPorAbate, lucroNaCaca, lucroPorCaca, faixaDaCaca, vendaBalconista, nivelCapturado, efetividade: (d, t, ts) => { D = d; return efetividade(t, ts); }, _interno: { confronto, dano, lutador, golpesNaturais, golpesDisponiveis, escolher4, usarModo: m => { modo = m; } } };
})();

if (typeof module !== 'undefined') module.exports = Calc;
