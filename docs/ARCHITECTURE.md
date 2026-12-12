# Architecture

## Architecture initiale (Replit)

```
Internet ─► Google Frontend (Replit Autoscale, 34.111.179.208)
              ├── /api/*  ─► service "API Server" (node dist/index.mjs, port 8080)
              └── /*      ─► service statique (dist/public, réécriture /* -> /index.html)
            API ─► PostgreSQL géré par Replit (DATABASE_URL)
            API ─► Resend (e-mails de notification RFQ)
DNS : Hostnet (ns01/ns02.hostnet.nl) ; MX Hostnet ; www.sonko.nl sans certificat valide
```

## Architecture cible (VPS Hostinger 76.13.44.177)

```
Internet :443 ─► traefik (partagé, Let's Encrypt TLS-ALPN, réseau traefik-public)
                   │  Host(sonko.nl)            -> sonko-web-prod     (HSTS 2 ans)
                   │  Host(www.sonko.nl)        -> 301 vers https://sonko.nl/...
                   │  Host(sonko-preprod…)      -> sonko-web-preprod  (basic auth + X-Robots-Tag noindex)
                   │     └ PathPrefix(/api/rfq/leads) sans basic auth (Bearer ADMIN_PASSWORD)
                   ▼
   sonko-web-*  (nginx non privilégié :8080)  — fichiers statiques Vite, repli SPA 200, /api/* relayé
        │ réseau sonko-internal (10.248.100.0/24, internal: true, sans Internet)
        ▼
   sonko-api-*  (Node 24, Express, :8080, lecture seule, cap_drop ALL) ── sonko-egress (10.248.101.0/24) ─► api.resend.com
        │
        ▼
   sonko-db     (postgres:16-alpine, volume sonko_pgdata, jamais publié)
                  bases : sonko_prod (rôle sonko_prod), sonko_preprod (rôle sonko_preprod)
```

### Conteneurs

| Conteneur | Image | Réseaux | Port hôte |
|---|---|---|---|
| sonko-db | postgres:16-alpine | sonko-internal | aucun |
| sonko-api-preprod | sonko-api:&lt;tag&gt; | sonko-internal, sonko-egress | aucun |
| sonko-web-preprod | sonko-web:&lt;tag&gt; | sonko-internal, traefik-public | 127.0.0.1:18510 |
| sonko-api-prod (profil prod) | sonko-api:&lt;tag&gt; | sonko-internal, sonko-egress | aucun |
| sonko-web-prod (profil prod) | sonko-web:&lt;tag&gt; | sonko-internal, traefik-public | 127.0.0.1:18511 |

Les ports 127.0.0.1 servent uniquement aux tests locaux / tunnels SSH. Plages réservées par d'autres projets :
18520-18529 (JCD Serrurerie), 18530-18531 (Expresso Pizza Lille).

### Sous-réseaux

Les pools d'adresses Docker par défaut du VPS sont **épuisés** : chaque réseau doit avoir un sous-réseau explicite.
Convention : `10.248.x.0/24`. SONKO : 100 (internal) et 101 (egress). Réservés par d'autres projets : 102-103 (epl), 104-105 (JCD).

### Images

`Dockerfile` multi-stage :
- `deps` : `pnpm install --frozen-lockfile` (pnpm 10.33.0, Node 24 comme `.replit`)
- `build` : typecheck complet, build Vite (`BASE_PATH=/`, `VITE_GA_MEASUREMENT_ID`), build esbuild de l'API
- `api` : Node 24 slim + `dist/` seul (le bundle esbuild embarque toutes les dépendances), utilisateur `node`
- `web` : `nginxinc/nginx-unprivileged:1.27-alpine` + `dist/public` + modèle `deploy/nginx/default.conf.template`
- `tools` : espace de travail complet (drizzle-kit) pour les opérations ponctuelles

Le build Docker produit un bundle **identique octet pour octet** à celui servi par Replit (vérifié sur les 25 fichiers publics).

### Données

- Table unique `leads` (demandes de devis). Pas de stockage de fichiers : les images sont dans le bundle (`attached_assets/` importés par Vite).
- Pas de Replit Auth, pas d'App Storage, pas de tâche planifiée, pas de webhook.
- Limitation de débit RFQ en mémoire (5 / 10 min / IP), remise à zéro à chaque redémarrage de l'API (comme sur Replit).
- L'IP client vient du premier élément de `X-Forwarded-For` ; Traefik écrase cet en-tête (en-têtes entrants non approuvés), il n'est donc pas falsifiable.

### Sécurité

- Secrets dans `/opt/sonko/runtime/{env,secrets}` (700/600, `.gitignore`).
- Base sans port publié, sur un réseau `internal` sans accès Internet.
- API : `read_only`, `cap_drop: ALL`, `no-new-privileges`, utilisateur non root.
- Préproduction : basic auth Traefik + `X-Robots-Tag: noindex, nofollow` ; seule l'API admin (protégée par son propre mot de passe) est exemptée du basic auth, car l'interface envoie un en-tête `Authorization: Bearer`.
- Journaux Docker limités (5 × 10 Mo par conteneur).
