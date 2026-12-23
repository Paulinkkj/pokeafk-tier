// Aba "Natures": escolhe um Pokémon e mostra as 3 melhores naturezas, cada uma com os 4 melhores golpes para ela.
// Este arquivo roda em dois lugares: na página (desenha a aba) e num Worker (faz a conta sem travar a tela).
// - Farmar: simula caças do nível dele (xpcalc.js) e compara o XP por hora de cada natureza com os 4 golpes que mais rendem nela.
// - Lutar: 1x1 contra todos os Pokémon dos ginásios e das Ligas (calc.js), todos no mesmo nível dele.
// IV 15 em tudo, como no resto do site. Naturezas que dão o mesmo resultado no farm são desempatadas pela luta.
(function () {
  'use strict';
  const NA_TELA = typeof document !== 'undefined';

  // ---------- Conta (Worker) ----------
  function motor(D, Calc, X) {
    const AT = D.regras.atributos, NAT = AT.naturezas, ORD = AT.ordemNatureza, IV = [15, 15, 15, 15, 15, 15];
    const I = Calc._interno;
    Calc.efetividade(D, 'normal', ['normal']);
    // As 5 neutras são iguais: entram uma vez só.
    const NEUTRA = 0, lista = NAT.map((_, i) => i).filter(i => i === NEUTRA || Math.floor(i / 5) !== i % 5);
    const sobeSi = m => (m.fx || []).some(e => e.kind === 'stage' && e.on === 'self' && Object.entries(e.stages).every(([k, n]) => n > 0 && ['atk', 'spa', 'spe'].includes(k)));

    function golpes(id, lv, tm) {
      I.usarModo('tm');
      const danos = new Set(I.golpesDisponiveis(id)), nivel = new Set(D.especies[id].learnset.filter(([l]) => l <= lv).map(x => x[1]));
      const deTm = new Set(tm ? Object.values(D.tms || {}).filter(t => t.fonte !== 'sem' && t.dex.includes(+id)).map(t => t.move) : []);
      const pode = [...new Set([...nivel, ...deTm])].filter(g => D.golpes[g]);
      return { dano: pode.filter(g => danos.has(g)), buff: pode.filter(g => D.golpes[g].category === 'status' && sobeSi(D.golpes[g])) };
    }
    function* combos(p, n = 4, de = 0) {
      if (n === 0) { yield []; return; }
      for (let i = de; i <= p.length - n; i++) for (const r of combos(p, n - 1, i + 1)) yield [p[i], ...r];
    }

    // ---- Luta ----
    function rivais(lv) {
      const vistos = new Map();
      for (const t of Object.values(D.liga)) for (const p of t.party) {
        const id = p.dex ?? p.id, g = (p.moves || []).filter(m => D.golpes[m] && D.golpes[m].category !== 'status' && D.golpes[m].power > 0);
        const k = id + ':' + g.join('.');
        if (g.length && D.especies[id] && !vistos.has(k)) vistos.set(k, I.lutador(id, lv, g));
      }
      return [...vistos.values()];
    }
    function eu(id, lv, nat) {
      const e = I.lutador(id, lv, []);
      e.st = X.atributos(D.especies[id].base, lv, IV, nat);
      e.gcd = X.intervalo(e.st.spe, lv);
      return e;
    }
    function lutar(id, lv, pool, prog) {
      const R = rivais(lv);
      // Cada luta vale de 0 a 1: perto de 1 quando ganha com folga, perto de 0 quando perde com folga.
      const vale = c => 1 / (1 + Math.exp(-40 * (c - 0.5)));
      const mede = (e, g) => { e.golpes = g; let s = 0, ganha = 0; for (const o of R) { const c = I.confronto(e, o); s += vale(c); if (c > 0.5) ganha++; } return { ganha, nota: (ganha + s / R.length) / (R.length + 1) }; };
      const conj = new Map(), guarda = g => conj.set([...g].sort((a, b) => a - b).join('.'), g);
      // Testa todas as combinações de 4 com uma natureza de cada tipo; as melhores de cada uma vão para a comparação final.
      const perfis = [['atk', 'spa'], ['spa', 'atk'], ['spe', 'def'], null].map(x => x ? ORD.indexOf(x[0]) * 5 + ORD.indexOf(x[1]) : NEUTRA);
      if (pool.length <= 4) guarda(pool.slice());
      else {
        let base = pool;
        if (pool.length > 14) {
          // Muitos golpes (com TM): ficam os 14 que mais ajudam, sozinhos ou completando o conjunto da escolha rápida.
          const pontos = new Map(pool.map(m => [m, 0]));
          for (const nat of perfis) {
            const e = eu(id, lv, nat), q = I.escolher4(e, pool, R);
            for (const m of pool) { const g = q.includes(m) ? q : [...q.slice(0, 3), m]; pontos.set(m, Math.max(pontos.get(m), mede(e, g).nota + 0.2 * mede(e, [m]).nota + (q.includes(m) ? 1 : 0))); }
          }
          base = [...pontos].sort((a, b) => b[1] - a[1]).slice(0, 14).map(x => x[0]);
        }
        const C = [...combos(base)];
        perfis.forEach((nat, k) => {
          const e = eu(id, lv, nat);
          C.map((g, i) => { if (i % 50 === 0) prog(0.75 * (k + i / C.length) / perfis.length); return [g, mede(e, g).nota]; }).sort((a, b) => b[1] - a[1]).slice(0, 20).forEach(([g]) => guarda(g));
        });
      }
      return lista.map((nat, k) => {
        prog(0.75 + 0.25 * k / lista.length);
        const e = eu(id, lv, nat);
        let m = null;
        for (const g of conj.values()) { const x = mede(e, g); if (!m || x.nota > m.nota) m = { nat, golpes: g, nota: x.nota, ganha: x.ganha, de: R.length }; }
        return m;
      });
    }

    // ---- Farm ----
    function cacasPara(id, lv, dano) {
      const ok = D.cacas.filter(c => ['kanto', 'johto', 'hoenn', 'boreal'].includes(c.region) && c.main && !c.mode && !c.hand && (c.levels[0] + c.levels[1]) / 2 <= lv * 1.35 + 8 && (c.levels[0] + c.levels[1]) / 2 >= Math.min(lv * 0.45, 300));
      const forte = [...dano].sort((a, b) => forca(id, b) - forca(id, a)).slice(0, 4);
// Onde ele já derrota tudo o que aparece, a natureza não muda nada: valem as caças que rendem mais e ainda sobra inimigo.
      const l = ok.map(c => [c, X.simular(c, id, lv, forte, 0, 1, { ivs: IV, natureza: NEUTRA })]).filter(x => x[1].xpBaseH > 0).sort((a, b) => b[1].xpBaseH - a[1].xpBaseH);
      const sobra = l.filter(x => x[1].abatesH < 2300 && x[1].abatesH > 300);
      return (sobra.length >= 3 ? sobra : l).slice(0, 6).map(x => x[0]);
    }
    function forca(id, m) {
      const g = D.golpes[m], b = D.especies[id].base;
      return g.power * (D.especies[id].types.includes(g.type) ? 1.5 : 1) * (g.category === 'special' ? b.spa : b.atk) * (X.ehArea(g) ? 2 : 1) / Math.max(1.6, g.cd || 1.6);
    }
    function farmar(id, lv, dano, buff, prog) {
      const cs = cacasPara(id, lv, dano);
      if (!cs.length) return null;
      const roda = (g, nat, sementes, onde = cs) => { let s = 0; for (const c of onde) for (const k of sementes) s += X.simular(c, id, lv, g, 0, k, { ivs: IV, natureza: nat }).xpBaseH; return s / onde.length / sementes.length; };
      // No farm só contam Ataque, At. Esp. e Velocidade: naturezas iguais nesses três dão a mesma conta.
      const chave = nat => { const a = ORD[Math.floor(nat / 5)], b = ORD[nat % 5]; if (a === b) return '='; const f = k => ['atk', 'spa', 'spe'].includes(k) ? k : 'x'; return f(a) === f(b) ? '=' : f(a) + '>' + f(b); };
      const grupos = new Map(); for (const n of lista) { const k = chave(n); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(n); }
      const poucas = cs.filter((_, i) => i % 3 === 0), res = new Map(), G = [...grupos.values()];
      // Conjuntos candidatos de todas as naturezas, para comparar cada uma com o melhor de todas.
      const finalistas = new Map();
      // Três perfis bastam para achar os conjuntos: natureza física, especial e neutra.
      const perfis = ['atk>spa', 'spa>atk', '='].map(k => grupos.get(k)[0]);
      perfis.forEach((nat, k) => {
        prog(0.5 * k / perfis.length);
        const todos = [...dano, ...buff];
        if (todos.length <= 4) { finalistas.set(todos.join('.'), todos); return; }
        const top = dano.map(m => [m, roda([m], nat, [1], poucas)]).sort((a, b) => b[1] - a[1]).slice(0, 9).map(x => x[0]);
        const pool = [...top, ...buff.slice(0, 2)];
        [...combos(pool, Math.min(4, pool.length))].filter(g => g.some(m => dano.includes(m))).map(g => [g, roda(g, nat, [1], poucas)]).sort((a, b) => b[1] - a[1]).slice(0, 12)
          // Segunda peneira, em todas as caças.
          .map(([g]) => [g, roda(g, nat, [2])]).sort((a, b) => b[1] - a[1]).slice(0, 3).forEach(([g]) => finalistas.set([...g].sort((a, b) => a - b).join('.'), g));
      });
      G.forEach((ns, k) => {
        prog(0.5 + 0.5 * k / G.length);
        let melhor = -1, gm = null;
        for (const g of finalistas.values()) { const v = roda(g, ns[0], [1, 2]); if (v > melhor) { melhor = v; gm = g; } }
        for (const n of ns) res.set(n, { nat: n, golpes: gm, nota: melhor });
      });
      return { linhas: lista.map(n => res.get(n)), cacas: cs.map(c => c.name) };
    }

    return function calcular({ id, lv, uso, tm }, prog = () => {}) {
      const { dano, buff } = golpes(id, lv, tm);
      if (!dano.length) return { erro: 'semgolpe' };
      const luta = lutar(id, lv, dano, p => prog(uso === 'farm' ? p * 0.25 : p));
      let linhas = luta, cacas = [];
      if (uso === 'farm') {
        const f = farmar(id, lv, dano, buff, p => prog(0.25 + p * 0.75));
        if (!f) return { erro: 'semcaca' };
        linhas = f.linhas; cacas = f.cacas;
      }
      const neutra = linhas.find(l => l.nat === NEUTRA).nota, lutaDe = new Map(luta.map(l => [l.nat, l.nota]));
      const total = l => l.nota / neutra + (uso === 'farm' ? 0.3 * lutaDe.get(l.nat) / lutaDe.get(NEUTRA) : 0);
      const ordem = linhas.map(l => ({ ...l, ganho: l.nota / neutra - 1, total: total(l) })).sort((a, b) => b.total - a.total);
      return { ordem, cacas };
    };
  }

  if (!NA_TELA) {
    if (typeof importScripts === 'function') {
      importScripts('dados.js' + location.search, 'patches.js' + location.search, 'aplicar-patches.js' + location.search, 'calc.js' + location.search, 'xpcalc.js' + location.search);
      const calcular = motor(self.DADOS, Calc, self.XPCalc);
      onmessage = e => {
        let ultimo = -1;
        try {
          const res = calcular(e.data, p => { const pc = Math.floor(p * 100); if (pc !== ultimo) { ultimo = pc; postMessage({ chave: e.data.chave, progresso: p }); } });
          postMessage({ chave: e.data.chave, res });
        } catch (err) { postMessage({ chave: e.data.chave, res: { erro: 'falha', texto: String(err && err.message || err) } }); }
      };
    } else self.motorNaturezas = motor; // testes
    return;
  }
  // ---------- Tela ----------
  const { D, $, esc, sp, dex, TIPOS, tyTag, SPR, ler, guardar } = self.SITE;
  const NAT = D.regras.atributos.naturezas, ORD = D.regras.atributos.ordemNatureza;
  const ATR = { atk: 'Ataque', def: 'Defesa', spe: 'Velocidade', spa: 'Ataque Especial', spd: 'Defesa Especial' };
  const FONTE = { loja: 'HM da Loja de Celadon', box: 'TM Box (sorteio)', sinnoh: 'Sinnoh TM Box (sorteio)', mini: 'Mini TM Box (sorteio)', dojo: 'Dojo de Saffron', tm: 'TM' };
  const versao = (document.currentScript?.src.match(/\?.*$/) || [''])[0];
  const nomes = Object.keys(D.especies).map(Number).filter(id => id <= 493).sort((a, b) => sp(a).name.localeCompare(sp(b).name));
  const normal = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const NIVEIS = [50, 100, 150, 200, 300];
  let est = { id: 0, lv: 100, uso: 'farm', tm: false }, worker = null, pedido = '', falhas = 0;
  const feitos = new Map();

  function acharId(txt) {
    const t = String(txt).trim();
    if (!t) return 0;
    if (/^#?\d+$/.test(t)) return sp(+t.replace('#', '')) ? +t.replace('#', '') : 0;
    const n = normal(t);
    return nomes.find(id => normal(sp(id).name) === n) ?? (n.length >= 3 ? nomes.find(id => normal(sp(id).name).startsWith(n)) : 0) ?? 0;
  }
  const chave = () => [est.id, est.lv, est.uso, est.tm ? 1 : 0].join('|');
  function salvar() {
    guardar('pkafk-nat', chave());
    const h = '#naturezas' + (est.id ? `?p=${est.id}&n=${est.lv}&u=${est.uso}${est.tm ? '&tm=1' : ''}` : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function carregar() {
    const q = new URLSearchParams(location.hash.split('?')[1] || ''), g = String(ler('pkafk-nat') || '').split('|');
    const id = +(q.get('p') || g[0]), lv = +(q.get('n') || g[1]);
    est.id = sp(id) ? id : 0;
    est.lv = lv >= 1 && lv <= 1000 ? Math.floor(lv) : 100;
    est.uso = (q.get('u') || g[2]) === 'luta' ? 'luta' : 'farm';
    est.tm = q.has('p') ? q.get('tm') === '1' : g[3] === '1';
  }

  function calcular() {
    const k = chave();
    if (!est.id || feitos.has(k) || pedido === k) return;
    // Pedido novo: o Worker que ainda faz a conta anterior é descartado.
    if (worker && pedido) { worker.terminate(); worker = null; }
    if (!worker) {
      const w = worker = new Worker('naturezas.js' + versao);
      w.onmessage = e => {
        if (w !== worker) return;
        if (e.data.res) { feitos.set(e.data.chave, e.data.res); falhas = 0; if (pedido === e.data.chave) pedido = ''; desenhar(); }
        else if (e.data.chave === chave()) { const b = $('nt-barra'); if (b) b.style.width = Math.round(e.data.progresso * 100) + '%'; }
      };
      // Falha ao carregar (rede): tenta de novo uma vez antes de avisar.
      w.onerror = () => {
        if (w !== worker) return;
        const k = pedido; w.terminate(); worker = null; pedido = '';
        if (++falhas > 1) feitos.set(k, { erro: 'falha' });
        desenhar();
        if (falhas > 1) { feitos.delete(k); falhas = 0; }
      };
    }
    pedido = k;
    worker.postMessage({ ...est, chave: k });
  }

  const efeito = n => {
    const a = ORD[Math.floor(n / 5)], b = ORD[n % 5];
    return a === b ? '<span>Não muda nenhum atributo</span>' : `<span class="nt-sobe">+10% ${ATR[a]}</span><span class="nt-desce">−10% ${ATR[b]}</span>`;
  };
  const nomeNat = n => Math.floor(n / 5) === n % 5 ? 'Neutra' : NAT[n];
  const pct = x => { const v = Math.round(x * 100); return v > 0 ? `+${v}%` : v < 0 ? `−${-v}%` : 'igual'; };
  function golpe(m) {
    const g = D.golpes[m], l = sp(est.id).learnset.filter(x => x[1] === m && x[0] <= est.lv).map(x => x[0]);
    const tm = l.length ? null : Object.values(D.tms || {}).find(t => t.move === m && t.fonte !== 'sem' && t.dex.includes(est.id));
    const onde = l.length ? (Math.min(...l) > 1 ? `aprende no nível ${Math.min(...l)}` : 'já vem com ele') : tm ? FONTE[tm.fonte] || 'TM' : '';
    return `<li>${tyTag(g.type)}<b>${esc(g.name)}</b><small>${g.category === 'status' ? 'melhora os atributos dele' : 'poder ' + g.power} · ${esc(onde)}</small></li>`;
  }
  function cartao(l, i, r) {
    const extra = est.uso === 'luta' ? `Vence <b>${l.ganha} de ${l.de}</b> lutas` : `XP por hora: <b>${pct(l.ganho)}</b>${Math.round(l.ganho * 100) ? ' que uma neutra' : ' a uma neutra'}`;
    return `<li class="nt-card${i ? '' : ' nt-top'}"><span class="nt-pos">${i + 1}º</span>
      <h3>${esc(nomeNat(l.nat))}</h3><p class="nt-ef">${efeito(l.nat)}</p><p class="nt-num">${extra}</p>
      <p class="eq-rot">Os ${l.golpes.length > 1 ? l.golpes.length + ' golpes' : 'golpe'} para ela</p><ol class="nt-golpes">${l.golpes.map(golpe).join('')}</ol></li>`;
  }
  function veredito(r) {
    const a = r.ordem[0], c = r.ordem[2], z = r.ordem[r.ordem.length - 1];
    const dif = Math.round((1 - z.nota / a.nota) * 100), perto = a.nota / c.nota - 1 < 0.015;
    const pior = est.uso === 'luta' ? `a pior (${esc(nomeNat(z.nat))}) vence ${z.ganha}` : `a pior (${esc(nomeNat(z.nat))}) rende ${dif}% menos`.replace(/rende 0% menos/, 'rende quase igual');
    return `<p class="nt-ver">${perto ? '<b>As três são quase iguais:</b> fique com a que vier.' : `<b>Prefira ${esc(nomeNat(a.nat))}.</b>`} Para comparar, ${pior}.${dif <= 5 ? ' A diferença é pequena: não vale gastar menta cara.' : ''}</p>`;
  }
  function desenhar() {
    const el = $('nt-res');
    $('nt-lv').value = est.lv; $('nt-tm').checked = est.tm;
    for (const b of document.querySelectorAll('#nt-uso button')) b.setAttribute('aria-pressed', String(b.dataset.v === est.uso));
    for (const b of document.querySelectorAll('#nt-niveis button')) b.setAttribute('aria-pressed', String(+b.dataset.v === est.lv));
    if (!est.id) { el.innerHTML = '<p class="note">Escolha um Pokémon para ver as melhores natures.</p>'; return; }
    const s = sp(est.id), r = feitos.get(chave());
    const cab = `<div class="eq-topo">${SPR[est.id] ? `<img class="eq-spr" src="${SPR[est.id]}" alt="" width="80" height="60">` : ''}<div><h2 style="margin:0">${esc(s.name)}</h2><small>${dex(est.id)} · nível ${est.lv} · ${est.uso === 'luta' ? 'para lutar' : 'para farmar'}</small><div>${s.types.map(tyTag).join('')}</div></div></div>`;
    if (!r) { el.innerHTML = cab + '<p class="note" role="status">Testando as naturezas e os golpes… leva alguns segundos.</p><div class="nt-trilho"><i id="nt-barra"></i></div>'; calcular(); return; }
    if (r.erro) {
      const txt = r.erro === 'semgolpe' ? `${esc(s.name)} não tem golpe de dano que dê para calcular no nível ${est.lv}.${est.lv < 100 ? ' Tente um nível mais alto.' : ''}${est.tm ? '' : ' Se ele aprende por TM, marque "Contar golpes de TM e HM".'}` : r.erro === 'semcaca' ? 'Não achei uma caça que ele consiga fazer nesse nível. Veja em "Lutar".' : 'A conta falhou. Recarregue a página e tente de novo.';
      el.innerHTML = cab + `<p class="nt-ver">${txt}</p>`; return;
    }
    el.innerHTML = cab + veredito(r) + `<ol class="nt-cards">${r.ordem.slice(0, 3).map((l, i) => cartao(l, i, r)).join('')}</ol>
      <p class="note">${est.uso === 'luta' ? `Simulação de 1 contra 1 contra os ${r.ordem[0].de} Pokémon dos ginásios e das Ligas, todos no nível ${est.lv}.` : `Simulação de caça em ${esc(r.cacas.join(', '))}: as que mais rendem nesse nível sem ele derrotar tudo o que aparece. Onde ele já derrota tudo, a nature não muda nada.`} IV 15 em tudo${est.uso === 'farm' ? '; empate no farm se decide pela luta' : ''}. Pokémon capturado já vem com a nature: trocar é com as mentas, na estufa de Goldenrod, e a nova é sorteada.</p>
      <details class="carga"><summary>Ver as outras natures</summary><div class="scroll"><table class="eq-tab"><thead><tr><th>Nature</th><th>Muda</th><th>${est.uso === 'luta' ? 'Vence' : 'XP/h'}</th></tr></thead><tbody>${r.ordem.slice(3).map(l => `<tr><th scope="row">${esc(nomeNat(l.nat))}</th><td class="nt-ef">${efeito(l.nat)}</td><td>${est.uso === 'luta' ? l.ganha + ' de ' + l.de : pct(l.ganho)}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  const mudar = () => { salvar(); desenhar(); };
  function escolher() {
    const inp = $('nt-busca'), id = acharId(inp.value);
    $('nt-aviso').textContent = id || !inp.value.trim() ? '' : 'Não achei esse Pokémon. Digite o nome como aparece no jogo, ou o número.';
    if (!id) return;
    inp.value = sp(id).name;
    if (id !== est.id) { est.id = id; mudar(); }
  }
  $('nt-nomes').innerHTML = nomes.map(id => `<option value="${esc(sp(id).name)}">`).join('');
  $('nt-niveis').innerHTML = NIVEIS.map(n => `<button type="button" data-v="${n}">${n}</button>`).join('');
  $('nt-busca').addEventListener('change', escolher);
  $('nt-busca').addEventListener('input', e => { const id = acharId(e.target.value); if (id && normal(sp(id).name) === normal(e.target.value) && !nomes.some(n => n !== id && normal(sp(n).name).startsWith(normal(e.target.value)))) escolher(); });
  $('nt-busca').addEventListener('focus', e => e.target.select());
  $('nt-uso').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { est.uso = b.dataset.v; mudar(); } });
  $('nt-niveis').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { est.lv = +b.dataset.v; mudar(); } });
  $('nt-lv').addEventListener('change', e => { est.lv = Math.max(1, Math.min(1000, Math.floor(+e.target.value) || 100)); mudar(); });
  $('nt-tm').addEventListener('change', e => { est.tm = e.target.checked; mudar(); });
  self.NATUREZAS = { render() { carregar(); $('nt-busca').value = est.id ? sp(est.id).name : ''; salvar(); desenhar(); } };
})();
