// Lê os anúncios copiados do Discord (historico/anuncios/*.txt) e separa cada mensagem de patch notes.
// Saída: lista em ordem de publicação, com a data do título, a data/hora de publicação (quando o Discord mostra),
// o texto em português e os tópicos de cada seção (N = Novidades, A = Ajustes, C = Correções).
// Uso: node ferramentas/ler-anuncios.js [--listar]
const fs = require('fs'), path = require('path');
const pasta = path.join(__dirname, '..', 'historico', 'anuncios');

const CAB = /^🛠️ Notas da atualização — (\d\d)\/(\d\d)\/(\d{4})/;
const HORA = /^ — (\d\d)\/(\d\d)\/(\d{4}), (\d\d:\d\d)$/;
const SECAO = { '✨ Novidades': 'N', '🔧 Ajustes': 'A', '✅ Correções': 'C' };

function lerMensagens() {
  const msgs = [];
  for (const arq of fs.readdirSync(pasta).filter(f => f.endsWith('.txt')).sort()) {
    const linhas = fs.readFileSync(path.join(pasta, arq), 'utf8').split(/\r?\n/);
    let ultimaHora = null, atual = null, secao = null;
    const fechar = () => { if (atual) msgs.push(atual); atual = null; secao = null; };
    for (const bruta of linhas) {
      const l = bruta.trimEnd();
      let m;
      if ((m = l.match(HORA))) { fechar(); ultimaHora = { data: `${m[3]}-${m[2]}-${m[1]}`, hora: m[4] }; continue; }
      if ((m = l.match(CAB))) {
        fechar();
        atual = { arquivo: arq, dataTitulo: `${m[3]}-${m[2]}-${m[1]}`, publicado: ultimaHora, texto: [l], N: [], A: [], C: [], cortado: false };
        ultimaHora = null; // a hora do Discord vale só para a primeira mensagem do bloco
        continue;
      }
      if (!atual) continue;
      if (l === '-------------------') { fechar(); continue; } // daqui para baixo é a versão em inglês
      if (l.startsWith('@everyone') || l === 'pokeAFK' || l === 'APP' || l.startsWith('pokeAFK · ')) continue;
      if (SECAO[l]) { secao = SECAO[l]; atual.texto.push(l); continue; }
      if (/^Max \[AFK\]/.test(l)) { fechar(); continue; }
      if (l.startsWith('• ') && secao) {
        const t = l.slice(2).trim();
        if (t.endsWith('…') || t === '…') atual.cortado = true;
        atual[secao].push(t);
        atual.texto.push(l);
      } else if (l.trim() === '…') { atual.cortado = true; }
    }
    fechar();
  }
  return msgs;
}

module.exports = { lerMensagens };

if (require.main === module) {
  const msgs = lerMensagens();
  msgs.forEach((m, i) => {
    console.log(`#${i} título ${m.dataTitulo} publicado ${m.publicado ? m.publicado.data + ' ' + m.publicado.hora : '?'} N${m.N.length} A${m.A.length} C${m.C.length}${m.cortado ? ' CORTADO' : ''} (${m.arquivo})`);
    if (process.argv.includes('--listar'))
      for (const s of ['N', 'A', 'C']) m[s].forEach((t, j) => console.log(`   ${s}${j + 1} ${t.slice(0, 70)}`));
  });
}
