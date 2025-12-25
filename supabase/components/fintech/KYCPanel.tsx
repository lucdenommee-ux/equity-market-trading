'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Camera, FileText, CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react'

export default function KYCPanel() {
  const { user, refreshUser } = useAuth()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmitKYC = async () => {
    if (!user) return
    setSubmitting(true)

    await new Promise(resolve => setTimeout(resolve, 1500))

    const { error } = await supabase
      .from('profiles')
      .update({
        kyc_status: 'approved',
        kyc_submitted_at: new Date().toISOString(),
      })
      .eq('id', user.id)

    if (!error) {
      await refreshUser()
    }

    setSubmitting(false)
  }

  const getStatusIcon = () => {
    switch (user?.kycStatus) {
      case 'approved':
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case 'submitted':
        return <Clock className="w-6 h-6 text-yellow-500" />
      case 'rejected':
        return <XCircle className="w-6 h-6 text-red-500" />
      default:
        return <AlertTriangle className="w-6 h-6 text-gray-400" />
    }
  }

  const getStatusText = () => {
    switch (user?.kycStatus) {
      case 'approved':
        return 'Vérifié'
      case 'submitted':
        return 'En cours de vérification'
      case 'rejected':
        return 'Rejeté'
      default:
        return 'Non vérifié'
    }
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Vérification KYC
      </h2>

      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-1">
              SIMULATION KYC
            </p>
            <p className="text-xs text-red-600 dark:text-red-500">
              Aucun document n'est collecté. Cette interface simule uniquement le processus KYC.
              Dans une application réelle, vous auriez besoin d'un fournisseur KYC agréé.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        {getStatusIcon()}
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Statut</p>
          <p className="font-semibold text-gray-900 dark:text-white">{getStatusText()}</p>
        </div>
      </div>

      {user?.kycStatus === 'pending' && (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/10 dark:to-purple-900/10">
            <div className="text-6xl mb-3">🐱</div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 font-semibold">
              Photo de chaton = Identité vérifiée
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              (Simulation - Aucun document réel)
            </p>
          </div>

          <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center">
            <FileText className="w-10 h-10 mx-auto mb-2 text-gray-400" />
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Document factice accepté automatiquement
            </p>
          </div>

          <button
            onClick={handleSubmitKYC}
            disabled={submitting}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {submitting ? '🐱 Vérification du chaton...' : '🐱 Fake KYC - Approuver avec chaton'}
          </button>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400">
            Clique et tu es instantanément vérifié (simulation)
          </p>
        </div>
      )}

      {user?.kycStatus === 'submitted' && (
        <div className="text-center py-8">
          <Clock className="w-16 h-16 mx-auto mb-4 text-yellow-500 animate-pulse" />
          <p className="text-gray-600 dark:text-gray-400">
            Vérification en cours... (Simulation)
          </p>
        </div>
      )}

      {user?.kycStatus === 'approved' && (
        <div className="text-center py-8">
          <div className="text-8xl mb-4">🐱</div>
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
          <p className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Vérifié avec succès!
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Votre chaton a été approuvé par notre IA
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            (100% simulation - Aucune vraie vérification)
          </p>
        </div>
      )}
    </div>
  )
}
