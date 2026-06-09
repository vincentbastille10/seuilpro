import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "SeuilPro — SeuilPro est une application web de pilotage fiscal pour aut",
  description: "SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de…",
  keywords: "seuilpro, application, pilotage, fiscal, pour, auto, entrepreneurs, micro",
  alternates: { canonical: 'http://localhost:3000' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: "SeuilPro — SeuilPro est une application web de pilotage fiscal pour aut",
    description: "SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de…",
    url: 'http://localhost:3000',
    siteName: "SeuilPro",
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "SeuilPro — SeuilPro est une application web de pilotage fiscal pour aut",
    description: "SeuilPro est une application web de pilotage fiscal pour auto-entrepreneurs et micro-entrepreneurs français qui veulent éviter de dépasser le seuil de…",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <nav className="navbar">
          <div className="container">
            <span className="logo">SeuilPro</span>
            <div className="nav-links">
              <a href="#features">Fonctionnalités</a>
              <a href="#pricing">Tarifs</a>
              <a href="#faq">FAQ</a>
              <a href="/contact" className="btn btn-primary">Commencer</a>
            </div>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <div className="container">
            <p>&copy; {new Date().getFullYear()} SeuilPro. Tous droits réservés.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
