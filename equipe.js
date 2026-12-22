// Aba "Monte sua equipe": escolhe até 6 Pokémon e 4 golpes de cada; a página mostra, em português simples,
// contra quais tipos a equipe bate forte, de quais ela tem medo e o que falta.
// Usa a tabela de tipos do próprio jogo (D.tipos) e os golpes da Poképédia (D.golpes, learnset e TMs).
// Usa o que o script principal do index.html exporta em self.SITE (D, $, esc, sp, TIPOS, sprites, guardar/ler e os Meus Pokémon).
(function () {
  'use strict';
  const { D, $, esc, sp, dex, TIPOS, tyTag, SPR, ler, guardar } = self.SITE;
  const MAX = 6;
  const TIPOS_JOGO = Object.keys(TIPOS).filter(t => t !== 'crystal' && D.tipos[t]);
  // Golpes que o modelo da calculadora também ignora (dano que depende de algo que a página não sabe).
  const IGNORAR = new Set(['EFFECT_EXPLOSION', 'EFFECT_COUNTER', 'EFFECT_MIRROR_COAT', 'EFFECT_BIDE', 'EFFECT_ENDEAVOR', 'EFFECT_PAIN_SPLIT', 'EFFECT_PERISH_SONG', 'EFFECT_DREAM_EATER', 'EFFECT_SNORE', 'EFFECT_SPIT_UP']);
  const NOME_FONTE = { loja: 'HM da Loja de Celadon', box: 'TM Box (sorteio)', sinnoh: 'Sinnoh TM Box (sorteio)', mini: 'Mini TM Box (sorteio)', dojo: 'Dojo de Saffron', tm: 'TM' };

  const ef = (atk, defs) => defs.reduce((m, d) => m * (D.tipos[atk]?.[d] ?? 1), 1);
  const nomeTipo = t => TIPOS[t]?.[0] || t;
  const causaDano = m => { const g = D.golpes[m]; return !!g && g.category !== 'status' && (g.power || 0) > 1 && !IGNORAR.has(g.effect); };

  // Golpes que a espécie pode ter: por nível (com o nível) e por TM/HM (com a fonte).
  const cacheGolpes = new Map();
  function golpesDe(id) {
    if (cacheGolpes.has(id)) return cacheGolpes.get(id);
    const nivel = new Map();
    for (const [l, m] of sp(id).learnset) if (D.golpes[m] && (!nivel.has(m) || l < nivel.get(m))) nivel.set(m, l);
    const tm = new Map();
    for (const t of Object.values(D.tms || {})) if (t.fonte !== 'sem' && t.dex.includes(+id) && D.golpes[t.move] && !nivel.has(t.move)) tm.set(t.move, t.fonte);
    const r = { nivel, tm };
    cacheGolpes.set(id, r);
    return r;
  }

  // Escolha automática: os 4 golpes que, juntos, tiram mais vida por segundo de um alvo de cada um dos 18 tipos.
  // Usa o mesmo modelo de combate da Tier list (Calc): força física ou especial do Pokémon, bônus do mesmo tipo,
  // recarga de cada golpe e o intervalo entre golpes. Os alvos são iguais em tudo, menos no tipo.
  let alvosTipo = null;
  function alvos() {
    if (alvosTipo) return alvosTipo;
    const I = Calc._interno;
    alvosTipo = TIPOS_JOGO.map(t => {
      const a = I.lutador(1, 100, []);
      a.types = [t];
      for (const k of ['hp', 'atk', 'def', 'spa', 'spd', 'spe']) a.st[k] = k === 'hp' ? 330 : 185;
      return a;
    });
    return alvosTipo;
  }
  function melhores4(id, comTm) {
    const { nivel, tm } = golpesDe(id);
    const cand = [...nivel.keys(), ...(comTm ? tm.keys() : [])].filter(causaDano);
    if (!cand.length) return [];
    try {
      Calc.efetividade(D, 'normal', ['normal']);
      const I = Calc._interno, eu = I.lutador(id, 100, []);
      return I.escolher4(eu, cand, alvos()).slice(0, 4);
    } catch {
      // Sem o modelo de combate: o mais forte por tipo, com o bônus do mesmo tipo.
      const tipos = sp(id).types;
      const forca = m => { const g = D.golpes[m]; return g.power * Math.min(1, (g.accuracy || 100) / 100) * (tipos.includes(g.type) ? 1.5 : 1) / Math.max(1.6, g.cd || 1.6); };
      const nota = conj => TIPOS_JOGO.reduce((s, t) => s + Math.max(0, ...conj.map(m => forca(m) * ef(D.golpes[m].type, [t]))), 0);
      const r = [];
      while (r.length < 4 && r.length < cand.length) r.push(cand.filter(m => !r.includes(m)).reduce((a, m) => nota([...r, m]) > nota([...r, a]) ? m : a));
      return r;
    }
  }

  // ---------- Estado: guardado no navegador e no link (#equipe?t=248.89.242.157.70_282...) ----------
  let equipe = [];
  const comTm = () => $('eq-tm')?.checked;
  const codificar = () => equipe.map(p => [p.id, ...p.g].join('.')).join('_');
  function decodificar(txt) {
    const r = [];
    for (const parte of String(txt || '').split('_')) {
      const [id, ...g] = parte.split('.').map(Number);
      if (!sp(id) || r.length >= MAX) continue;
      const { nivel, tm } = golpesDe(id);
      r.push({ id, g: g.filter(m => nivel.has(m) || tm.has(m)).slice(0, 4) });
    }
    return r;
  }
  function salvar() {
    guardar('pkafk-equipe', codificar());
    const novo = '#equipe' + (equipe.length ? '?t=' + codificar() : '');
    if (location.hash !== novo) history.replaceState(null, '', novo);
  }
  function carregar() {
    const q = location.hash.match(/[?&]t=([\d._]+)/);
    equipe = decodificar(q ? q[1] : ler('pkafk-equipe'));
  }

  function adicionar(id) {
    if (!sp(id)) return 'Não achei esse Pokémon. Digite o nome como aparece no jogo, ou o número.';
    if (equipe.length >= MAX) return 'A equipe já tem 6 Pokémon. Tire um para colocar outro.';
    if (equipe.some(p => p.id === id)) return `${sp(id).name} já está na equipe. Nas batalhas o jogo não aceita a mesma espécie duas vezes.`;
    equipe.push({ id, g: melhores4(id, comTm()) });
    return '';
  }

  // ---------- Desenho ----------
  const sprite = id => SPR[id] ? `<img class="eq-spr" src="${SPR[id]}" alt="" width="80" height="60">` : '';
  const ponto = t => `<i class="eq-pt" style="background:${TIPOS[t]?.[1] || '#777'}"></i>`;

  function opcoes(id, atual) {
    const { nivel, tm } = golpesDe(id);
    const ordem = m => (causaDano(m) ? 0 : 1) * 1e4 + D.golpes[m].name.charCodeAt(0);
    const op = (m, extra) => `<option value="${m}"${m === atual ? ' selected' : ''}>${esc(D.golpes[m].name)} · ${esc(nomeTipo(D.golpes[m].type))}${causaDano(m) ? ' · poder ' + D.golpes[m].power : ' · sem dano'}${extra}</option>`;
    const porNivel = [...nivel].sort((a, b) => ordem(a[0]) - ordem(b[0])).map(([m, l]) => op(m, l > 1 ? ` · Nv. ${l}` : ''));
    const porTm = [...tm].sort((a, b) => ordem(a[0]) - ordem(b[0])).map(([m, f]) => op(m, ` · ${NOME_FONTE[f] || 'TM'}`));
    return `<option value="">— escolha —</option><optgroup label="Aprende subindo de nível">${porNivel.join('')}</optgroup>${porTm.length ? `<optgroup label="Precisa de TM ou HM">${porTm.join('')}</optgroup>` : ''}`;
  }

  function cartao(p, i) {
    const s = sp(p.id);
    const sels = [0, 1, 2, 3].map(k => {
      const m = p.g[k], g = m != null ? D.golpes[m] : null;
      return `<label class="eq-golpe">${g ? ponto(g.type) : '<i class="eq-pt vazio"></i>'}<span class="vh">Golpe ${k + 1} de ${esc(s.name)}</span>
        <select data-i="${i}" data-k="${k}">${opcoes(p.id, m)}</select></label>`;
    }).join('');
    return `<li class="eq-card" style="--cor:${TIPOS[s.types[0]]?.[1] || '#777'}">
      <div class="eq-topo"><span class="eq-num">${i + 1}</span>${sprite(p.id)}<div><h3>${esc(s.name)}</h3><small>${dex(p.id)}</small><div>${s.types.map(tyTag).join('')}</div></div></div>
      <p class="eq-rot">Golpes</p>${sels}
      <div class="eq-acoes"><button type="button" data-auto="${i}">Escolher os golpes pra mim</button><button type="button" data-tirar="${i}">Tirar da equipe</button></div>
    </li>`;
  }

  function renderCartoes() {
    const vagas = Array.from({ length: MAX - equipe.length }, (_, k) => `<li class="eq-card eq-vaga"><span class="eq-num">${equipe.length + k + 1}</span><p>Vaga livre</p></li>`).join('');
    $('eq-cartoes').innerHTML = equipe.map(cartao).join('') + vagas;
    $('eq-qtd').textContent = `${equipe.length} de ${MAX}`;
    $('eq-limpar').hidden = !equipe.length;
    $('eq-copiar').hidden = !equipe.length;
  }

  // Quantos da equipe batem forte (2× ou mais) em cada tipo, e quantos tomam dano dobrado de cada tipo.
  function analisar() {
    const golpes = p => p.g.filter(causaDano);
    const cobre = {}, fracos = {}, fracos4 = {}, resiste = {}, contagem = {};
    for (const t of TIPOS_JOGO) {
      cobre[t] = equipe.filter(p => golpes(p).some(m => ef(D.golpes[m].type, [t]) >= 2)).map(p => p.id);
      const tomados = equipe.map(p => ({ id: p.id, x: ef(t, sp(p.id).types) }));
      fracos[t] = tomados.filter(o => o.x >= 2).map(o => o.id);
      fracos4[t] = tomados.filter(o => o.x >= 4).map(o => o.id);
      resiste[t] = tomados.filter(o => o.x <= 0.5).map(o => o.id);
    }
    const vistos = new Set();
    for (const p of equipe) for (const m of golpes(p)) if (!vistos.has(m)) { vistos.add(m); const t = D.golpes[m].type; contagem[t] = (contagem[t] || 0) + 1; }
    return { cobre, fracos, fracos4, resiste, contagem, golpes };
  }

  const nomes = ids => ids.map(id => sp(id).name);
  const lista = (arr, e = 'e') => arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join(', ') + ` ${e} ` + arr[arr.length - 1];
  // Tipos de golpe que batem 2× num tipo (para sugerir o que falta).
  const quemBate = t => TIPOS_JOGO.filter(a => ef(a, [t]) >= 2);

  function resumo(R) {
    const L = [];
    const semGolpe = equipe.filter(p => !R.golpes(p).length);
    if (semGolpe.length) L.push(['ruim', `<b>${esc(lista(nomes(semGolpe.map(p => p.id))))}</b> está sem nenhum golpe de dano. Escolha os golpes ou toque em "Escolher os golpes pra mim".`]);
    const cobertos = TIPOS_JOGO.filter(t => R.cobre[t].length);
    const buracos = TIPOS_JOGO.filter(t => !R.cobre[t].length);
    L.push([buracos.length ? (buracos.length > 3 ? 'ruim' : 'meio') : 'bom', `A equipe bate forte (dano dobrado) em <b>${cobertos.length} dos ${TIPOS_JOGO.length} tipos</b>.`]);
    for (const t of buracos) L.push(['meio', `Ninguém bate forte em <b>${esc(nomeTipo(t))}</b>. Um golpe de ${esc(lista(quemBate(t).map(nomeTipo), 'ou'))} resolve.`]);
    const perigos = TIPOS_JOGO.map(t => ({ t, f: R.fracos[t], r: R.resiste[t] })).filter(o => o.f.length >= Math.max(2, Math.ceil(equipe.length / 2))).sort((a, b) => b.f.length - a.f.length || a.r.length - b.r.length);
    for (const o of perigos) {
      const duro = R.fracos4[o.t].length ? ` (${esc(lista(nomes(R.fracos4[o.t])))} toma 4×)` : '';
      L.push([o.r.length ? 'meio' : 'ruim', `Cuidado com <b>${esc(nomeTipo(o.t))}</b>: ${o.f.length} dos ${equipe.length} tomam dano dobrado${duro}${o.r.length ? `. Quem segura: ${esc(lista(nomes(o.r)))}` : ', e ninguém resiste'}.`]);
    }
    if (!perigos.length && equipe.length >= 3) L.push(['bom', 'Nenhum tipo pega metade ou mais da equipe com dano dobrado.']);
    const repetidos = TIPOS_JOGO.filter(t => equipe.filter(p => sp(p.id).types.includes(t)).length >= 3);
    for (const t of repetidos) L.push(['meio', `${equipe.filter(p => sp(p.id).types.includes(t)).length} Pokémon são do tipo <b>${esc(nomeTipo(t))}</b>: eles têm as mesmas fraquezas.`]);
    return L.map(([c, t]) => `<li class="eq-${c}"><span class="eq-sinal" aria-hidden="true">${c === 'bom' ? '✓' : c === 'meio' ? '!' : '✕'}</span><span>${t}</span></li>`).join('');
  }

  const etiqueta = (t, n, titulo, extra = '') => `<span class="eq-et" title="${esc(titulo)}">${tyTag(t)}<b>${n}</b>${extra}</span>`;
  function renderResumo() {
    const vazio = !equipe.length;
    $('eq-resultado').hidden = vazio;
    if (vazio) return;
    const R = analisar();
    $('eq-veredito').innerHTML = resumo(R);
    const tiposGolpe = TIPOS_JOGO.filter(t => R.contagem[t]);
    $('eq-tgolpes').innerHTML = tiposGolpe.length ? tiposGolpe.map(t => etiqueta(t, R.contagem[t], `${R.contagem[t]} golpe(s) de ${nomeTipo(t)}`)).join('') : '<p class="note">Nenhum golpe de dano ainda.</p>';
    $('eq-cobre').innerHTML = TIPOS_JOGO.map(t => {
      const n = R.cobre[t].length;
      return `<span class="eq-et${n ? '' : ' eq-falta'}" title="${esc(n ? 'Batem forte: ' + lista(nomes(R.cobre[t])) : 'Ninguém bate forte')}">${tyTag(t)}<b>${n || '—'}</b></span>`;
    }).join('');
    const perigo = TIPOS_JOGO.filter(t => R.fracos[t].length).sort((a, b) => R.fracos[b].length - R.fracos[a].length);
    $('eq-fraco').innerHTML = perigo.length ? perigo.map(t => {
      const n = R.fracos[t].length, n4 = R.fracos4[t].length;
      return `<span class="eq-et${n >= Math.max(2, Math.ceil(equipe.length / 2)) && !R.resiste[t].length ? ' eq-falta' : ''}" title="${esc('Tomam dano dobrado: ' + lista(nomes(R.fracos[t])) + (R.resiste[t].length ? '. Resistem: ' + lista(nomes(R.resiste[t])) : ''))}">${tyTag(t)}<b>${n}</b>${n4 ? `<small>${n4} toma 4×</small>` : ''}</span>`;
    }).join('') : '<p class="note">Nenhum tipo bate dobrado em ninguém.</p>';
    // Tabela detalhada: cada Pokémon contra cada tipo de golpe.
    $('eq-tabela').innerHTML = `<table class="eq-tab"><thead><tr><th scope="col">Golpe do adversário</th>${equipe.map(p => `<th scope="col">${SPR[p.id] ? `<img src="${SPR[p.id]}" alt="" width="40" height="30">` : ''}<span>${esc(sp(p.id).name)}</span></th>`).join('')}</tr></thead><tbody>${TIPOS_JOGO.map(t => `<tr><th scope="row">${tyTag(t)}</th>${equipe.map(p => { const x = ef(t, sp(p.id).types); const c = x >= 4 ? 'x4' : x >= 2 ? 'x2' : x === 0 ? 'x0' : x <= 0.25 ? 'xq' : x <= 0.5 ? 'xm' : ''; return `<td class="${c}">${x === 1 ? '' : x === 0 ? 'imune' : x === 0.5 ? '½' : x === 0.25 ? '¼' : x + '×'}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  }

  function render() { carregar(); renderCartoes(); renderResumo(); }

  // ---------- Eventos ----------
  const lista_nomes = Object.keys(D.especies).map(Number).filter(id => id <= 493).sort((a, b) => sp(a).name.localeCompare(sp(b).name));
  $('eq-nomes').innerHTML = lista_nomes.map(id => `<option value="${esc(sp(id).name)}">`).join('');
  const normal = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  function acharId(txt) {
    const t = String(txt).trim();
    if (/^#?\d+$/.test(t)) return +t.replace('#', '');
    const n = normal(t);
    return lista_nomes.find(id => normal(sp(id).name) === n) ?? lista_nomes.find(id => normal(sp(id).name).startsWith(n));
  }
  function aviso(txt) { $('eq-aviso').textContent = txt; }
  function addDoCampo() {
    const inp = $('eq-busca'); if (!inp.value.trim()) return;
    const id = acharId(inp.value);
    const erro = adicionar(id);
    aviso(erro || `${sp(id).name} entrou na equipe com os golpes já escolhidos. Pode trocar se quiser.`);
    if (!erro) { inp.value = ''; salvar(); renderCartoes(); renderResumo(); }
  }
  $('eq-add').addEventListener('click', addDoCampo);
  $('eq-busca').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addDoCampo(); } });
  $('eq-busca').addEventListener('change', () => { if (sp(acharId($('eq-busca').value))?.name === $('eq-busca').value) addDoCampo(); });

  $('eq-cartoes').addEventListener('change', e => {
    const s = e.target.closest('select[data-i]'); if (!s) return;
    const p = equipe[+s.dataset.i]; if (!p) return;
    p.g[+s.dataset.k] = s.value === '' ? undefined : +s.value;
    p.g = p.g.filter((m, k, a) => m == null || a.indexOf(m) === k);
    salvar(); renderCartoes(); renderResumo();
    $('eq-cartoes').querySelector(`select[data-i="${s.dataset.i}"][data-k="${s.dataset.k}"]`)?.focus();
  });
  $('eq-cartoes').addEventListener('click', e => {
    const a = e.target.closest('[data-auto]'), t = e.target.closest('[data-tirar]');
    if (a) { const p = equipe[+a.dataset.auto]; p.g = melhores4(p.id, comTm()); aviso(`Golpes de ${sp(p.id).name} escolhidos${comTm() ? ' (contando TMs e HMs)' : ' (só os que aprende subindo de nível)'}.`); }
    else if (t) { const p = equipe.splice(+t.dataset.tirar, 1)[0]; aviso(`${sp(p.id).name} saiu da equipe.`); }
    else return;
    salvar(); renderCartoes(); renderResumo();
  });
  $('eq-limpar').addEventListener('click', () => { equipe = []; salvar(); renderCartoes(); renderResumo(); aviso('Equipe apagada.'); });
  $('eq-copiar').addEventListener('click', async () => {
    salvar();
    try { await navigator.clipboard.writeText(location.href); aviso('Link copiado! Quem abrir vê a mesma equipe.'); }
    catch { aviso('Copie o endereço da barra do navegador: ele já tem a equipe dentro.'); }
  });
  $('eq-meus').addEventListener('click', () => {
    const fonte = self.SITE.meus() || [];
    if (!fonte.length) { aviso('Você ainda não tem Pokémon em "Minha conta". Cadastre lá, ou puxe a equipe do jogo com a extensão.'); return; }
    equipe = [];
    for (const m of fonte) { if (equipe.length >= MAX) break; adicionar(m.dex); }
    salvar(); renderCartoes(); renderResumo();
    aviso(`Pronto: ${equipe.map(p => sp(p.id).name).join(', ')}. Os golpes foram escolhidos sozinhos; confira se são os que você usa.`);
  });

  self.EQUIPE = { render };
})();
