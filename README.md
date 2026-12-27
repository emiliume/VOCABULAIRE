# CL – Connaissance de la Langue

Plateforme d'auto-formation et de préparation au concours de français, centrée sur la connaissance de la langue pour des apprenants de niveau B2 à C2.

## Architecture cible

- React + TypeScript + Vite
- CSS éditorial responsive, sans dépendance de interface externe
- Persistance locale avec localStorage
- Données de cours, vocabulaire et questions structurées dans `src/data`
- Logique d'exercice, de progression et de répétition espacée isolée dans `src/lib` pour permettre les tests

## Pages

- Tableau de bord
- Grammaire
- Vocabulaire
- Exercices
- Mode concours
- Flashcards
- Carnet d'erreurs
- Progression
- Paramètres

## Phases

1. Core Learning : tableau de bord, sept thèmes, leçons et banque de questions initiale.
2. Practice : types d'exercices, correction expliquée et mode concours.
3. Personalization : flashcards, carnet d'erreurs, répétition espacée et statistiques.
4. AI Integration : assistant professeur, uniquement avec une clé API côté serveur.

## Commandes

```bash
npm install
npm run dev
npm test
npm run build
```

Les données restent locales dans le navigateur. Aucun compte ou service distant n'est requis pour la version core.
