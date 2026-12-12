# Checklist générique : migration d'une application Replit vers le VPS Hostinger

Modèle réutilisable (tiré de SONKO et Maison Beauxlieux). Copier ce fichier dans le nouveau dépôt et cocher au fur et à mesure.
Ne cocher qu'avec une preuve (commande, sortie, capture).

## 0. Cadre
- [ ] Dépôt GitHub, branche source, répertoire `/opt/<app>`, session tmux `<app>`
- [ ] Préfixe unique pour conteneurs / réseaux / volumes : `<app>-`
- [ ] Règles : aucun prune Docker, ne pas toucher aux autres applications, ne pas redémarrer Traefik, pas de DNS / push / arrêt Replit sans accord

## 1. Audit du VPS (lecture seule)
- [ ] `docker ps`, `docker network ls`, `ss -tlnp` : conteneurs, réseaux, ports occupés
- [ ] Reverse proxy : Traefik partagé (`/opt/traefik`, réseau `traefik-public`, résolveur `letsencrypt`)
- [ ] Ressources : `free -h`, `df -h`, `uptime` (charge élevée → builds en `nice`/`ionice`)
- [ ] **Pools Docker épuisés** : choisir des sous-réseaux explicites libres en `10.248.x.0/24` (`docker network inspect` de tous les réseaux)
- [ ] Ports 127.0.0.1 libres et non réservés par une autre session (coordination entre sessions Claude)
- [ ] Verrou partagé : `flock /run/lock/vps-shared-infra.lock` pour builds et `compose up` routés
- [ ] Sauvegardes existantes (`/etc/cron.d`, `crontab -l`), conventions d'un projet déjà migré (ex. `/opt/maisonbeauxlieux`)
- [ ] Accès GitHub (`gh auth status`), état du dépôt local

## 2. Audit du code
- [ ] `.replit` (modules, déploiement, ports), `.replit-artifact/*.toml` (services, chemins, build, healthcheck), `replit.md`
- [ ] Runtime et gestionnaire de paquets (version Node, pnpm/npm, lockfile)
- [ ] Commandes de build et de démarrage, ports, préfixes de routes
- [ ] Base de données, ORM, migrations ou `push`, tables
- [ ] Authentification (Replit Auth ? sessions ? mot de passe partagé ?)
- [ ] E-mails (fournisseur, domaine vérifié ? DKIM/SPF/DMARC)
- [ ] Fichiers (App Storage / object storage ? uploads ?)
- [ ] Variables **lues au build** (`VITE_*`) : récupérer les valeurs depuis le bundle en ligne si elles sont publiques
- [ ] Tâches planifiées, webhooks (Stripe…), intégrations `@replit/*`
- [ ] Inventaire des secrets à demander

## 3. Fidélité
- [ ] Identifier le commit publié (en-tête `last-modified`, commits « Published your App »)
- [ ] Construire dans Docker et **comparer octet pour octet** les fichiers publics avec le site en ligne
- [ ] Reproduire le routage (statique, repli SPA, codes HTTP des URL inconnues, `/api`)

## 4. Préparation
- [ ] Branche `migration/hostinger`
- [ ] `Dockerfile` multi-stage (utilisateur non root, healthcheck), `.dockerignore`, `.gitignore` (`/runtime/`), `.env.example`
- [ ] `deploy/compose.yml` : base sur réseau `internal: true` sans port publié, API avec réseau de sortie si besoin, web sur `traefik-public`,
      `restart: unless-stopped`, journaux limités, `no-new-privileges`, `cap_drop`
- [ ] Préproduction : `Host(<app>-preprod.76-13-44-177.sslip.io)`, basic auth, `X-Robots-Tag: noindex` ; attention aux API qui utilisent déjà `Authorization`
- [ ] Production : profil `prod`, routeur Traefik désactivé jusqu'à la bascule
- [ ] Secrets générés dans `/opt/<app>/runtime/{env,secrets}` (700/600), jamais affichés
- [ ] Scripts : build, deploy (healthcheck + historique), rollback, backup, restore, restore-check, export source + vérification

## 5. Données
- [ ] Export **lecture seule** de la base Replit (pg_dump de la même version majeure)
- [ ] Restauration dans une base de recette + comparaison comptages / empreintes / séquences
- [ ] Fichiers / App Storage : inventaire, export, empreintes
- [ ] Plan de synchronisation finale (marge de séquences pour les écritures tardives sur Replit)

## 6. Préproduction et recette
- [ ] Déploiement, healthchecks, certificat
- [ ] Recette automatique (pages, SEO, API, formulaires, admin, CSV, limitation de débit)
- [ ] Comparaison Playwright desktop / tablette / mobile avec le site en ligne
- [ ] E-mails capturés ou désactivés (aucun envoi réel) ; refuser les cookies GA pendant les tests
- [ ] Persistance après redémarrage ; sauvegarde + restauration
- [ ] Aucun secret dans Git ni dans les sorties ; aucune régression sur les autres conteneurs
- [ ] `docs/VALIDATION_REPORT.md` PASS / FAIL / BLOCKED avec preuves

## 7. Bascule (accord explicite requis)
- [ ] TTL DNS abaissé à 300 s (J-2) ; relevé des DNS actuels (A, AAAA, CNAME, MX, TXT)
- [ ] Secrets de production en place ; test e-mail réel vers l'utilisateur
- [ ] Export final, import, vérification
- [ ] Démarrage prod non routée, recette locale
- [ ] Changement DNS (utilisateur), activation du routeur Traefik, certificats
- [ ] Contrôles post-bascule, cron de sauvegarde installé
- [ ] Synchronisation des écritures tardives Replit (J+2)

## 8. Stabilisation et clôture
- [ ] 14 jours sans incident ; sauvegardes et tests de restauration OK
- [ ] Accord d'arrêt de Replit ; archive du dernier export
- [ ] Nettoyage des éléments Replit dans un commit séparé (bundle toujours identique)
- [ ] Documentation : CLAUDE.md, README, ARCHITECTURE, DEPLOYMENT, OPERATIONS, BACKUP_RESTORE, ROLLBACK
- [ ] Push de la branche et fusion après validation de l'utilisateur
