# TP Cypress — Automation Exercise

Projet de QA Automation centré sur l'inscription d'un utilisateur sur https://automationexercise.com/.

## Livrables

- User Story enrichie, règles métier, questions PO et critères d'acceptation : `docs/01-user-story-et-criteres.md`
- Trois cas de test pour Squash TM : `docs/02-cas-de-test-squash.md`
- Framework Cypress avec POM, fixtures, hooks et tags : `cypress/`
- Rapports Mochawesome et Allure : configuration dans `cypress.config.js`
- Pipeline CI/CD GitHub Actions : `.github/workflows/cypress.yml`

## Démarrage rapide

```bash
npm install
npx cypress verify
npm run cy:open
```

## Important avant l'exécution

Dans `cypress/fixtures/user.json`, remplacer `existingUser.email` par une adresse e-mail qui existe réellement sur le site. Le test de doublon ne peut pas réussir avec une adresse fictive.

Les sélecteurs sont fondés sur les éléments du parcours officiel « Register User » du site Automation Exercise. Une vérification dans le navigateur reste nécessaire avant de considérer la suite comme validée.

## Documentation

Consulter `docs/` pour le détail fonctionnel, les cas Squash TM, l'architecture et les commandes Git/CI.
