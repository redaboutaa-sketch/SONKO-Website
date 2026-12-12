#!/usr/bin/env bash
# Revient au tag d'image précédent (ou au tag donné) pour un environnement.
# Usage : deploy/scripts/rollback.sh [preprod|prod] [tag]
source "$(dirname "$0")/lib.sh"
ENVNAME="${1:-preprod}"
TAG="${2:-$(grep " $ENVNAME " "$RUNTIME/deploy-history.log" 2>/dev/null | tail -1 | awk '{print $3}')}"
[[ -n "$TAG" ]] || die "aucun tag précédent connu ; préciser le tag (docker images sonko-web)"
log "Retour arrière $ENVNAME vers $TAG"
exec "$(dirname "$0")/deploy.sh" "$TAG" "$ENVNAME"
