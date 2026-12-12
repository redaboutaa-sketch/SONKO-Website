#!/usr/bin/env bash
# Fonctions communes aux scripts SONKO
set -euo pipefail
umask 077
SONKO_ROOT="${SONKO_ROOT:-/opt/sonko}"
RUNTIME="$SONKO_ROOT/runtime"
COMPOSE_FILE="$SONKO_ROOT/deploy/compose.yml"
COMPOSE_ENV="$RUNTIME/env/compose.env"
GA_ID_DEFAULT="G-DFFQ1B356N"   # identifiant GA4 public, présent dans le bundle du site Replit

log() { printf '[%s] %s\n' "$(date -u +%FT%TZ)" "$*" >&2; }
die() { log "ERREUR: $*"; exit 1; }

# Lit une variable de compose.env sans exécuter le fichier
env_get() { grep -E "^$1=" "$COMPOSE_ENV" | tail -1 | cut -d= -f2- | sed "s/^'//; s/'$//"; }

# Écrit/replace une variable de compose.env (valeur sans caractère spécial)
env_set() {
  local k=$1 v=$2
  if grep -qE "^$k=" "$COMPOSE_ENV"; then sed -i "s|^$k=.*|$k=$v|" "$COMPOSE_ENV"; else echo "$k=$v" >> "$COMPOSE_ENV"; fi
}

dc() { docker compose -f "$COMPOSE_FILE" --env-file "$COMPOSE_ENV" "$@"; }

# psql en superutilisateur dans le conteneur de base
db_psql() { docker exec -i sonko-db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "${1:-postgres}" -qAt' sh "$@"; }

# Verrou partagé entre projets du VPS (builds, services routés par Traefik)
SHARED_LOCK=/run/lock/vps-shared-infra.lock
with_lock() { flock -w 600 "$SHARED_LOCK" "$@"; }
