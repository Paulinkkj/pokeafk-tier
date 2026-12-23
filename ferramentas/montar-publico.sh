#!/usr/bin/env bash
# Monta a pasta publico/ que o Cloudflare Pages publica: só as páginas e os arquivos que o navegador usa.
# Extrator, ferramentas, histórico, estado e entrada ficam no repositório mas não vão para o site.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf publico && mkdir publico
cp index.html patches.html dados.js patches.js aplicar-patches.js calc.js xpcalc.js captura.js equipe.js naturezas.js menu.js tema.css worker.js sprites.js treinadores.js \
   favicon-32.png apple-touch-icon.png logo-512.png logo-quadro.png pokeafk-minha-conta.zip publico/
# Cabeçalhos: nada de cache longo (os dados mudam), e a página não roda dentro de outro site.
cat > publico/_headers <<'H'
/*
  Cache-Control: no-cache
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
H
echo "publico/ pronto: $(ls publico | wc -l) arquivos"
