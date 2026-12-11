// pokeAFK · Minha conta — roda na aba do pokeafk.io.
// Só LÊ o que já está na tela do jogo (perfil, Análise da Caça, bolas, buffs de mundo e a equipe no PC) a cada 5 s
// e guarda no armazenamento da extensão, neste computador. Não clica, não envia nada para o jogo,
// não lê senha nem token e não manda nada para servidor nenhum.
(() => {
  // "₽82.368" → 82368 · "1,9 mi/h" → 1900000 · "841 mil" → 841000 · "−40.654" → -40654 · "2,95" → 2.95
  const num = t => {
    const m = String(t ?? '').replace(/−/g, '-').match(/(-?)\s*₽?\s*(\d[\d.]*(?:,\d+)?)\s*(mil|mi|bi)?\b/i);
    if (!m) return null;
    const v = Math.round(parseFloat(m[2].replace(/\./g, '').replace(',', '.')) * ({ bi: 1e9, mi: 1e6, mil: 1e3 }[(m[3] || '').toLowerCase()] || 1) * 100) / 100;
    return m[1] ? -v : v;
  };
  const txt = el => (el?.textContent || '').replace(/\s+/g, ' ').trim();
  const nivel = t => { const m = String(t).match(/Nv\.?\s*(\d+)/i); return m ? +m[1] : null; };
  const dexDaImagem = img => { const m = (img?.getAttribute('src') || '').match(/\/(\d+)\.(?:png|webp|gif)(?:\?|$)/); return m ? +m[1] : null; };
  // Sobe a partir de el até achar o bloco que também contém o seletor sel.
  const blocoCom = (el, sel, max = 6) => { let p = el; for (let i = 0; i < max && p; i++, p = p.parentElement) if (p.querySelector(sel)) return p; return null; };

  function lerTela(doc) {
    const q = s => doc.querySelector(s), qa = (s, r = doc) => [...r.querySelectorAll(s)];
    const out = { versao: 1, lidoEm: Date.now() };

    // Perfil do treinador
    const lvTreinador = nivel(txt(q('.hud-trainer-level')));
    if (lvTreinador == null && !q('section.ha-pane')) return null; // tela de login ou carregando
    const [xpAtual, xpProx] = txt(q('.hud-txp-n')).split('/').map(num);
    out.treinador = { nome: txt(q('.hud-trainer-name')), nivel: lvTreinador, canal: txt(q('.hud-canal-t')), dinheiro: num(txt(q('.hud-wallet'))), gemas: num(txt(q('.hud-gems'))), xp: xpAtual, xpProximo: xpProx };

    // Pokémon principal
    const ativo = q('.hud-active');
    if (ativo) {
      const nomeEl = ativo.querySelector('.hud-mon-name');
      const [hp, hpMax] = txt(ativo.querySelector('.hud-hp-numbers')).split('/').map(num);
      const [xp, xpProx2] = txt(ativo.querySelector('.hud-xp-numbers')).split('/').map(num);
      out.principal = { dex: dexDaImagem(ativo.querySelector('img.front')), nome: txt(nomeEl).replace(/Nv\.?\s*\d+/i, '').trim(), nivel: nivel(txt(nomeEl)), hp, hpMax, xp, xpProximo: xpProx2, tier: txt(ativo.querySelector('.hud-mon-tier')) };
    }

    // Pokébolas (botões da captura: data-capture-ball e "Nome, N disponíveis")
    out.bolas = qa('button.capture-ball').map(b => ({ id: b.dataset.captureBall || '', nome: b.getAttribute('title') || txt(b), qtd: num((b.getAttribute('aria-label') || '').split(',').pop()) ?? num(txt(b)) }));

    // Buffs de mundo (ex.: "SHINY +5% 3d23h")
    // O texto tem o nome, o bônus, o tempo que falta e a explicação do jogo (dica escondida).
    out.buffsMundo = qa('.wb-ball').map(e => {
      const t = txt(e).replace(/^[^\p{L}]+/u, '').replace(/arraste para mudar de lugar/i, '').trim();
      const m = t.match(/^([^+]+?)\s*\+([\d,]+)%\s*((?:\d+d)?\s*(?:\d+h)?\s*(?:\d+\s*min)?)\s*(.*)$/i);
      return m ? { nome: m[1].trim(), pct: num(m[2]), resta: m[3].trim(), descricao: m[4].replace(/^[^:]*?:\s*/, '').trim() } : { nome: t };
    });

    // Equipe: só aparece com o PC aberto (PC DO TREINADOR → Equipe). Cada cartão tem espécie (pela imagem), nível,
    // shiny, os 6 IVs (PS, Atq, Def, AtE, DfE, Vel), natureza e o Boost do Laboratório (+N).
    const zona = q('[data-pc-zone="party"]');
    if (zona) out.equipe = {
      lidaEm: out.lidoEm,
      pokemon: qa('.t5-mon', zona).map(b => {
        const m = ((b.querySelector('img.pcx-spr') || b.querySelector('img'))?.getAttribute('src') || '').match(/\/(\d+)[^/]*\.(?:png|webp|gif)(?:\?|$)/);
        const ivs = qa('.pcx-ivc b', b).map(e => num(txt(e)));
        return {
          dex: m ? +m[1] : null, nome: txt(b.querySelector('.pcx-top strong')), nivel: nivel(txt(b.querySelector('.pcx-lv'))),
          shiny: b.classList.contains('shiny'), ivs: ivs.length === 6 && ivs.every(v => v != null) ? ivs : null,
          natureza: txt(b.querySelector('.pcx-nat')) || null, lab: num(txt(b.querySelector('.lab-refinement'))) || 0,
        };
      }).filter(p => p.dex && p.nivel),
    };

    // Análise da Caça: fica na página mesmo com o painel fechado
    const pane = q('section.ha-pane');
    if (pane) {
      const c = out.caca = { onde: txt(pane.querySelector('.ha-where')), sessao: txt(pane.querySelector('.ha-time strong')), caçando: /Caçando/i.test(txt(pane.querySelector('.ha-head')?.parentElement) || txt(pane).slice(0, 200)) };
      c.saldo = num(txt(pane.querySelector('.ha-profit-t strong')));
      c.saldoHora = num(txt(pane.querySelector('.ha-profit-rate b')));
      for (const m of qa('.ha-metric', pane)) c[txt(m.querySelector('.ha-label'))] = num(txt(m.querySelector('strong')));
      // XP do treinador e do Pokémon
      c.xp = qa('.ha-xp-who', pane).map(w => {
        const b = blocoCom(w, '.ha-xp-eta') || w.parentElement;
        return { quem: txt(w.querySelector('.ha-label')), alvo: txt(w.querySelector('b')) || txt(w).replace(txt(w.querySelector('.ha-label')), '').trim(), ganho: num(txt(b.querySelector('.ha-xp-nums, .ha-xp-amt, .ha-xp-who ~ * b, strong'))), porHora: num(txt(b.querySelector('.ha-xp-rate b'))), porHoraSessao: num(txt(b.querySelector('.ha-rate-session'))), pct: num(txt(b.querySelector('.ha-xp-pct'))), faltam: num(txt(b.querySelector('.ha-xp-left'))), estimativa: txt(b.querySelector('.ha-xp-eta')).replace(/^Estimativa:\s*/i, '') };
      });
      // Boosts da sessão: total e cada fonte (XP que veio dela nesta sessão)
      const tot = qa('.ha-boost-total b', pane).map(e => num(txt(e)));
      c.boostTotal = { treinador: tot[0] ?? null, pokemon: tot[1] ?? null };
      c.boosts = qa('.ha-boost-name', pane).map(n => {
        const b = blocoCom(n, '.ha-boost-gain') || n.parentElement;
        const leads = qa('.ha-boost-lead', b).map(txt), sub = qa('.ha-boost-sub', b).map(txt);
        const tr = leads.find(t => /treinador/i.test(t)), pk = leads.find(t => /Pokémon/i.test(t));
        return { nome: txt(n), estado: txt(b.querySelector('.ha-boost-state')), treinador: tr ? num(tr) : null, pokemon: pk ? num(pk) : null, nota: [...leads.filter(t => t !== tr && t !== pk), ...sub].join(' · ') };
      });
      c.dicas = qa('.ha-boost-total ~ * b, .ha-block b', pane).map(txt).filter(t => /^Sem o /.test(t));
      // Atividade (Abates, Capturas, Shiny)
      c.atividade = Object.fromEntries(qa('.ha-tile', pane).map(t => [txt(t.querySelector('.ha-label')), { total: num(txt(t.querySelector('strong'))), porHora: num(txt(t.querySelector('small'))), nota: txt(t.querySelector('small')) }]));
      // Tabelas: drops, capturas e recursos gastos
      c.tabelas = qa('.ha-section-head', pane).map(h => {
        const bloco = blocoCom(h, '.ha-item, .ha-empty, p') || h.parentElement;
        return { titulo: txt(h.querySelector('h3') || h).replace(/Total:.*$/, '').trim(), total: num(txt(h.querySelector('.ha-total'))), itens: qa('.ha-item', bloco).map(i => { const n = i.querySelector('.ha-item-name'), so = n && [...n.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()); return { nome: (so ? so.textContent : txt(n)).trim(), nota: txt(n?.querySelector('small, span')), qtd: num(txt(i.querySelector('.ha-item-qty'))), valor: num(txt(i.querySelector('.ha-item-value'))) }; }).filter(i => i.nome) };
      });
    }
    return out;
  }

  // Exposto para teste; a extensão usa direto.
  if (typeof window !== 'undefined') window.__pokeafkLerTela = lerTela;
  if (typeof chrome === 'undefined' || !chrome.storage) return;
  let ultimo = '', equipe = null;
  // Com o PC fechado a equipe some da tela: guarda a última lida e manda junto.
  chrome.storage.local.get('pokeafkConta').then(r => { equipe = equipe || r?.pokeafkConta?.equipe || null; }).catch(() => {});
  const passo = () => {
    let dados = null;
    try { dados = lerTela(document); } catch (e) { dados = null; }
    if (!dados) return;
    if (dados.equipe?.pokemon?.length) equipe = dados.equipe; else if (equipe) dados.equipe = equipe; else delete dados.equipe;
    const sem = JSON.stringify({ ...dados, lidoEm: 0 });
    if (sem === ultimo && Date.now() - (passo.gravadoEm || 0) < 30000) return; // nada mudou: grava no máximo a cada 30 s
    ultimo = sem; passo.gravadoEm = Date.now();
    chrome.storage.local.set({ pokeafkConta: dados }).catch(() => {});
  };
  setInterval(passo, 5000);
  setTimeout(passo, 2000);
})();
