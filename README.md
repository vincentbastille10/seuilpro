# SeuilPro

SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de franchise de TVA par surprise. À l'inscription, l'utilisateur sélectionne son type d'activité (prestations de services BIC, BNC, ventes de marchandises, activité mixte), ce qui détermine automatiquement les seuils applicables pour l'année fiscale en cours avec affichage du texte légal de référence. L'utilisateur saisit ses factures manuellement (date, montant HT, client) ou importe un CSV depuis son outil de facturation existant. Le tableau de bord central affiche la jauge de progression vers le seuil, le CA cumulé depuis le 1er janvier, la projection statistique de la date de dépassement si la tendance actuelle se poursuit, et le nombre de jours restants avant la fin d'exercice. Des alertes email sont envoyées automatiquement à 75% du seuil (avertissement préventif), 90% (liste de vérification des démarches à initier), et 95% (appel urgent à contacter un expert-comptable). Quand le seuil est effectivement dépassé, l'app affiche une checklist interactive des 7 étapes réglementaires : déclaration TVA, obtention du numéro de TVA intracommunautaire, mise à jour des mentions légales sur toutes les factures futures, information des clients récents, etc. L'historique multi-années permet de visualiser l'évolution du CA et d'anticiper les dépassements dès le milieu de l'année suivante. Modèle freemium : gratuit jusqu'à 12 factures saisies par an, puis 7 €/mois sans engagement.

## Débuter
1. `npm install`
2. `npm run dev`

## Architecture
- Framework : Next.js 14
- Langage : TypeScript
- Style : Standard CSS

Généré par Bootstrap Tauri V2 (mode Template-First).
