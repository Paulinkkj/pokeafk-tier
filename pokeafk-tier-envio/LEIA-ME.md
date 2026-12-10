# Tier list pokeAFK

Site estático (Cloudflare Pages) com tier list, farm, XP, Pokédex, TMs, XP + Farm, Minha conta e Patch Notes do
[pokeAFK](https://pokeafk.io). Baseado no projeto original de Codnewbie / Lucas Kato
([codnewbie/pokeafk-tier](https://github.com/codnewbie/pokeafk-tier)).

## Como se atualiza sozinho
- **Dados do jogo:** `extrator/` lê a Poképédia do pokeafk.io (sem rodar código do jogo), gera `dados.js` e só troca
  o arquivo se a auditoria (`extrator/auditar.js`) aprovar. Roda no GitHub Actions (`.github/workflows/dados.yml`)
  quando os dados passam de 20 h ou quando um patch espera os números novos.
- **Patch notes:** o robô do n8n lê os canais do Discord, classifica o anúncio com IA e grava `entrada/<id>.json`.
  O GitHub Actions (`.github/workflows/patches.yml`) confere o patch (`ferramentas/receber-patches.js`), grava em
  `patches.js`, atualiza os dados e calcula o impacto na tier list (`ferramentas/impacto.js`), comparando os dados de
  antes do anúncio (`estado/antes-<id>.js`) com os de depois.
- **Site:** o Cloudflare Pages publica a cada push. Comando de build: `bash ferramentas/montar-publico.sh`;
  pasta publicada: `publico`. Só as páginas e os arquivos do navegador vão para o site.

## Extensão "Minha conta"
`extensao/` lê da tela do jogo (no navegador de quem usa) o bônus de XP, a caça atual e as bolas, e entrega para a
aba Minha conta. Não clica, não lê senha nem token e não manda nada para servidor. O zip para baixar é
`pokeafk-minha-conta.zip` (gerado a partir de `extensao/`).

## Pastas
- `historico/` anúncios copiados do Discord, classificação e o que chegou pelo robô
- `estado/` fotos dos dados de antes de cada patch do robô (para medir o impacto)
- `ferramentas/` histórico, impacto, recebimento de patches e montagem do site
