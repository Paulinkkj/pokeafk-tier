// Menu do site, igual nas duas páginas (tier list e Patch Notes): abas com ícone no topo do computador e,
// no celular, uma barra fixa embaixo com as 4 seções mais usadas + "Mais". Precisa de <nav id="menu"> antes deste script.
(function () {
  'use strict';
  // Ícones próprios, traço simples no tamanho 24.
  const ICONES = {
    inicio: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><rect x="6.5" y="7.5" width="11" height="9"/><path d="M6.5 15l3.5-3.5 2.5 2.5 1.8-1.8 3.2 3.2"/>',
    tier: '<path d="M3 20h18M5 20v-6h4.5v6M9.5 20V8h5v12M14.5 20v-4H19v4"/><path d="M12 3.2l.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1 1.5-.2z"/>',
    ginasios: '<path d="M8 3l4 7 4-7"/><circle cx="12" cy="15.5" r="5.5"/><path d="M12 12.6l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z"/>',
    dex: '<path d="M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 0 2 2h12v-4"/><path d="M9 7.5h6M9 11h4"/>',
    tm: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5"/>',
    xpfarm: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    captura: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
    conta: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><circle cx="12" cy="10" r="3"/><path d="M7.5 18c.9-2.5 2.6-3.7 4.5-3.7s3.6 1.2 4.5 3.7"/>',
    patch: '<path d="M8 3h9.5A1.5 1.5 0 0 1 19 4.5V18a3 3 0 0 1-3 3H7"/><path d="M8 3a2.5 2.5 0 0 0-2.5 2.5V7h5V5.5A2.5 2.5 0 0 0 8 3z"/><path d="M7 21a2.5 2.5 0 0 1-2.5-2.5V17h9.5v1.5A2.5 2.5 0 0 0 16 21"/><path d="M11 8h5M11 11.5h5M11 15h3"/>',
    equipe: '<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><circle cx="12" cy="16.5" r="3"/><path d="M9.6 9.6l1.3 4.4M14.4 9.6l-1.3 4.4M10 8h4"/>',
    naturezas: '<path d="M20 4C10 4 5 9 5 15c0 2 .8 3.6 2 4.6C8.6 20.6 10 21 11.5 21 17 21 20 14 20 4z"/><path d="M4 21c2-5 6-9 11-12"/>',
    mais: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
  };
  const ITENS = [
    { k: 'inicio', rot: 'Início', h: '#inicio' },
    { k: 'tier', rot: 'Tier list', h: '#tier' },
    { k: 'ginasios', rot: 'Ginásios e Liga', h: '#ginasios' },
    { k: 'dex', rot: 'Pokédex', h: '#dex' },
    { k: 'tm', rot: 'TMs', h: '#tm' },
    { k: 'equipe', rot: 'Monte sua equipe', h: '#equipe' },
    { k: 'naturezas', rot: 'Natures', h: '#naturezas' },
    { k: 'xpfarm', rot: 'Caças', h: '#cacas' },
    { k: 'captura', rot: 'Captura', h: '#captura' },
    { k: 'conta', rot: 'Minha conta', h: '#conta' },
    { k: 'patch', rot: 'Patch Notes', h: 'patches.html', pagina: true },
  ];
  const PRINCIPAIS = ['inicio', 'tier', 'xpfarm', 'captura'];
  const naPatches = /\/patches(\.html)?$/.test(location.pathname);
  const url = it => it.pagina ? it.h : (naPatches ? 'index.html' + it.h : it.h);
  const svg = k => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[k]}</svg>`;
  const item = it => `<a href="${url(it)}" id="n-${it.k}" data-k="${it.k}">${svg(it.k)}<span>${it.rot}</span></a>`;

  const topo = document.getElementById('menu');
  if (topo) topo.innerHTML = ITENS.map(item).join('');

  // Celular: barra embaixo + folha "Mais" com o resto.
  const barra = document.createElement('nav');
  barra.className = 'barra';
  barra.setAttribute('aria-label', 'Seções');
  barra.innerHTML = PRINCIPAIS.map(k => { const it = ITENS.find(i => i.k === k); return `<a href="${url(it)}" data-k="${k}">${svg(k)}<span>${it.k === 'tier' ? 'Tier' : it.rot}</span></a>`; }).join('')
    + `<button type="button" class="mais-b" aria-expanded="false" aria-controls="mais-folha">${svg('mais')}<span>Mais</span></button>`;
  const folha = document.createElement('div');
  folha.id = 'mais-folha'; folha.className = 'mais-folha'; folha.hidden = true;
  folha.innerHTML = ITENS.filter(i => !PRINCIPAIS.includes(i.k)).map(it => `<a href="${url(it)}" data-k="${it.k}">${svg(it.k)}<span>${it.rot}</span></a>`).join('');
  document.body.append(folha, barra);
  const botao = barra.querySelector('.mais-b');
  const fechar = () => { folha.hidden = true; botao.setAttribute('aria-expanded', 'false'); };
  botao.addEventListener('click', () => { folha.hidden = !folha.hidden; botao.setAttribute('aria-expanded', String(!folha.hidden)); });
  folha.addEventListener('click', e => { if (e.target.closest('a')) fechar(); });
  document.addEventListener('click', e => { if (!folha.hidden && !folha.contains(e.target) && !botao.contains(e.target)) fechar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !folha.hidden) { fechar(); botao.focus(); } });

  // Marca a seção atual nos três lugares (topo, barra e folha).
  function marcar(k) {
    for (const a of document.querySelectorAll('#menu [data-k], .barra [data-k], .mais-folha [data-k]')) {
      if (a.dataset.k === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    botao.classList.toggle('atual', !PRINCIPAIS.includes(k));
  }
  self.MENU = { marcar };
  if (naPatches) marcar('patch');
})();
