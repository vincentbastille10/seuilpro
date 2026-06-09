import React from 'react';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: "SeuilPro — SeuilPro est une application web de pilotage fiscal pour aut",
  description: "SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de…",
  url: 'http://localhost:3000',
};

export default function DashboardPage() {
  return (
    <main>
      

      <section className="hero">
        <div className="container">
          <h1>SeuilPro</h1>
          <p className="subtitle">SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de franchise de TVA par surprise. À l'inscription, l'utilisateur sélectionne son type d'activité (prestations de services BIC, BNC, ventes de marchandises, activité mixte), ce qui détermine automatiquement les seuils applicables pour l'année fiscale en cours avec affichage du texte légal de référence. L'utilisateur saisit ses factures manuellement (date, montant HT, client) ou importe un CSV depuis son outil de facturation existant. Le tableau de bord central affiche la jauge de progression vers le seuil, le CA cumulé depuis le 1er janvier, la projection statistique de la date de dépassement si la tendance actuelle se poursuit, et le nombre de jours restants avant la fin d'exercice. Des alertes email sont envoyées automatiquement à 75% du seuil (avertissement préventif), 90% (liste de vérification des démarches à initier), et 95% (appel urgent à contacter un expert-comptable). Quand le seuil est effectivement dépassé, l'app affiche une checklist interactive des 7 étapes réglementaires : déclaration TVA, obtention du numéro de TVA intracommunautaire, mise à jour des mentions légales sur toutes les factures futures, information des clients récents, etc. L'historique multi-années permet de visualiser l'évolution du CA et d'anticiper les dépassements dès le milieu de l'année suivante. Modèle freemium : gratuit jusqu'à 12 factures saisies par an, puis 7 €/mois sans engagement.</p>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <h2>Tableau de bord SeuilPro</h2>
          <div className="grid">
            <div className="card"><h3>Rapide à mettre en place</h3><p className="price">128</p><p>Démarrez en quelques minutes, sans configuration complexe.</p></div>
            <div className="card"><h3>Fiable au quotidien</h3><p className="price">94%</p><p>Une base solide pensée pour durer et évoluer avec vous.</p></div>
            <div className="card"><h3>Pensé pour vous</h3><p className="price">29€ / mois</p><p>Une expérience claire, centrée sur l'essentiel.</p></div>
          </div>
        </div>
      </section>

      <section id="cta" className="final-cta">
        <div className="container">
          <h2>SeuilPro</h2>
          <p>SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de franchise de TVA par surprise. À l'inscription, l'utilisateur sélectionne son type d'activité (prestations de services BIC, BNC, ventes de marchandises, activité mixte), ce qui détermine automatiquement les seuils applicables pour l'année fiscale en cours avec affichage du texte légal de référence. L'utilisateur saisit ses factures manuellement (date, montant HT, client) ou importe un CSV depuis son outil de facturation existant. Le tableau de bord central affiche la jauge de progression vers le seuil, le CA cumulé depuis le 1er janvier, la projection statistique de la date de dépassement si la tendance actuelle se poursuit, et le nombre de jours restants avant la fin d'exercice. Des alertes email sont envoyées automatiquement à 75% du seuil (avertissement préventif), 90% (liste de vérification des démarches à initier), et 95% (appel urgent à contacter un expert-comptable). Quand le seuil est effectivement dépassé, l'app affiche une checklist interactive des 7 étapes réglementaires : déclaration TVA, obtention du numéro de TVA intracommunautaire, mise à jour des mentions légales sur toutes les factures futures, information des clients récents, etc. L'historique multi-années permet de visualiser l'évolution du CA et d'anticiper les dépassements dès le milieu de l'année suivante. Modèle freemium : gratuit jusqu'à 12 factures saisies par an, puis 7 €/mois sans engagement.</p>
          <a href="/contact" className="btn btn-lg btn-white">Commencer</a>
        </div>
      </section>
    </main>
  );
}
