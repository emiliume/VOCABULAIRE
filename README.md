# CL – Connaissance de la Langue

Plateforme d’auto-formation et de préparation au concours de français, centrée sur la connaissance de la langue pour des apprenants de niveau B2 à C2.

## Version courante

- React + TypeScript + Vite
- Interface éditoriale responsive : ivoire, navy, burgundy et beige
- 9 spécialités : 6 en grammaire et 3 en vocabulaire
- 20 leçons avec objectifs, cours, tableaux contrastifs, exemples, pièges et fiches de révision
- 36 questions initiales couvrant les 10 formats d’exercice
- Correction expliquée, distracteurs analysés et lien vers la leçon correspondante
- Mode concours chronométré avec entraînement ciblé, mixte et simulation
- Flashcards avec mélange, filtres et cartes personnelles
- Carnet d’erreurs avec répétition espacée J+1, J+3, J+7, J+14 et J+30
- Tableau de bord, statistiques par spécialité, série de jours et objectif quotidien
- Banque de questions personnelles avec import JSON et export JSON/CSV
- Persistance locale avec localStorage ; aucune clé API exposée

## Architecture

- `src/data` : spécialités, leçons, questions et flashcards
- `src/lib` : notation, filtres, statistiques, répétition espacée et stockage
- `src/components` : navigation, rendu des questions et composants partagés
- `src/pages` : tableau de bord, leçons, exercices, concours, flashcards, erreurs, progression et paramètres

## Commandes

```bash
npm install
npm run dev
npm test
npm run build
```

## Limites assumées

Les données restent locales dans le navigateur. La simulation du mode concours est pédagogique et ne prétend pas reproduire la structure officielle de l’épreuve HSGQG. L’assistant IA nécessite un backend serveur pour protéger les clés API et n’est pas configuré dans cette version.
