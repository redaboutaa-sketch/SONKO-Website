# Sauvegarde et restauration

## Sauvegarde

```bash
deploy/scripts/backup.sh prod                 # daily (14 conservées)
deploy/scripts/backup.sh prod avant-intervention
```

Produit dans `runtime/backups/<env>/` (600) :
- `<horodatage>-<libellé>.dump` : `pg_dump -Fc --no-owner`
- `.sha256` : empreinte ; `.counts` : nombre de `leads` au moment de la sauvegarde

Automatisation (à installer **à la bascule**, après accord) :

```bash
install -m 644 deploy/scripts/cron.d-sonko-backup /etc/cron.d/sonko-backup
```

→ 03:25 (Europe/Paris) sauvegarde quotidienne, dimanche 04:40 test de restauration ; journal `/var/log/sonko-backup.log`.

### Copie hors VPS (recommandé)

Les sauvegardes restent sur le même disque que la base. Recommandation : copie quotidienne chiffrée hors VPS
(Hostinger Backups, stockage objet ou poste de l'utilisateur via `rsync`/`scp`). À décider par l'utilisateur (coût éventuel).

## Restauration

```bash
# 1. Dans une base neuve, pour vérifier ou consulter (n'affecte rien) :
deploy/scripts/restore.sh runtime/backups/prod/<fichier>.dump sonko_consultation

# 2. Remplacement de la production (l'ancienne base est RENOMMÉE, jamais supprimée) :
deploy/scripts/compose.sh --profile prod stop api-prod
deploy/scripts/restore.sh runtime/backups/prod/<fichier>.dump sonko_prod --replace
deploy/scripts/compose.sh --profile prod start api-prod
```

L'empreinte sha256 est vérifiée avant restauration.

## Test de restauration

```bash
deploy/scripts/restore-check.sh prod     # restaure la dernière sauvegarde dans sonko_restorecheck, compare, supprime
```

Validé le 2026-12-12 sur la préproduction : `RESTORE-CHECK OK`.

## Données Replit

Voir `docs/MIGRATION_REPLIT_HOSTINGER.md` (export en lecture seule + comparaison table par table).
