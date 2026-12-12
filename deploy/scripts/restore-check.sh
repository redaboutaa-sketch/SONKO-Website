#!/usr/bin/env bash
# Test de restauration : restaure la dernière sauvegarde dans une base jetable, compare, puis la supprime.
# Usage : deploy/scripts/restore-check.sh [prod|preprod]
source "$(dirname "$0")/lib.sh"
ENVNAME="${1:-prod}"; SRC="sonko_$ENVNAME"; TMPDB="sonko_restorecheck"
DUMP=$(ls -1t "$RUNTIME/backups/$ENVNAME"/*.dump | head -1)
db_psql postgres <<<"DROP DATABASE IF EXISTS $TMPDB"
"$(dirname "$0")/restore.sh" "$DUMP" "$TMPDB" >/dev/null
q="SELECT count(*), coalesce(sum(hashtext(l::text)::bigint),0) FROM leads l"
a=$(db_psql "$TMPDB" <<<"$q"); e=$(cat "$DUMP.counts" 2>/dev/null | awk -F'|' '{print $2}')
db_psql postgres <<<"DROP DATABASE $TMPDB"
log "Restauration de $(basename "$DUMP") : leads=$(cut -d'|' -f1 <<<"$a") (attendu à la sauvegarde : ${e:-?})"
[[ -z "$e" || "$(cut -d'|' -f1 <<<"$a")" == "$e" ]] || die "écart de comptage"
log "RESTORE-CHECK OK"
