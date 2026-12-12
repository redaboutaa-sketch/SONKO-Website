# Déploiement

Tous les chemins sont relatifs à `/opt/sonko`. Les scripts posent eux-mêmes le verrou partagé
`/run/lock/vps-shared-infra.lock` et construisent en basse priorité (`nice`/`ionice`).

## 1. Prérequis (une seule fois)

```bash
mkdir -p runtime/{env,secrets,backups} && chmod 700 runtime runtime/*
```

Fichiers attendus (600) :

| Fichier | Contenu |
|---|---|
| `runtime/env/db.env` | `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB=postgres` (superutilisateur local) |
| `runtime/env/preprod.env` | `DATABASE_URL` (sonko_preprod), `ADMIN_PASSWORD`, `LOG_LEVEL` — **sans** `EMAIL_PROVIDER_API_KEY` |
| `runtime/env/prod.env` | `DATABASE_URL` (sonko_prod), `ADMIN_PASSWORD`, `EMAIL_PROVIDER_API_KEY`, `CONTACT_TO_EMAIL`, `EMAIL_FROM`, `LOG_LEVEL` |
| `runtime/env/compose.env` | `APP_TAG`, `SONKO_PREPROD_RULE`, `SONKO_PREPROD_BASICAUTH` (entre apostrophes), `SONKO_PREPROD_LOCAL_PORT`, `SONKO_PROD_LOCAL_PORT`, `SONKO_PROD_TRAEFIK` |
| `runtime/secrets/db-roles.txt` | `sonko_preprod <mdp>` et `sonko_prod <mdp>` (un rôle par ligne) |
| `runtime/secrets/preprod-basic-auth.txt` | identifiants de la préproduction |
| `runtime/secrets/preprod-admin-password.txt` | mot de passe `/admin` de la préproduction |

Empreinte basic auth : `openssl passwd -apr1 '<mdp>'` → `SONKO_PREPROD_BASICAUTH='sonko:<empreinte>'`.

## 2. Construire

```bash
git status                       # l'arbre doit être propre
TAG=$(deploy/scripts/build.sh | tail -1)
```

Produit `sonko-api:$TAG`, `sonko-web:$TAG`, `sonko-tools:$TAG`. Le build exécute le typecheck complet.
`VITE_GA_MEASUREMENT_ID` est figé dans le bundle au build (défaut : identifiant GA4 actuel du site).

## 3. Base de données

```bash
deploy/scripts/db-init.sh                 # démarre sonko-db, crée rôles et bases (idempotent)
deploy/scripts/db-schema-push.sh preprod  # schéma Drizzle sur une base VIDE (jamais en prod)
```

En production, le schéma et les données viennent de l'export Replit (voir MIGRATION_REPLIT_HOSTINGER.md).

## 4. Déployer

```bash
deploy/scripts/deploy.sh "$TAG" preprod
deploy/tests/smoke.sh                                   # 43 contrôles en local
BASIC_AUTH='sonko:<mdp>' deploy/tests/smoke.sh https://sonko-preprod.76-13-44-177.sslip.io
```

`deploy.sh` attend que les conteneurs soient `healthy`, sinon il remet l'ancien tag dans `compose.env` et échoue.
Chaque déploiement est tracé dans `runtime/deploy-history.log` (sert au retour arrière).

En production (`deploy.sh "$TAG" prod`), une sauvegarde `pre-deploy-<tag>` est prise avant tout changement.

## 5. Changer l'URL de préproduction

Quand `validation.sonko.nl` pointe vers 76.13.44.177 (enregistrement A chez Hostnet) :

```bash
# runtime/env/compose.env
SONKO_PREPROD_RULE=Host(`sonko-preprod.76-13-44-177.sslip.io`) || Host(`validation.sonko.nl`)
deploy/scripts/deploy.sh "$(grep ^APP_TAG= runtime/env/compose.env | cut -d= -f2)" preprod
```

N'ajoutez le nom qu'**après** la propagation DNS, sinon Let's Encrypt enregistre des échecs (limite de 5 échecs/heure).
`sonko.nl` envoie un HSTS `includeSubDomains` : le sous-domaine doit avoir un certificat valide (c'est le cas via Traefik).

## 6. Mise à jour du code

1. Modifier sur une branche, committer.
2. `build.sh` → `deploy.sh <tag> preprod` → `smoke.sh` → validation.
3. `deploy.sh <tag> prod` → `smoke.sh http://127.0.0.1:18511` (lecture seule, sans `--write`).
