#!/usr/bin/env bash
# Déploie un tag d'image en préproduction (défaut) ou en production.
# Usage : deploy/scripts/deploy.sh <tag> [preprod|prod]
# Le tag précédent est mémorisé dans runtime/deploy-history.log pour le retour arrière.
source "$(dirname "$0")/lib.sh"
TAG="${1:?usage: $0 <tag> [preprod|prod]}"; ENVNAME="${2:-preprod}"
docker image inspect "sonko-api:$TAG" "sonko-web:$TAG" >/dev/null || die "images absentes pour $TAG (lancer build.sh)"
PREV="$(env_get APP_TAG)"
if [[ "$ENVNAME" == prod ]]; then
  [[ -f "$RUNTIME/env/prod.env" ]] || die "prod.env absent"
  "$(dirname "$0")/backup.sh" prod "pre-deploy-$TAG" || die "sauvegarde préalable impossible"
fi
env_set APP_TAG "$TAG"
if [[ "$ENVNAME" == prod ]]; then
  with_lock docker compose -f "$COMPOSE_FILE" --env-file "$COMPOSE_ENV" --profile prod up -d --no-deps api-prod web-prod
  svc=(sonko-api-prod sonko-web-prod)
else
  with_lock docker compose -f "$COMPOSE_FILE" --env-file "$COMPOSE_ENV" up -d db api-preprod web-preprod
  svc=(sonko-api-preprod sonko-web-preprod)
fi
for c in "${svc[@]}"; do
  for i in $(seq 1 45); do
    s=$(docker inspect -f '{{.State.Health.Status}}' "$c" 2>/dev/null || echo none)
    [[ "$s" == healthy ]] && break; sleep 2
  done
  [[ "$s" == healthy ]] || { log "$c non sain ($s) : retour au tag $PREV"; env_set APP_TAG "$PREV"; die "déploiement échoué"; }
done
echo "$(date -u +%FT%TZ) $ENVNAME $PREV -> $TAG" >> "$RUNTIME/deploy-history.log"
log "Déploiement $ENVNAME OK : $TAG (précédent : ${PREV:-aucun})"
