// Atualização completa e segura: lê o pokeafk.io, gera um dados.js novo numa cópia, audita e só então troca o do site.
// Se a auditoria reprovar, o site continua com o dados.js anterior e o relatório explica o porquê.
// Uso (na pasta extrator): node atualizar.js [--local]
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), cache = path.join(raiz, '.cache-pokeafk');
const leitura = path.join(cache, 'leitura.json'), novo = path.join(cache, 'dados.novo.js'), atual = path.join(raiz, 'dados.js');
const relatorio = path.join(cache, 'auditoria.json');
const rodar = (...a) => execFileSync('node', a, { cwd: __dirname, stdio: 'inherit' });
fs.mkdirSync(cache, { recursive: true });
rodar('ler-pokeafk.js', cache, leitura, ...process.argv.slice(2).filter(a => a === '--local'));
rodar('gerar-dados.js', leitura, novo);
try { rodar('icones.js', novo, atual); } catch { console.warn('Ícones novos ficaram de fora desta vez.'); }
try {
  rodar('auditar.js', leitura, novo, atual, '--json', relatorio);
} catch {
  console.error('\nNÃO PUBLICADO: a auditoria reprovou. O site segue com o dados.js anterior. Veja ' + relatorio);
  process.exit(1);
}
fs.copyFileSync(atual, path.join(cache, 'dados.anterior.js'));
fs.copyFileSync(novo, atual);
console.log('\ndados.js atualizado. Relatório: ' + relatorio);
