# Histórico de patch notes

`anuncios/` guarda o texto copiado do canal #anuncios do Discord do pokeAFK, como veio (português e inglês).
`classificacao.txt` diz como cada tópico do anúncio entrou na tela Patch Notes: categoria, título, mudanças com antes e depois, Pokémon e golpes citados.

Para montar ou atualizar `patches.js`, na pasta do site:

```
node ferramentas/montar-historico.js   # confere que todo tópico entrou uma vez e que todo Pokémon e golpe existe nos dados
node ferramentas/impacto.js            # calcula quem mudou de tier nos patches que ainda não têm impacto
```

O montador para com erro se algum tópico ficar de fora, se um tópico entrar duas vezes ou se um nome não existir em `dados.js`.

## Como o impacto na tier list é calculado

A tier list de hoje é comparada com a de hoje sem o patch. "Sem o patch" é refeito assim:

- Patch com `dados` (operações por cima dos dados, como o corte de 40% em 13 caças de Johto em 16/11): tira a operação.
- Patch com `reverter`: refaz os números de antes que o anúncio informa (ex.: Hyper Beam com 12 s de recarga, Slaking com HP 150).
- Patch que só traz golpe novo (item com `golpeNovo: true`): tira o golpe de quem aprende.
- Patch que mexe na tier list mas não diz como era antes: fica "Não calculado", com o motivo.

Para o Psychic de 04/12 e o Discharge de 08/12 o "antes" foi conferido com as versões reais dos dados guardadas no repositório original (02/12, 05/12 e 08/12).
