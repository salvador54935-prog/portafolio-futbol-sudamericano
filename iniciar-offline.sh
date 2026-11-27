#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
echo "Iniciando Sudamerica Frente al Mundo en http://localhost:8080 ..."
if command -v python3 >/dev/null 2>&1; then
  (sleep 1 && command -v open >/dev/null 2>&1 && open "http://localhost:8080" || true) &
  (sleep 1 && command -v xdg-open >/dev/null 2>&1 && xdg-open "http://localhost:8080" || true) &
  python3 -m http.server 8080 --directory dist
elif command -v python >/dev/null 2>&1; then
  python -m http.server 8080 --directory dist
elif command -v npx >/dev/null 2>&1; then
  npx serve dist -l 8080
else
  echo "Instale Python 3 o Node.js para servir la carpeta dist/ localmente en http://localhost:8080"
  exit 1
fi
