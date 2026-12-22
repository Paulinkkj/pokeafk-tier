// Ícones que faltam no site: Pokémon e líderes novos que não estão em sprites.js nem em treinadores.js.
// Baixa das mesmas fontes desses arquivos (PokeAPI/sprites, geração VII, e Pokémon Showdown) e guarda dentro do dados.js.
// O que já foi baixado antes é reaproveitado do dados.js anterior. Se um download falhar, o site só fica sem aquele
// ícone: nada aqui reprova a atualização.
// Uso: node icones.js <dados.js novo> [dados.js anterior]
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const [novo, anterior] = process.argv.slice(2), raiz = path.join(__dirname, '..');
const ler = f => { const c = { self: {} }; vm.runInNewContext(fs.readFileSync(f, 'utf8'), c); return c.self; };
const D = ler(novo).DADOS, A = anterior && fs.existsSync(anterior) ? ler(anterior).DADOS : {};
const SPR = ler(path.join(raiz, 'sprites.js')).SPRITES, TRE = ler(path.join(raiz, 'treinadores.js')).TREINADORES;
let falhas = 0;
function png(url) {
  for (let i = 0; i < 2; i++) try {
    const b = execFileSync('curl', ['-sSfL', '--max-time', '15', url], { maxBuffer: 1e6, stdio: ['ignore', 'pipe', 'ignore'] });
    if (b.length > 60 && b.length < 40000 && b.subarray(1, 4).toString() === 'PNG') return 'data:image/png;base64,' + b.toString('base64');
  } catch { /* tenta de novo */ }
  falhas++; return undefined;
}
D.icones = {}; D.retratos = {};
for (const id of Object.keys(D.especies)) if (!SPR[id]) {
  const x = A.icones?.[id] || (falhas < 8 && png(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-vii/icons/${id}.png`));
  if (x) D.icones[id] = x;
}
for (const t of Object.values(D.liga)) {
  const k = t.region + ':' + t.name; if (TRE[k] || D.retratos[k]) continue;
  const x = A.retratos?.[k] || (falhas < 8 && png(`https://play.pokemonshowdown.com/sprites/trainers/${t.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.png`));
  if (x) D.retratos[k] = x;
}
fs.writeFileSync(novo, '// Gerado por extrator/gerar-dados.js a partir da Poképédia do pokeafk.io. Não edite à mão.\nself.DADOS = ' + JSON.stringify(D) + ';\n');
console.log('ícones novos:', Object.keys(D.icones).length, '| retratos:', Object.keys(D.retratos).length, '| falhas:', falhas);
