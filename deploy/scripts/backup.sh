#!/usr/bin/env bash
# Sauvegarde logique (pg_dump -Fc) d'une base SONKO + empreinte + comptages.
# Usage : deploy/scripts/backup.sh [prod|preprod] [libellé]
# Rotation : conserve les 14 dernières sauvegardes "daily".
source "$(dirname "$0")/lib.sh"
ENVNAME="${1:-prod}"; LABEL="${2:-daily}"; DB="sonko_$ENVNAME"
TS="$(date -u +%Y%m%dT%H%M%SZ)"; DIR="$RUNTIME/backups/$ENVNAME"; mkdir -p "$DIR"; chmod 700 "$DIR"
OUT="$DIR/$TS-$LABEL.dump"
docker exec sonko-db sh -c "pg_dump -U \"\$POSTGRES_USER\" -d $DB -Fc --no-owner" > "$OUT.part"
mv "$OUT.part" "$OUT"; chmod 600 "$OUT"
sha256sum "$OUT" > "$OUT.sha256"
db_psql "$DB" <<<"SELECT 'leads', count(*) FROM leads" > "$OUT.counts" 2>/dev/null || true
log "Sauvegarde $DB -> $OUT ($(du -h "$OUT" | cut -f1))"
if [[ "$LABEL" == daily ]]; then
  ls -1t "$DIR"/*-daily.dump 2>/dev/null | tail -n +15 | while read -r f; do rm -f "$f" "$f.sha256" "$f.counts"; done
fi
echo "$OUT"
