// Calcula quem muda de tier em cada patch e grava em patches.js (campo 'impacto').
// Uso, na pasta do site: node ferramentas/impacto.js [--refazer]   (só calcula patches sem impacto; ~1 min por patch)
// Compara a tier list de hoje com a de hoje sem o patch, golpes naturais, todas as regiões e tipos, nos rankings Geral e Farm.
// Sem o patch = sem as operações 'dados' dele e, se ele tiver 'reverter', com os números de antes refeitos por cima dos dados.
// Patch que já veio nos dados da Poképédia e só traz golpe novo (item com golpeNovo: true): o "antes" é estimado tirando o golpe.
// Patch que chegou pelo n8n: ferramentas/receber-patches.js guarda uma foto dos dados de antes (estado/antes-<id>.js) e o impacto é a
// diferença entre essa foto e os dados novos da Poképédia. Se os números ainda não mudaram, fica { pendente: true } e o
// GitHub Actions confere de novo a cada 30 min; depois de 3 dias sem mudança, desiste.
// Patch que mexe na tier list mas não diz como era antes: impacto = { calculado: false, motivo }.
const fs = require('fs'), vm = require('vm'), path = require('path');
const raiz = path.join(__dirname, '..');
const ler = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const fonte = { dados: ler('dados.js'), aplicar: ler('aplicar-patches.js'), calc: ler('calc.js') };
global.self = {}; vm.runInThisContext(ler('patches.js'));
const PATCHES = self.PATCHES;

function analisar(patches, mexer, dadosTxt = fonte.dados) {
  const ctx = vm.createContext({ self: {} });
  vm.runInContext(dadosTxt, ctx);
  ctx.self.PATCHES = JSON.parse(JSON.stringify(patches));
  if (mexer) mexer(ctx.self.DADOS);
  vm.runInContext(fonte.aplicar, ctx);
  vm.runInContext(fonte.calc, ctx);
  ctx.D = ctx.self.DADOS;
  const r = vm.runInContext("Calc.analisar(D, () => {}, 'natural')", ctx);
  const tierDe = crit => {
    const T = vm.runInContext('Calc.tiers', ctx)(Object.values(r.res), x => x.notas[crit]);
    const out = {};
    for (const [t, l] of Object.entries(T)) l.forEach((x, i) => out[x.id] = t);
    return out;
  };
  return { geral: tierDe('geral'), farm: tierDe('farm') };
}

const ORDEM = 'SABCD';
const novos = PATCHES.map(p => ({ ...p }));
const REFAZER = process.argv.includes('--refazer');
// Tipos físicos no FireRed, quando o tipo decidia a categoria (anúncio de 12/11). Os outros 8 clássicos eram especiais.
const FISICOS_FR = ['normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel'];
const ESPECIAIS_FR = ['fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark'];
// Refaz nos dados de hoje como algo era antes do patch (campo 'reverter' do patch).
function reverter(D, ops) {
  for (const o of ops) {
    if (o.op === 'golpe') Object.assign(D.golpes[o.id], o.campos);
    else if (o.op === 'base') Object.assign(D.especies[o.dex].base, o.campos);
    else if (o.op === 'esquece') {
      for (const [dex, e] of Object.entries(D.especies))
        if (!o.dex || o.dex.includes(+dex)) e.learnset = e.learnset.filter(([, g]) => !o.golpes.includes(g));
      if (!o.dex) for (const t of Object.values(D.tms)) if (o.golpes.includes(t.move)) t.dex = [];
    } else if (o.op === 'bonusVenda') {
      for (const r of o.regioes) { if (o.valor === 1) delete D.regras.loot.bonusVendaRegiao[r]; else D.regras.loot.bonusVendaRegiao[r] = o.valor; }
    } else if (o.op === 'corte') {
      for (const id of o.cacas) { if (o.valor === 1) delete D.regras.loot.corte[id]; else D.regras.loot.corte[id] = o.valor; }
    } else if (o.op === 'categoriaPorTipo') {
      for (const g of Object.values(D.golpes)) {
        if (g.category === 'status') continue;
        if (FISICOS_FR.includes(g.type)) g.category = 'physical';
        else if (ESPECIAIS_FR.includes(g.type)) g.category = 'special';
      }
    } else throw new Error('operação desconhecida em reverter: ' + o.op);
  }
}
// Os dados sem a data de geração, para saber se os números mudaram de verdade.
function semData(txt) {
  const ctx = vm.createContext({ self: {} });
  vm.runInContext(txt, ctx);
  const { geradoEm, fonte: _f, ...resto } = ctx.self.DADOS;
  return JSON.stringify(resto);
}
// Foto dos dados de antes do anúncio: estado/ (GitHub Actions) ou .cache-pokeafk/ (servidor antigo da VPS).
const fotoDe = id => [path.join(raiz, 'estado', `antes-${id}.js`), path.join(raiz, '.cache-pokeafk', `antes-${id}.js`)].find(f => fs.existsSync(f)) || path.join(raiz, 'estado', `antes-${id}.js`);
const DIA = 24 * 3600 * 1000;
// Compara a tier list de hoje (todos os patches) com a de hoje sem este patch.
for (const p of novos) {
  if (p.impacto !== undefined && !p.impacto?.pendente && !REFAZER) continue; // impacto de patch antigo fica como foi medido
  const outros = novos.filter(x => x !== p);
  const mexeTier = p.itens.some(x => x.tierList);
  let antes, depois, estimado = false;
  const temOps = (p.dados || []).length || (p.reverter || []).length;
  if (!temOps && fs.existsSync(fotoDe(p.id))) {
    const fotoTxt = fs.readFileSync(fotoDe(p.id), 'utf8');
    if (semData(fotoTxt) === semData(fonte.dados)) {
      const idade = Date.now() - Date.parse(p.data + 'T12:00:00Z');
      if (!mexeTier) p.impacto = null;
      else if (idade > 3 * DIA) p.impacto = { calculado: false, motivo: 'Em 3 dias os números da Poképédia não mudaram com este patch, então não dá para medir quem mudou de tier.' };
      else p.impacto = { calculado: false, pendente: true, motivo: 'Os números novos ainda não apareceram na Poképédia. O site confere de novo a cada 30 minutos.' };
      console.log(p.id, 'dados ainda iguais à foto de antes:', p.impacto ? (p.impacto.pendente ? 'pendente' : 'desistiu') : 'sem impacto');
      continue;
    }
    depois = analisar(novos);
    antes = analisar(novos, null, fotoTxt);
    p.impactoMetodo = p.impactoMetodo || 'Comparação dos dados da Poképédia de antes do anúncio com os de depois. Se outra mudança do jogo saiu junto, o efeito aparece somado.';
  } else if ((p.dados || []).length) {
    antes = analisar(outros);
    depois = analisar(novos);
    estimado = !!p.impactoMetodo;
  } else if (p.reverter?.length) {
    estimado = true;
    depois = analisar(novos);
    antes = analisar(novos, D => reverter(D, p.reverter));
  } else {
    const golpesNovos = p.itens.filter(x => x.tierList && x.golpe && x.golpeNovo).map(x => x.golpe);
    if (!golpesNovos.length) {
      p.impacto = mexeTier ? { calculado: false, motivo: p.impactoMetodo || 'O anúncio não diz como era antes, então não dá para medir quem mudou de tier.' } : null;
      if (mexeTier) console.log(p.id, 'impacto não calculado');
      continue;
    }
    estimado = true;
    depois = analisar(novos);
    antes = analisar(novos, D => reverter(D, [{ op: 'esquece', golpes: golpesNovos }]));
  }
  const mud = [];
  for (const crit of ['geral', 'farm'])
    for (const id in depois[crit])
      if (antes[crit][id] !== depois[crit][id])
        mud.push({ dex: +id, crit, antes: antes[crit][id], depois: depois[crit][id], sobe: ORDEM.indexOf(depois[crit][id]) < ORDEM.indexOf(antes[crit][id]) });
  mud.sort((a, b) => (b.sobe - a.sobe) || (ORDEM.indexOf(a.depois) - ORDEM.indexOf(b.depois)));
  p.impacto = { estimado, modo: 'natural', mudancas: mud };
  if (p.impactoMetodo) p.impacto.metodo = p.impactoMetodo;
  console.log(p.id, estimado ? '(estimado)' : '', mud.length, 'mudanças de tier');
}
const txt = ler('patches.js').replace(/self\.PATCHES = [\s\S]*;\s*$/, 'self.PATCHES = ' + JSON.stringify(novos, null, 1) + ';\n');
fs.writeFileSync(path.join(raiz, 'patches.js'), txt);
