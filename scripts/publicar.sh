#!/usr/bin/env bash
# Publica un JSON de ejercicios (objeto, array o { "ejercicios": [...] }) en la API.
# Uso: API_TOKEN=xxxx ./scripts/publicar.sh seed/ejercicios-iniciales.json [URL]
set -euo pipefail
ARCHIVO="${1:?Uso: publicar.sh archivo.json [url]}"
URL="${2:-${API_URL:-https://chino-ejercicios.spizzirri.workers.dev}}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"
TOKEN="${API_TOKEN:-$(cat "$DIR/.api_token" 2>/dev/null || true)}"
[ -n "$TOKEN" ] || { echo "Falta API_TOKEN (o el archivo .api_token)" >&2; exit 1; }
curl -sS -X POST "$URL/ejercicios" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @"$ARCHIVO" \
  -w "\nHTTP %{http_code}\n"
