# Mini-Site Entreprise Fictive — Projet GIT

## Stratégie de branchement

- `main` : branche finale stable (code validé)
- `dev` : branche d'intégration globale
- `feature/html-structure` : structure HTML des pages
- `feature/css-theme` : charte graphique CSS
- `feature/js-interactions` : interactions dynamiques JS
- `test/frontend` : tests d'intégration

## Flux de travail

feature/* → test/* → dev → main

## Étapes suivies

1. Initialisation du dépôt sur main
2. Création de la branche dev
3. Développement des features individuellement
4. Fusion dans test/frontend
5. Fusion dans dev
6. Fusion finale dans main

## Commandes Git utilisées

- git init
- git branch / git checkout / git switch
- git add / git commit
- git merge
- git log / git status
- git push / git pull
