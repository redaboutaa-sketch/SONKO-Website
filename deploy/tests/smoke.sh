#!/usr/bin/env bash
# Recette automatique SONKO (préproduction par défaut).
# Usage : deploy/tests/smoke.sh [base_url] [--write]
#   base_url : défaut http://127.0.0.1:18510 (conteneur web-preprod, sans Traefik)
#   --write  : soumet aussi une demande de devis de TEST et vérifie l'admin (préproduction uniquement)
# Variables : ADMIN_PASSWORD (sinon runtime/secrets/preprod-admin-password.txt), BASIC_AUTH=user:mdp
set -uo pipefail
BASE="${1:-http://127.0.0.1:18510}"; WRITE="${2:-}"
ROOT=/opt/sonko
AUTH=(); [[ -n "${BASIC_AUTH:-}" ]] && AUTH=(-u "$BASIC_AUTH")
ADMIN_PASSWORD="${ADMIN_PASSWORD:-$(cat $ROOT/runtime/secrets/preprod-admin-password.txt 2>/dev/null)}"
pass=0; fail=0
ok()  { echo "PASS  $*"; pass=$((pass+1)); }
ko()  { echo "FAIL  $*"; fail=$((fail+1)); }
code(){ curl -sS "${AUTH[@]}" -o /dev/null -w '%{http_code}' "$@"; }
# Les secrets (Bearer) sont masqués dans le compte rendu
chk() { local exp=$1; shift; local c d; c=$(code "$@"); d=$(sed -E 's/Bearer [^ ]+/Bearer ***/g' <<<"$*"); [[ "$c" == "$exp" ]] && ok "$d -> $c" || ko "$d -> $c (attendu $exp)"; }

# 1. Pages (NL + EN), repli SPA, admin
for p in / /nl /nl/producten /nl/diensten /nl/over-sonko /nl/waarom-sonko /nl/werkwijze /nl/contact /nl/privacy /nl/cookies \
         /en /en/products /en/services /en/about /en/why-sonko /en/how-we-work /en/contact /en/privacy /en/cookies /admin /page-inexistante; do
  chk 200 "$BASE$p"
done
html=$(curl -sS "${AUTH[@]}" "$BASE/nl")
grep -q '/assets/index-' <<<"$html" && ok "index.html référence le bundle Vite" || ko "bundle absent de index.html"
js=$(grep -o '/assets/index-[^"]*\.js' <<<"$html" | head -1)
chk 200 "$BASE$js"
jsbody=$(curl -sS "${AUTH[@]}" "$BASE$js"); grep -q 'G-DFFQ1B356N' <<<"$jsbody" && ok "identifiant GA4 présent dans le bundle" || ko "GA4 absent du bundle"
curl -sSI "${AUTH[@]}" "$BASE$js" | grep -qi 'immutable' && ok "cache long sur /assets" || ko "cache /assets"

# 2. SEO et fichiers publics
for f in robots.txt sitemap.xml og-image.jpg favicon.ico favicon.svg site.webmanifest apple-touch-icon.png sonko-logo.png; do chk 200 "$BASE/$f"; done
curl -sS "${AUTH[@]}" "$BASE/robots.txt" | grep -q 'Sitemap: https://sonko.nl/sitemap.xml' && ok "robots.txt identique" || ko "robots.txt"
[[ $(curl -sS "${AUTH[@]}" "$BASE/sitemap.xml" | grep -c '<url>') == 18 ]] && ok "sitemap : 18 URL" || ko "sitemap"
curl -sSI "${AUTH[@]}" "$BASE/sitemap.xml" | grep -qi 'content-type: text/xml' && ok "sitemap en text/xml" || ko "type sitemap"

# 3. API
chk 200 "$BASE/api/healthz"
[[ "$(curl -sS "${AUTH[@]}" "$BASE/api/healthz")" == '{"status":"ok"}' ]] && ok "healthz = {status:ok}" || ko "healthz contenu"
chk 404 "$BASE/api/inexistant"
chk 401 "$BASE/api/rfq/leads"
chk 401 -H "Authorization: Bearer mauvais" "$BASE/api/rfq/leads"
chk 400 -X POST -H 'Content-Type: application/json' -d '{}' "$BASE/api/rfq"
chk 400 -X POST -H 'Content-Type: application/json' -d '{"language":"nl","company":"T","contactName":"T","email":"t@example.test","country":"NL","products":"Cola","consent":false}' "$BASE/api/rfq"

if [[ "$WRITE" == --write ]]; then
  # Une seule soumission réelle (la limite est de 5 / 10 min par IP)
  body='{"language":"en","company":"RECETTE-VPS (test)","contactName":"Test Migration","email":"recette@example.test","country":"NL","products":"Coca-Cola 33cl","estimatedQuantity":"1 pallet","message":"Test automatique de migration - ne pas traiter","consent":true}'
  r=$(curl -sS "${AUTH[@]}" -w ' %{http_code}' -X POST -H 'Content-Type: application/json' -H 'X-Forwarded-For: 198.51.100.7' -d "$body" "$BASE/api/rfq")
  [[ "$r" == *' 201' ]] && ok "POST /api/rfq -> 201 ($r)" || ko "POST /api/rfq -> $r"
  id=$(grep -o '"id":[0-9]*' <<<"$r" | cut -d: -f2)
  list=$(curl -sS "${AUTH[@]}" -H "Authorization: Bearer $ADMIN_PASSWORD" "$BASE/api/rfq/leads")
  grep -q "\"id\":$id" <<<"$list" && ok "admin : demande $id listée" || ko "admin : demande absente"
  c=$(code -X PATCH -H "Authorization: Bearer $ADMIN_PASSWORD" -H 'Content-Type: application/json' -d '{"submissionStatus":"in_progress"}' "$BASE/api/rfq/leads/$id")
  [[ "$c" == 200 ]] && ok "admin : changement de statut -> 200" || ko "admin : statut -> $c"
  chk 400 -X PATCH -H "Authorization: Bearer $ADMIN_PASSWORD" -H 'Content-Type: application/json' -d '{"submissionStatus":"bogus"}' "$BASE/api/rfq/leads/$id"
  chk 404 -X PATCH -H "Authorization: Bearer $ADMIN_PASSWORD" -H 'Content-Type: application/json' -d '{"submissionStatus":"completed"}' "$BASE/api/rfq/leads/999999"
  # Limitation : 5 / 10 min par IP (IP fictive dédiée)
  last=""; for i in 1 2 3 4 5 6; do last=$(code -X POST -H 'Content-Type: application/json' -H 'X-Forwarded-For: 203.0.113.99' -d '{}' "$BASE/api/rfq"); done
  [[ "$last" == 429 ]] && ok "limitation de débit : 6e requête -> 429" || ko "limitation de débit -> $last"
fi
echo "---- $pass PASS / $fail FAIL"
[[ $fail -eq 0 ]]
