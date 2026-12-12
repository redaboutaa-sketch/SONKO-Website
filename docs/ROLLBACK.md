# Retour arrière

## A. Version applicative (VPS)

```bash
deploy/scripts/rollback.sh prod            # tag précédent d'après runtime/deploy-history.log
deploy/scripts/rollback.sh prod <tag>      # ou un tag précis (docker images sonko-web)
```

Les images précédentes restent présentes localement. Ne pas les supprimer avant 2 déploiements réussis.

## B. Données (VPS)

Avant chaque déploiement de production, `deploy.sh` prend une sauvegarde `pre-deploy-<tag>`.
Restauration : `docs/BACKUP_RESTORE.md` (`restore.sh ... sonko_prod --replace`, l'ancienne base est conservée sous un autre nom).

## C. Retour vers Replit (pendant la période de stabilisation)

Replit reste intact (code, base, déploiement) jusqu'à son arrêt définitif, validé par l'utilisateur.

1. Chez Hostnet : remettre `sonko.nl A 34.111.179.208` (et `www` CNAME `sonko.nl` inchangé).
   TTL abaissé à 300 s avant la bascule → retour effectif en ~5 min.
2. Les demandes reçues sur le VPS depuis la bascule doivent être reportées sur Replit :
   ```bash
   docker exec sonko-db psql -U sonko_admin -d sonko_prod -c "\copy (select * from leads where id > <dernier_id_replit> order by id) to stdout with csv header" > runtime/backups/leads-a-reporter.csv
   ```
   puis réinsertion dans la base Replit (ou export CSV depuis `/admin` transmis à l'équipe commerciale).
3. `SONKO_PROD_TRAEFIK=false` dans `compose.env`, puis `deploy/scripts/compose.sh --profile prod up -d web-prod` (le VPS ne répond plus pour sonko.nl).

## D. Critères de déclenchement

- Site inaccessible ou erreurs 5xx persistantes plus de 10 minutes sans correctif évident.
- Formulaire de devis en échec (aucune demande enregistrée).
- Écart de données constaté après bascule.
