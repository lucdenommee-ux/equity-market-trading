'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Cpu, Zap, ShoppingCart } from 'lucide-react'

interface ComputePlan {
  id: string
  name: string
  hours: number
  priceNeural: number
  priceUsd: number
  description: string
}

const plans: ComputePlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    hours: 10,
    priceNeural: 100,
    priceUsd: 10,
    description: '10h de calcul GPU pour tests',
  },
  {
    id: 'pro',
    name: 'Pro',
    hours: 100,
    priceNeural: 900,
    priceUsd: 90,
    description: '100h de calcul GPU optimisé',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    hours: 1000,
    priceNeural: 8000,
    priceUsd: 800,
    description: '1000h de calcul GPU dédié',
  },
]

export default function AIComputePanel() {
  const { user } = useAuth()
  const [wallet, setWallet] = useState<any>(null)
  const [purchasing, setPurchasing] = useState<string | null>(null)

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

    setWallet(data)
  }

  const handlePurchase = async (plan: ComputePlan) => {
    if (!user || !wallet) return

    setPurchasing(plan.id)

    await new Promise(resolve => setTimeout(resolve, 1000))

    const neuralBalance = Number(wallet.neural_balance)
    if (neuralBalance < plan.priceNeural) {
      alert('Solde $NEURAL insuffisant')
      setPurchasing(null)
      return
    }

    const newBalance = neuralBalance - plan.priceNeural

    const { error: walletError } = await supabase
      .from('wallets')
      .update({ neural_balance: newBalance })
      .eq('user_id', user.id)

    if (!walletError) {
      const expiresAt = new Date()
      expiresAt.setDate(expiresAt.getDate() + 30)

      await supabase
        .from('ai_compute_purchases')
        .insert({
          user_id: user.id,
          compute_hours: plan.hours,
          price_neural: plan.priceNeural,
          status: 'active',
          expires_at: expiresAt.toISOString(),
        })

      await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: 'purchase',
          amount: plan.priceNeural,
          currency: 'NEURAL',
          status: 'completed',
          description: `Achat ${plan.name} - ${plan.hours}h`,
        })

      await fetchWallet()
      alert('Achat simulé avec succès!')
    }

    setPurchasing(null)
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Cpu className="w-6 h-6 text-blue-500" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Puissance IA
        </h2>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
        <p className="text-sm text-yellow-700 dark:text-yellow-400">
          Achat simulé de puissance de calcul IA. Aucune vraie ressource n'est allouée.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="border-2 border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
              {plan.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {plan.description}
            </p>

            <div className="mb-4">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {plan.priceNeural}
                </span>
                <span className="text-gray-600 dark:text-gray-400">$NEURAL</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                ou ${plan.priceUsd} USD
              </p>
            </div>

            <div className="flex items-center gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
              <Zap className="w-4 h-4" />
              <span>{plan.hours} heures GPU</span>
            </div>

            <button
              onClick={() => handlePurchase(plan)}
              disabled={purchasing === plan.id}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              {purchasing === plan.id ? 'Achat...' : 'Acheter'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
