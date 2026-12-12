#!/usr/bin/env bash
# Restaure un export Replit dans une base cible du VPS et compare comptages/empreintes/séquences.
# Usage : deploy/migration/import-and-verify.sh <export.dump> <base_cible> [--replace]
#   ex. recette : ... sonko_recette    bascule : ... sonko_prod --replace
source "$(dirname "$0")/../scripts/lib.sh"
DUMP="${1:?export .dump}"; TARGET="${2:?base cible}"; MODE="${3:-}"
EXPECTED="${DUMP%.dump}.fingerprints"; [[ -f "$EXPECTED" ]] || die "empreintes source absentes ($EXPECTED)"
"$(dirname "$0")/../scripts/restore.sh" "$DUMP" "$TARGET" $MODE >/dev/null
ACTUAL="$(mktemp)"; trap 'rm -f "$ACTUAL"' EXIT
docker exec -i sonko-db sh -c "psql -U \"\$POSTGRES_USER\" -d $TARGET -qAt -v ON_ERROR_STOP=1" < "$(dirname "$0")/table-fingerprints.sql" > "$ACTUAL"
if diff -u "$EXPECTED" "$ACTUAL"; then
  log "VERIFICATION OK : $(grep -vc '^seq:' "$ACTUAL") tables identiques (comptages + empreintes), séquences identiques"
else
  die "ÉCART entre la source Replit et $TARGET (voir diff ci-dessus)"
fi
