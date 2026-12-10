// Diz ao GitHub Actions se vale rodar a atualização agora (saída "sim" ou "nao" em $GITHUB_OUTPUT):
// sim quando algum patch espera os números novos (impacto pendente) ou quando os dados têm mais de 20 h.
const fs = require('fs'), vm = require('vm'), path = require('path');
const raiz = path.join(__dirname, '..');
const ler = (arq, chave) => { const ctx = vm.createContext({ self: {} }); vm.runInContext(fs.readFileSync(path.join(raiz, arq), 'utf8'), ctx); return ctx.self[chave]; };
const P = ler('patches.js', 'PATCHES') || [], D = ler('dados.js', 'DADOS');
const pendente = P.some(p => p.impacto?.pendente);
const idadeH = (Date.now() - Date.parse(D.geradoEm)) / 3.6e6;
const forcar = process.argv.includes('--forcar');
const sim = forcar || pendente || idadeH > 20;
console.log(`impacto pendente: ${pendente} · dados de ${idadeH.toFixed(1)} h atrás · atualizar: ${sim ? 'sim' : 'não'}`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `atualizar=${sim ? 'sim' : 'nao'}\n`);
