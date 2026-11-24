#!/bin/sh
# Downloads the Iconic Sports Agency images into public/img/iconic/ so the site hosts them itself.
# After running it, set LOCAL_ASSETS = true in src/components/IconicAgency.jsx.
set -e
cd "$(dirname "$0")/.."
mkdir -p public/img/iconic
BASE=https://iconicsportsagency.org/wp-content/uploads
for p in \
  2026/05/logo-e1779235038402.png \
  2026/05/SANTINO-BERENGENO-scaled-e1780021989356-768x768.jpg \
  2026/05/MILENA-ANDRES_-scaled-e1780021961493-768x768.jpg \
  2026/05/SANTOS-ESPINOSA_-e1780022035552-768x768.jpg \
  2026/05/JAZMIN-USANDIZAGA-e1780021886954-768x768.jpg \
  2026/05/ANTONIO-GRANDINETTI-300x300.png \
  2026/05/BAUTI-ALLEGRONI-300x300.png
do
  echo "↓ $p"
  curl -fsSL "$BASE/$p" -o "public/img/iconic/$(basename "$p")"
done
echo "Done. Now set LOCAL_ASSETS = true in src/components/IconicAgency.jsx"
