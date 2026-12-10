// pokeAFK · Minha conta — roda só nas páginas do site da tier list.
// Entrega para a página o último retrato lido da tela do jogo (guardado pela extensão neste computador).
// Nada sai do navegador: é uma mensagem de dentro da própria aba.
(() => {
  const enviar = conta => window.postMessage({ origem: 'pokeafk-extensao', versao: 1, conta: conta || null }, location.origin);
  const pegar = () => chrome.storage.local.get('pokeafkConta').then(r => enviar(r.pokeafkConta)).catch(() => enviar(null));
  chrome.storage.onChanged.addListener((mud, area) => { if (area === 'local' && mud.pokeafkConta) enviar(mud.pokeafkConta.newValue); });
  window.addEventListener('message', e => { if (e.source === window && e.data && e.data.origem === 'pokeafk-site' && e.data.pedido === 'conta') pegar(); });
  pegar();
})();
