# Migration SONKO : Replit → VPS Hostinger

État au 2026-12-12 : **préproduction opérationnelle et validée** ; données de production et bascule en attente
des accès et accords listés en fin de document.

## 1. Inventaire de l'application

| Élément | Constat |
|---|---|
| Version en ligne | `main` = `faa038d` (publication Replit du 29/07/2026 10:55 UTC, `last-modified` identique) |
| Monorepo | pnpm 10 workspaces, lockfile v9, `minimumReleaseAge` 1440 min |
| Runtime | Node.js 24 (`.replit` : `nodejs-24`) |
| Frontend | React 19 + Vite 7 + Tailwind 4, wouter, framer-motion ; build statique `artifacts/sonko-website/dist/public` |
| Backend | Express 5 (`artifacts/api-server`), bundle esbuild ESM `dist/index.mjs`, port 8080, préfixe `/api` |
| API | `GET /api/healthz`, `POST /api/rfq`, `GET /api/rfq/leads`, `PATCH /api/rfq/leads/:id` |
| Base | PostgreSQL (fournie par Replit), Drizzle ORM, **une table `leads`**, schéma appliqué par `drizzle-kit push` (pas de migrations versionnées) |
| Authentification | Aucune pour le public ; `/admin` protégé par un mot de passe partagé (`ADMIN_PASSWORD`, en-tête Bearer, stocké en `sessionStorage`) |
| Admin | Liste, filtres par statut, changement de statut, export CSV côté navigateur |
| Prospects | Enregistrés en base avant l'envoi d'e-mail ; limitation 5 requêtes / 10 min / IP (mémoire) |
| E-mails | Resend (`EMAIL_PROVIDER_API_KEY`, `CONTACT_TO_EMAIL` défaut ben@sonko.nl, `EMAIL_FROM` défaut noreply@sonko.nl) |
| Fichiers | Aucun upload ; images incluses dans le bundle (`attached_assets/` via l'alias `@assets`) ; pas d'App Storage |
| Langues | NL (défaut, `/` → `/nl`) et EN, 9 pages chacune, traductions dans `src/i18n/translations.ts` |
| Analytics | GA4 `G-DFFQ1B356N` via `VITE_GA_MEASUREMENT_ID` (**au build**), consentement cookies, bloqué sur localhost/*.replit.* |
| SEO | `robots.txt`, `sitemap.xml` (18 URL, hreflang), métadonnées par page (composant `SEO.tsx`), OG image, favicons |
| Tâches planifiées / webhooks | Aucun |
| Routage | Toute URL inconnue renvoie `index.html` en **200** (404 rendue côté client) : comportement conservé |

## 2. Dépendances Replit

| Dépendance | Rôle | Traitement |
|---|---|---|
| Hébergement Autoscale + routeur par chemin | sert `/api` et le statique | remplacé par nginx (`sonko-web`) + Traefik |
| PostgreSQL Replit (`DATABASE_URL`) | données `leads` | remplacé par `sonko-db` (PG 16) ; **export à faire** |
| Secrets Replit | `ADMIN_PASSWORD`, Resend, GA | remplacés par `runtime/env/*.env` ; valeurs de production **à fournir** |
| `.replit`, `.replit-artifact/*.toml`, `replit.md`, `scripts/post-merge.sh` | configuration Replit | conservés (Replit reste le retour arrière), sans effet sur le VPS |
| `@replit/vite-plugin-runtime-error-modal` | overlay d'erreurs en dev | conservé : paquet npm public, sans effet sur le bundle de production (bundle identique) |
| `@replit/vite-plugin-cartographer`, `dev-banner` | outils Replit en dev | inactifs hors Replit (`REPL_ID` absent) |
| `@replit/connectors-sdk` (package.json racine) | non utilisé dans le code | conservé pour ne pas modifier le lockfile ; à retirer après l'arrêt de Replit |
| Domaines `*.replit.*` exclus de GA | code `analytics.ts` | sans effet sur le VPS |

Retrait des éléments Replit : prévu **après** l'arrêt définitif de Replit, dans un commit séparé, avec contrôle que le bundle reste identique.

## 3. Ce qui a été fait

1. Audit VPS : Traefik v3.7 partagé (Docker + fichiers, Let's Encrypt TLS-ALPN), ~100 conteneurs, conventions reprises de `maisonbeauxlieux`
   (préprod `*.76-13-44-177.sslip.io`, basic auth, noindex, base sur réseau interne, secrets hors Git).
2. Branche `migration/hostinger` ; Dockerfile multi-stage, `deploy/compose.yml`, nginx, scripts, documentation.
3. Build Docker **identique octet pour octet** au site Replit (25/25 fichiers publics, même empreinte JS/CSS).
4. Préproduction déployée et recettée (voir `docs/VALIDATION_REPORT.md`).
5. Pools d'adresses Docker épuisés sur le VPS : sous-réseaux explicites 10.248.100-101.0/24 (le dernier pool par défaut, pris un instant, a été rendu).

## 4. Migration des données

Base de production Replit : **non accessible** à ce stade (`DATABASE_URL` de production non fournie).

Procédure prête :

```bash
# a) Déposer l'URL (jamais dans le chat ni en argument) :
install -m 600 /dev/null runtime/secrets/replit-prod.url && nano runtime/secrets/replit-prod.url
# b) Export lecture seule (transaction READ ONLY, pg_dump de même version majeure que la source)
deploy/migration/replit-export.sh recette
# c) Import dans une base de recette + comparaison table par table (comptage + empreinte md5 + séquences)
deploy/migration/import-and-verify.sh runtime/backups/replit/<horodatage>-recette.dump sonko_recette
```

## 5. Plan de bascule (à exécuter uniquement après accord explicite)

### Préparation (J-2)
- [ ] Hostnet : abaisser le TTL de `sonko.nl A` à 300 s (actuellement plusieurs heures).
- [ ] Fournir les secrets de production (section 7) dans `runtime/env/prod.env`.
- [ ] Vérifier/configurer le domaine d'envoi Resend (aucun DKIM Resend trouvé pour sonko.nl, DMARC `p=reject`).
- [ ] Recette avec une copie réelle des données (`sonko_recette`).

### Jour J (fenêtre conseillée : soir ou week-end, ~30 min, sans coupure attendue hors ~30 s de certificat)
1. `deploy/migration/replit-export.sh final` puis `import-and-verify.sh <final.dump> sonko_prod --replace` → doit afficher `VERIFICATION OK`.
2. Réserver une marge d'identifiants pour les demandes qui arriveraient encore sur Replit pendant la propagation DNS :
   `docker exec sonko-db psql -U sonko_admin -d sonko_prod -c "select setval('leads_id_seq', (select coalesce(max(id),0)+1000 from leads))"`
3. `deploy/scripts/deploy.sh <tag> prod` (`SONKO_PROD_TRAEFIK=false`), puis `deploy/tests/smoke.sh http://127.0.0.1:18511` (sans `--write`).
4. Test e-mail réel de bout en bout, vers une adresse de l'utilisateur (accord requis).
5. **Utilisateur** : Hostnet `sonko.nl A` → `76.13.44.177` (AAAA `2a02:4780:7:f4ca::1` facultatif). `www` reste un CNAME vers `sonko.nl`. MX, SPF, DMARC, TXT inchangés.
6. Dès que `dig @ns01.hostnet.nl sonko.nl` renvoie la nouvelle IP : `SONKO_PROD_TRAEFIK=true` dans `compose.env` puis `deploy.sh <tag> prod`
   → Traefik obtient les certificats `sonko.nl` et `www.sonko.nl` (TLS-ALPN, quelques secondes).
7. Contrôles : `curl -sI https://sonko.nl/nl`, `https://www.sonko.nl/en/products` → 301, `smoke.sh https://sonko.nl`, formulaire réel, `/admin`, GA4 Realtime.
8. Installer la sauvegarde quotidienne : `install -m 644 deploy/scripts/cron.d-sonko-backup /etc/cron.d/sonko-backup`.

### Après bascule
- J+2 : nouvel export Replit ; reporter dans `sonko_prod` les demandes Replit dont `id` > dernier id importé (marge de 1000 réservée, pas de collision).
- J+14 : période de stabilisation terminée si aucun incident ; décision d'arrêt de Replit.

### Conditions d'arrêt de Replit
- 14 jours sans incident ; sauvegardes quotidiennes et test de restauration hebdomadaire OK.
- Plus aucune demande enregistrée sur Replit depuis 7 jours (export de contrôle).
- Dernier export Replit archivé (`runtime/backups/replit/`) et, si souhaité, copie hors VPS.
- Accord écrit de l'utilisateur. Supprimer ensuite le TXT `replit-verify` chez Hostnet (facultatif).

## 6. Retour arrière

Voir `docs/ROLLBACK.md` (DNS vers 34.111.179.208 tant que Replit n'est pas arrêté).

## 7. Éléments à fournir

| Élément | Usage | Où le déposer |
|---|---|---|
| `DATABASE_URL` de **production** Replit (onglet Database / Secrets du déploiement) | export des demandes | `runtime/secrets/replit-prod.url` (600) |
| `ADMIN_PASSWORD` (actuel ou nouveau) | `/admin` en production | `runtime/env/prod.env` |
| `EMAIL_PROVIDER_API_KEY` (Resend) | notifications | `runtime/env/prod.env` |
| `CONTACT_TO_EMAIL`, `EMAIL_FROM` (si différents des défauts) | notifications | `runtime/env/prod.env` |
| Confirmation de l'état Resend (domaine vérifié ?) | délivrabilité | — |
| Accès DNS Hostnet (action utilisateur) | TTL, A, `validation` | — |
