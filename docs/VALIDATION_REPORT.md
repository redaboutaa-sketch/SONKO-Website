# Rapport de recette : préproduction SONKO sur le VPS Hostinger

- Date : 2026-12-12 (UTC)
- Version : branche `migration/hostinger`, images `sonko-*:ef6c8a7fc77a` (code applicatif identique à `main` `faa038d`)
- URL : https://sonko-preprod.76-13-44-177.sslip.io (basic auth) ; local : http://127.0.0.1:18510
- Données : base `sonko_preprod` vide au départ + 2 demandes de test (`RECETTE-VPS…`, adresses `@example.test`)
- Outils : `deploy/tests/smoke.sh`, Playwright (Chromium) en comparaison avec https://sonko.nl

| # | Contrôle | Résultat | Preuve |
|---|---|---|---|
| 1 | Build de production (typecheck + Vite + esbuild) | PASS | `build.sh` sans erreur (avertissement Vite bénin sur `tooltip.tsx`, également présent sur Replit) |
| 2 | Bundle identique au site Replit | PASS | 25/25 fichiers publics identiques (sha256), `index-JIBhM1Jo.js` / `index-Dl-Gjqfj.css` |
| 3 | Démarrage des services et healthchecks | PASS | `sonko-db`, `sonko-api-preprod`, `sonko-web-preprod` : `healthy` |
| 4 | HTTPS / certificat | PASS | Let's Encrypt (YR1), expiration 2027-03-12 ; HTTP → HTTPS 301 |
| 5 | Protection de la préproduction | PASS | 401 sans identifiants (site et API publique) ; `X-Robots-Tag: noindex, nofollow` |
| 6 | Navigation : 18 pages NL/EN + `/` + `/admin` + URL inconnue | PASS | 21 × HTTP 200 (repli SPA comme sur Replit) |
| 7 | Rendu et responsive (desktop 1440, tablette 768, mobile 390) | PASS | 27/27 combinaisons page × format identiques au site en ligne : hauteur, largeur, texte, liens, métadonnées SEO ; 0 erreur JS ; 0 image cassée |
| 8 | Traductions et liens/ancres | PASS | empreintes du texte et des liens identiques NL et EN (contrôle 7) |
| 9 | SEO : robots.txt, sitemap (18 URL, text/xml), canonical, hreflang, description, OG | PASS | `smoke.sh` + comparaison Playwright |
| 10 | Google Analytics | PASS | `G-DFFQ1B356N` présent dans le bundle ; 0 requête GA après refus des cookies |
| 11 | API `healthz`, 404 API, validations 400, consentement obligatoire | PASS | `smoke.sh` |
| 12 | Formulaire de contact (navigateur, NL) | PASS | POST /api/rfq 201, message de succès, demande n° 2 en base |
| 13 | E-mail de notification | PASS (désactivé) / BLOCKED (réel) | Préproduction : envoi volontairement désactivé (journal « skipping »). Envoi réel non testable sans clé Resend ; domaine sonko.nl sans DKIM Resend |
| 14 | Authentification admin | PASS | mauvais mot de passe refusé (401 / écran de connexion) ; bon mot de passe → liste |
| 15 | Gestion des prospects (liste, statut, erreurs) | PASS | PATCH 200, statut invalide 400, id inconnu 404 |
| 16 | Export CSV | PASS | `sonko-leads-2026-12-12.csv`, en-tête + 2 lignes |
| 17 | Limitation de débit | PASS | 429 à la 6e requête ; `X-Forwarded-For` falsifié ignoré (Traefik l'écrase) |
| 18 | Persistance après redémarrage complet | PASS | demandes et statuts conservés après `compose restart` |
| 19 | Sauvegarde / restauration | PASS | `backup.sh` + `restore-check.sh` : `RESTORE-CHECK OK` (1/1 ligne) |
| 20 | Sécurité des secrets | PASS | secrets en 600 dans `runtime/` (ignoré par Git), aucun secret dans le dépôt ; base non publiée, réseau interne sans Internet. Le mot de passe admin de préproduction, apparu une fois dans une sortie de test, a été changé et la sortie corrigée (masquage) |
| 21 | Absence de régression sur les autres applications | PASS | aucun service existant modifié ; Traefik non redémarré ; anomalies constatées antérieures à SONKO (`platform_beat`, `zenfixo-worker-1`, ACME `www.invalid`) |
| 22 | Migration des données de production | BLOCKED | `DATABASE_URL` de production Replit non fournie ; scripts prêts |
| 23 | Recette avec copie des vraies données | BLOCKED | dépend du point 22 |
| 24 | URL `validation.sonko.nl` | BLOCKED | enregistrement DNS chez Hostnet à créer par l'utilisateur |
| 25 | Tests automatisés du dépôt | N/A | le dépôt ne contient aucun test ; ajoutés : `deploy/tests/smoke.sh` (43 contrôles) |

Bilan : **22 PASS, 3 BLOCKED (accès), 0 FAIL**.

Ressources mesurées : sonko-db ≈ 37 Mo, API ≈ 33 Mo, web ≈ 7 Mo de RAM.
