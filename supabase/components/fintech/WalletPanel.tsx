'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Wallet, TrendingUp, ArrowDownCircle, ArrowUpCircle, Loader2 } from 'lucide-react'

interface WalletData {
  neuralBalance: number
  usdBalance: number
}

export default function WalletPanel() {
  const { user } = useAuth()
  const [wallet, setWallet] = useState<WalletData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchWallet()
    }
  }, [user])

  const fetchWallet = async () => {
    if (!user) return

    const { data } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()

    if (data) {
      setWallet({
        neuralBalance: Number(data.neural_balance),
        usdBalance: Number(data.usd_balance),
      })
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Wallet className="w-6 h-6 text-blue-500" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Mon Wallet
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-1">Solde $NEURAL</p>
          <p className="text-3xl font-bold">{wallet?.neuralBalance.toLocaleString() || 0}</p>
          <p className="text-xs opacity-75 mt-2">Token fictif - Aucune valeur</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-1">Solde USD</p>
          <p className="text-3xl font-bold">${wallet?.usdBalance.toLocaleString() || 0}</p>
          <p className="text-xs opacity-75 mt-2">Simulation uniquement</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-medium py-3 px-4 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
          <ArrowDownCircle className="w-5 h-5" />
          Déposer
        </button>

        <button className="flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 font-medium py-3 px-4 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
          <ArrowUpCircle className="w-5 h-5" />
          Retirer
        </button>
      </div>
    </div>
  )
}
