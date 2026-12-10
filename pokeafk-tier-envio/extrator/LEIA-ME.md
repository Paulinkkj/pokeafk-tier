# Extrator do pokeAFK

Lê os dados do jogo direto da Poképédia do pokeafk.io e gera o `dados.js` do site.
Não executa nenhum código do site: baixa os arquivos .js e lê só as tabelas escritas como dados.

## Rodar

```bash
cd extrator
npm install          # uma vez (instala o leitor de JavaScript)
npm run atualizar    # lê o pokeafk.io, gera, AUDITA e só então troca ../dados.js
```

- `npm run atualizar-local`: o mesmo, sem baixar de novo (usa os arquivos em `.cache-pokeafk`).
- `npm run auditar`: só a checagem dupla do `dados.js` atual.
- Tudo o que foi lido fica em `.cache-pokeafk/leitura.json`; o relatório da auditoria, em `.cache-pokeafk/auditoria.json`.

## Checagem dupla (auditar.js)

Antes de publicar, a auditoria reprova se:

1. alguma tabela ou constante do jogo não foi encontrada;
2. a estrutura está quebrada (contagens, golpe ou espécie que não existe);
3. apareceu regra, efeito de golpe ou formato que ninguém revisou: tudo o que o jogo tem está classificado em
   `cobertura.json` (usado no cálculo, fora com o motivo, ou com aviso). Regra nova = revisar e classificar;
4. algum número real do jogo em `testes.json` não bate com o cálculo. A cada teste feito no jogo, acrescente a medição.

Reprovou: o site continua com o `dados.js` anterior. O relatório também lista o que mudou em relação à versão anterior
(espécies, golpes, drops, caças, regras), que é a base para a tela de Patch Notes.

## Como ele acha as tabelas

Os nomes dos arquivos e das variáveis do site mudam a cada deploy do jogo. Por isso cada tabela é
reconhecida pelo formato do conteúdo (ex.: "objeto com 386 entradas que têm base, learnset e types").
Se o jogo mudar o formato de alguma, `ler-pokeafk.js` avisa em "não encontradas" e o `dados.js` não deve
ser publicado.

## Conferência (10/12/2026)

Comparado com o `dados.js` de 08/12 do projeto original: espécies, golpes, tipos, drops, liga, TMs,
caças, XP e captura idênticos. Itens: só os que não são drop diferem (bolas, poções, lootboxes), e o
site usa itens apenas para o valor dos drops.
