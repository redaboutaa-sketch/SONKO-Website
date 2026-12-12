# CLAUDE.md — SONKO Website (VPS Hostinger)

Site B2B bilingue NL/EN de SONKO (négoce de soft drinks A-brands, Amsterdam) : vitrine + formulaire de demande de devis (RFQ)
+ boîte de réception des prospects (`/admin`). Migré de Replit vers le VPS Hostinger (session tmux `sonko`, dépôt `/opt/sonko`).

## Règles impératives
- Le VPS héberge ~100 conteneurs d'autres clients : ne jamais toucher à un conteneur, réseau, volume ou fichier qui n'est pas préfixé `sonko`.
  Pas de `docker system/image/volume/network prune`, pas de redémarrage de Traefik, pas de modification de `/opt/traefik`.
- Secrets uniquement dans `/opt/sonko/runtime/` (700/600, ignoré par Git). Ne jamais les afficher, committer ni copier dans un rapport.
- Ne jamais pousser sur GitHub, fusionner dans `main`, modifier un DNS ou arrêter Replit sans accord explicite de l'utilisateur.
- La migration ne doit pas changer le site : toute modification du frontend doit garder un rendu identique sauf demande explicite.
- Builds et `compose up` de services routés : sous verrou partagé `flock /run/lock/vps-shared-infra.lock` (déjà fait par les scripts), en `nice`.
- La préproduction n'envoie aucun e-mail (pas de `EMAIL_PROVIDER_API_KEY`). Pour tester en préproduction, refuser les cookies (sinon GA4 de production reçoit les visites).

## Commandes
- Construire : `deploy/scripts/build.sh` (arbre Git propre ; tag = sha court) → `sonko-{api,web,tools}:<tag>`
- Déployer : `deploy/scripts/deploy.sh <tag> preprod|prod` ; retour arrière : `deploy/scripts/rollback.sh preprod|prod [tag]`
- Recette : `deploy/tests/smoke.sh [url] [--write]` (préproduction locale : http://127.0.0.1:18510)
- Compose : `deploy/scripts/compose.sh ps|logs -f api-preprod|...`
- Sauvegarde / restauration : `deploy/scripts/backup.sh`, `restore.sh`, `restore-check.sh`
- Développement (hors Docker) : `pnpm install`, `pnpm run typecheck`, `pnpm run build`

## Repères
- Frontend : `artifacts/sonko-website` (React 19 + Vite 7 + Tailwind 4 + wouter) ; textes dans `src/i18n/translations.ts`
- API : `artifacts/api-server` (Express 5, bundle esbuild) ; routes `/api/healthz`, `POST /api/rfq`, `GET|PATCH /api/rfq/leads` (Bearer `ADMIN_PASSWORD`)
- Base : PostgreSQL 16 (`sonko-db`), table unique `leads`, schéma Drizzle `lib/db/src/schema/leads.ts`
- Contrat API : `lib/api-spec/openapi.yaml` → Orval génère `lib/api-zod` et `lib/api-client-react`
- `VITE_GA_MEASUREMENT_ID` est lu **au build** (défaut dans `deploy/scripts/lib.sh`)
- Documentation : `docs/` (ARCHITECTURE, DEPLOYMENT, OPERATIONS, BACKUP_RESTORE, ROLLBACK, MIGRATION_REPLIT_HOSTINGER, VALIDATION_REPORT)
- Fichiers Replit (`.replit`, `replit.md`, `.replit-artifact/`, plugins `@replit/*`) conservés tant que Replit sert de retour arrière.
