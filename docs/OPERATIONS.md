# Exploitation

## État et journaux

```bash
deploy/scripts/compose.sh ps
deploy/scripts/compose.sh --profile prod ps
docker logs --since 1h sonko-api-prod          # JSON pino ; les en-têtes Authorization/Cookie sont masqués
docker logs --since 1h sonko-web-prod          # accès nginx (IP client réelle)
docker stats --no-stream sonko-db sonko-api-prod sonko-web-prod
```

Santé : `curl -s http://127.0.0.1:18511/api/healthz` → `{"status":"ok"}` (prod) ; 18510 pour la préproduction.

## Prospects (demandes de devis)

- Interface : `https://sonko.nl/admin` (mot de passe `ADMIN_PASSWORD` de `runtime/env/prod.env`).
- Export CSV : bouton « Export CSV » (généré dans le navigateur).
- Requête directe (lecture) :
  ```bash
  docker exec sonko-db psql -U sonko_admin -d sonko_prod -c "select id, created_at, company, submission_status from leads order by id desc limit 20"
  ```
- Les demandes sont enregistrées **avant** l'envoi de l'e-mail : une panne Resend ne perd aucune demande
  (journal : `Failed to send RFQ email notification`).

## E-mails

- Production : Resend (`EMAIL_PROVIDER_API_KEY`), destinataire `CONTACT_TO_EMAIL` (défaut ben@sonko.nl), expéditeur `EMAIL_FROM` (défaut noreply@sonko.nl).
- Préproduction : aucune clé → aucun envoi (journal `EMAIL_PROVIDER_API_KEY not set — skipping email notification`).

## Google Analytics

- GA4 `G-DFFQ1B356N`, chargé seulement après acceptation des cookies, jamais sur localhost / *.replit.*.
- **Attention** : la préproduction n'est pas exclue par le code. Lors des tests, cliquer « Alleen noodzakelijke / Essential only ».

## Rotation d'un secret

1. Modifier la valeur dans `runtime/env/<env>.env` (jamais en ligne de commande visible ni dans le chat).
2. `deploy/scripts/compose.sh [--profile prod] up -d --force-recreate --no-deps api-<env>`.
3. Mot de passe de base : `ALTER ROLE sonko_prod PASSWORD '...'` via `docker exec -it sonko-db psql -U sonko_admin -d postgres`, puis mettre à jour `DATABASE_URL` et `runtime/secrets/db-roles.txt`.

## Redémarrages

- Politique `unless-stopped` : tout redémarre avec Docker.
- Redémarrer l'API remet à zéro la limitation de débit en mémoire (comportement identique à Replit).

## Ce qu'il ne faut pas faire

- `docker system prune`, `docker volume prune`, `docker network prune` : interdit (VPS partagé).
- Supprimer le volume `sonko_pgdata` ou `runtime/`.
- Redémarrer ou reconfigurer Traefik.
- Créer un réseau Docker sans sous-réseau explicite (pools épuisés).

## Problèmes connus du VPS (hors SONKO, constatés le 2026-12-12)

- `platform_beat` redémarre en boucle depuis le 22/11 (25 000+ redémarrages).
- `zenfixo-worker-1` est `unhealthy` depuis le 24/11.
- Traefik journalise des échecs ACME pour `www.invalid` (conteneur `tfn-academy-web-1`).
- Swap de 2 Go plein, charge parfois > 30 : builds en basse priorité.
