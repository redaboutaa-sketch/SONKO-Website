#!/usr/bin/env bash
# Applique le schéma Drizzle (lib/db) sur une base VIDE (préproduction / recette).
# En production, le schéma vient de la sauvegarde Replit (pg_dump) : ne pas utiliser ce script.
# Usage : deploy/scripts/db-schema-push.sh preprod
source "$(dirname "$0")/lib.sh"
ENVNAME="${1:?usage: $0 preprod}"
[[ "$ENVNAME" == prod ]] && die "refusé en production (le schéma provient de la sauvegarde)"
TAG="${APP_TAG:-$(env_get APP_TAG)}"; [[ -n "$TAG" ]] || die "APP_TAG inconnu"
URL=$(grep -E '^DATABASE_URL=' "$RUNTIME/env/$ENVNAME.env" | cut -d= -f2-)
docker run --rm --network sonko-internal -e DATABASE_URL="$URL" -e CI=true "sonko-tools:$TAG" \
  pnpm --filter @workspace/db run push
