// Aplica por cima de dados.js as mudanças dos patch notes (patches.js) antes do cálculo.
// Roda na página e no worker. Não altera dados.js: para desfazer um patch, basta tirá-lo de patches.js.
//
// Operações aceitas em patch.dados (é o que o n8n gera a partir do anúncio):
//   { op: 'lucroRegiao', regioes: ['hoenn'], mult: 1.25 }        dinheiro dos drops nas caças da região
//   { op: 'lucroCaca', cacas: ['johto-gligar'], mult: 0.6 }      dinheiro dos drops em caças específicas
//   { op: 'golpe', id: 435, campos: { power: 80, cd: 5 } }      muda campos de um golpe
//   { op: 'aprende', dex: 26, golpe: 435, nivel: 1 }           Pokémon passa a aprender um golpe
//   { op: 'base', dex: 26, campos: { spe: 120 } }              muda status base de um Pokémon
//
// Regra de data: se dados.js foi extraído da Poképédia depois do patch, os números de lá já valem e a
// operação não é aplicada de novo. A exceção é 'sempre: true', para bônus que a Poképédia não guarda
// nas tabelas (como o bônus de dinheiro por região).
(() => {
  const D = self.DADOS, P = self.PATCHES || [];
  if (!D) return;
  const extraido = D.geradoEm.slice(0, 10);
  const aplicados = [];
  for (const patch of [...P].sort((a, b) => a.data.localeCompare(b.data))) {
    let algum = false;
    for (const o of patch.dados || []) {
      if (!o.sempre && patch.data <= extraido) continue;
      if (o.op === 'lucroRegiao') {
        D.multLucro ||= {};
        for (const r of o.regioes) D.multLucro[r] = (D.multLucro[r] ?? 1) * o.mult;
      } else if (o.op === 'lucroCaca') {
        D.multLucroCaca ||= {};
        for (const c of o.cacas) D.multLucroCaca[c] = (D.multLucroCaca[c] ?? 1) * o.mult;
      } else if (o.op === 'golpe' && D.golpes[o.id]) {
        Object.assign(D.golpes[o.id], o.campos);
      } else if (o.op === 'aprende' && D.especies[o.dex]) {
        const l = D.especies[o.dex].learnset.filter(([, g]) => g !== o.golpe);
        l.push([o.nivel, o.golpe]);
        D.especies[o.dex].learnset = l.sort((a, b) => a[0] - b[0]);
      } else if (o.op === 'base' && D.especies[o.dex]) {
        Object.assign(D.especies[o.dex].base, o.campos);
      } else continue;
      algum = true;
    }
    if (algum) aplicados.push(patch.data);
  }
  // Entra na chave do cache da análise: patch novo aplicado = recalcula uma vez.
  D.patchesAplicados = aplicados.join(',');
})();
