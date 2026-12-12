# SONKO Website

Site B2B bilingue (néerlandais / anglais) de **SONKO**, négociant international de soft drinks A-brands basé à Amsterdam.
Objectif : convertir les visiteurs en prospects via le formulaire de demande de devis (RFQ), consultables dans `/admin`.

- Production actuelle : https://sonko.nl (Replit, jusqu'à la bascule)
- Cible : VPS Hostinger, conteneurs Docker derrière le Traefik partagé
- Préproduction : https://sonko-preprod.76-13-44-177.sslip.io (mot de passe, non indexée)

## Pile technique

| Élément | Choix |
|---|---|
| Monorepo | pnpm workspaces (Node.js 24, TypeScript 5.9) |
| Frontend | React 19, Vite 7, Tailwind CSS 4, Framer Motion, wouter, TanStack Query |
| API | Express 5, pino, bundle esbuild (`dist/index.mjs`) |
| Base | PostgreSQL 16 + Drizzle ORM (table `leads`) |
| E-mail | Resend (facultatif, `EMAIL_PROVIDER_API_KEY`) |
| Contrat API | OpenAPI (`lib/api-spec`) → Orval (`lib/api-zod`, `lib/api-client-react`) |
| Hébergement | Docker Compose (`deploy/compose.yml`), nginx (statique + relais `/api`), Traefik + Let's Encrypt |

## Démarrage rapide (VPS)

```bash
cd /opt/sonko
TAG=$(deploy/scripts/build.sh | tail -1)     # construit sonko-api / sonko-web / sonko-tools
deploy/scripts/deploy.sh "$TAG" preprod      # déploie et attend les healthchecks
deploy/tests/smoke.sh                         # recette automatique (43 contrôles)
```

## Développement local

```bash
pnpm install
pnpm run typecheck
DATABASE_URL=postgres://... PORT=8080 pnpm --filter @workspace/api-server run dev
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/sonko-website run dev
```

## Variables d'environnement

Voir [`.env.example`](.env.example). Sur le VPS, les valeurs réelles sont dans `/opt/sonko/runtime/env/` (jamais dans Git).

## Documentation

- [CLAUDE.md](CLAUDE.md) : règles de maintenance pour Claude Code
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [docs/OPERATIONS.md](docs/OPERATIONS.md)
- [docs/BACKUP_RESTORE.md](docs/BACKUP_RESTORE.md)
- [docs/ROLLBACK.md](docs/ROLLBACK.md)
- [docs/MIGRATION_REPLIT_HOSTINGER.md](docs/MIGRATION_REPLIT_HOSTINGER.md)
- [docs/VALIDATION_REPORT.md](docs/VALIDATION_REPORT.md)
- [docs/MIGRATION_CHECKLIST_TEMPLATE.md](docs/MIGRATION_CHECKLIST_TEMPLATE.md) : checklist générique pour les prochaines migrations Replit
- Historique Replit : [replit.md](replit.md), design : [handoff/](handoff/), SEO : [docs/SEO_IMPLEMENTATION.md](docs/SEO_IMPLEMENTATION.md)
