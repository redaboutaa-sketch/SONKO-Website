#!/usr/bin/env bash
# Démarre la base et crée (si absents) les rôles et bases sonko_preprod / sonko_prod.
# Idempotent. Mots de passe lus dans runtime/secrets/db-roles.txt.
source "$(dirname "$0")/lib.sh"
dc up -d db
for i in $(seq 1 30); do docker exec sonko-db pg_isready -q -U postgres -d postgres 2>/dev/null && break || sleep 2; done
until [[ "$(docker inspect -f '{{.State.Health.Status}}' sonko-db)" == healthy ]]; do sleep 2; done
while read -r role pw; do
  [[ -z "$role" ]] && continue
  exists=$(db_psql postgres <<<"SELECT 1 FROM pg_roles WHERE rolname='$role'")
  if [[ "$exists" != 1 ]]; then
    log "Création du rôle $role"
    db_psql postgres <<<"CREATE ROLE $role LOGIN PASSWORD '$pw' NOSUPERUSER NOCREATEDB NOCREATEROLE"
  fi
  dbx=$(db_psql postgres <<<"SELECT 1 FROM pg_database WHERE datname='$role'")
  if [[ "$dbx" != 1 ]]; then
    log "Création de la base $role"
    db_psql postgres <<<"CREATE DATABASE $role OWNER $role ENCODING 'UTF8' TEMPLATE template0"
    db_psql "$role" <<<"REVOKE ALL ON SCHEMA public FROM PUBLIC; ALTER SCHEMA public OWNER TO $role"
  fi
  db_psql postgres <<<"REVOKE CONNECT ON DATABASE $role FROM PUBLIC"
done < "$RUNTIME/secrets/db-roles.txt"
log "Base prête"
