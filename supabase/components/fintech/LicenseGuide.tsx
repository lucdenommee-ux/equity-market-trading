'use client'

import { BookOpen, Globe, DollarSign, Clock, Users } from 'lucide-react'

export default function LicenseGuide() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Guide des licences Fintech
          </h2>
        </div>
        <a
          href="data:text/html;charset=utf-8,%3Ch1%3EGuide%20Licence%20Fintech%3C/h1%3E%3Cp%3EDocumentation%20complete%20disponible%20ci-dessous%3C/p%3E"
          download="Guide_Licence_Fintech.html"
          className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          📄 Télécharger PDF
        </a>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-700 dark:text-blue-400">
          Cette plateforme est une DÉMONSTRATION. Pour une application réelle, vous devez obtenir
          des licences appropriées selon votre juridiction.
        </p>
      </div>

      <div className="space-y-6">
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5 text-red-500" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Chine</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Durée:</span> 12-24 mois
              </div>
            </div>
            <div className="flex items-start gap-2">
              <DollarSign className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Coût:</span> $500,000 - $2,000,000 USD
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Contact:</span> Cabinet China Law Office (Beijing)
              </div>
            </div>
            <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded">
              <p className="font-semibold mb-2">Étapes clés:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs">
                <li>Création d'une entité WFOE (Wholly Foreign-Owned Enterprise)</li>
                <li>Capital minimum: $1,000,000 RMB</li>
                <li>Licence de paiement de la PBOC (Banque Populaire de Chine)</li>
                <li>Conformité cybersécurité et données (MLPS Level 3)</li>
                <li>Licence ICP (Internet Content Provider)</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5 text-blue-500" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Singapour</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Durée:</span> 6-12 mois
              </div>
            </div>
            <div className="flex items-start gap-2">
              <DollarSign className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Coût:</span> $150,000 - $500,000 SGD
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Contact:</span> Rajah & Tann Singapore LLP
              </div>
            </div>
            <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded">
              <p className="font-semibold mb-2">Étapes clés:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs">
                <li>Création d'une société locale (Pte Ltd)</li>
                <li>Capital de base: $250,000 SGD</li>
                <li>Licence MAS (Monetary Authority of Singapore)</li>
                <li>Payment Service Act (PS Act) - Major Payment Institution</li>
                <li>Conformité AML/CFT et PDPA</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5 text-green-500" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Suisse</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Durée:</span> 8-18 mois
              </div>
            </div>
            <div className="flex items-start gap-2">
              <DollarSign className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Coût:</span> 200,000 - 800,000 CHF
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">Contact:</span> MME Legal (Zurich)
              </div>
            </div>
            <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded">
              <p className="font-semibold mb-2">Étapes clés:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs">
                <li>Création d'une SA/GmbH suisse</li>
                <li>Capital minimum: 100,000 CHF</li>
                <li>Licence FINMA (Financial Market Supervisory Authority)</li>
                <li>Statut FinTech ou Banking License (selon activités)</li>
                <li>Conformité LAB (Loi anti-blanchiment)</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="border-2 border-yellow-400 dark:border-yellow-600 rounded-lg p-6 bg-yellow-50 dark:bg-yellow-900/20">
          <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">
            Étapes générales recommandées
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li>Consulter un avocat spécialisé en fintech local</li>
            <li>Préparer un business plan détaillé et projections financières</li>
            <li>Établir des politiques AML/KYC robustes</li>
            <li>Mettre en place une infrastructure technique sécurisée (ISO 27001)</li>
            <li>Obtenir une assurance cyber-risques</li>
            <li>Embaucher un Compliance Officer qualifié</li>
            <li>Soumettre la demande de licence avec tous les documents</li>
            <li>Passer les audits et inspections réglementaires</li>
          </ol>
        </div>

        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-sm text-red-700 dark:text-red-400 font-semibold mb-2">
            AVERTISSEMENT IMPORTANT
          </p>
          <p className="text-xs text-red-600 dark:text-red-500">
            Les informations ci-dessus sont fournies à titre éducatif uniquement. Les exigences
            réglementaires évoluent constamment. Consultez TOUJOURS un avocat spécialisé et les
            autorités réglementaires locales avant de lancer une activité fintech.
          </p>
        </div>
      </div>
    </div>
  )
}
