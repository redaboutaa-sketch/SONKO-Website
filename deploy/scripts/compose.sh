#!/usr/bin/env bash
# Enveloppe docker compose SONKO : deploy/scripts/compose.sh ps | logs -f web-preprod | ...
source "$(dirname "$0")/lib.sh"
dc "$@"
