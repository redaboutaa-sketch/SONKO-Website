#!/usr/bin/env bash
# Restaure une sauvegarde dans une base CIBLE.
#   - cible neuve (ex. sonko_restoretest) : créée puis remplie ; rien d'autre n'est touché.
#   - cible existante : refusé sauf --replace (la base est renommée <cible>_before_<horodatage>, jamais supprimée).
# Usage : deploy/scripts/restore.sh <fichier.dump> <base_cible> [--replace]
source "$(dirname "$0")/lib.sh"
DUMP="${1:?fichier .dump}"; TARGET="${2:?base cible}"; MODE="${3:-}"
[[ -f "$DUMP" ]] || die "fichier introuvable"
[[ -f "$DUMP.sha256" ]] && (cd "$(dirname "$DUMP")" && sha256sum -c --quiet "$(basename "$DUMP").sha256") || log "pas d'empreinte à vérifier"
OWNER="$TARGET"; [[ "$TARGET" =~ ^sonko_(prod|preprod)$ ]] || OWNER=sonko_preprod
exists=$(db_psql postgres <<<"SELECT 1 FROM pg_database WHERE datname='$TARGET'")
if [[ "$exists" == 1 ]]; then
  [[ "$MODE" == --replace ]] || die "$TARGET existe : utiliser --replace (l'ancienne base sera conservée sous un autre nom)"
  KEEP="${TARGET}_before_$(date -u +%Y%m%d%H%M%S)"
  log "Déconnexion des sessions et renommage $TARGET -> $KEEP"
  db_psql postgres <<<"SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname='$TARGET' AND pid<>pg_backend_pid(); ALTER DATABASE $TARGET RENAME TO $KEEP"
fi
db_psql postgres <<<"CREATE DATABASE $TARGET OWNER $OWNER ENCODING 'UTF8' TEMPLATE template0"
db_psql postgres <<<"REVOKE CONNECT ON DATABASE $TARGET FROM PUBLIC"
docker exec -i sonko-db sh -c "pg_restore -U \"\$POSTGRES_USER\" -d $TARGET --no-owner --role=$OWNER --exit-on-error" < "$DUMP"
log "Restauration terminée dans $TARGET"
db_psql "$TARGET" <<<"SELECT 'leads', count(*), coalesce(max(id),0) FROM leads"
