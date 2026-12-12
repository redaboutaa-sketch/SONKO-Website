#!/usr/bin/env bash
# Construit les images sonko-api:<tag> et sonko-web:<tag> depuis le commit courant (arbre propre exigé)
# Usage : deploy/scripts/build.sh [--allow-dirty]
source "$(dirname "$0")/lib.sh"
cd "$SONKO_ROOT"
if [[ "${1:-}" != "--allow-dirty" ]] && [[ -n "$(git status --porcelain)" ]]; then
  die "arbre Git modifié : committez avant de construire (ou --allow-dirty pour un essai)"
fi
TAG="$(git rev-parse --short=12 HEAD)"
[[ -n "$(git status --porcelain)" ]] && TAG="$TAG-dirty"
GA="${VITE_GA_MEASUREMENT_ID:-$GA_ID_DEFAULT}"
log "Construction des images, tag $TAG"
for target in api web; do
  DOCKER_BUILDKIT=1 with_lock nice -n 10 ionice -c3 docker build --target "$target" \
    --build-arg VITE_GA_MEASUREMENT_ID="$GA" \
    --label org.opencontainers.image.revision="$(git rev-parse HEAD)" \
    -t "sonko-$target:$TAG" .
done
with_lock nice -n 10 ionice -c3 docker build --target tools -t "sonko-tools:$TAG" . >/dev/null
log "Images prêtes : sonko-api:$TAG sonko-web:$TAG sonko-tools:$TAG"
echo "$TAG"
