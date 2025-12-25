'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { X, CreditCard, DollarSign } from 'lucide-react'

interface DepositWithdrawModalProps {
  type: 'deposit' | 'withdraw'
  onClose: () => void
  onSuccess: () => void
}

export default function DepositWithdrawModal({ type, onClose, onSuccess }: DepositWithdrawModalProps) {
  const { user } = useAuth()
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<'USD' | 'NEURAL'>('USD')
  const [processing, setProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !amount) return

    setProcessing(true)

    await new Promise(resolve => setTimeout(resolve, 1500))

    const amountNum = Number(amount)
    const field = currency === 'USD' ? 'usd_balance' : 'neural_balance'

    const { data: wallet } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()

    if (wallet) {
      const currentBalance = Number(wallet[field as keyof typeof wallet])
      const newBalance = type === 'deposit'
        ? currentBalance + amountNum
        : Math.max(0, currentBalance - amountNum)

      await supabase
        .from('wallets')
        .update({ [field]: newBalance })
        .eq('user_id', user.id)

      await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: type,
          amount: amountNum,
          currency: currency,
          status: 'completed',
          description: `${type === 'deposit' ? 'Dépôt' : 'Retrait'} simulé`,
        })

      onSuccess()
    }

    setProcessing(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          {type === 'deposit' ? 'Déposer des fonds' : 'Retirer des fonds'}
        </h2>

        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
          <p className="text-xs text-red-700 dark:text-red-400 font-semibold">
            SIMULATION - Aucune vraie transaction
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Devise
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`py-2 px-4 rounded-lg border-2 transition-colors ${
                  currency === 'USD'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                    : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <DollarSign className="w-5 h-5 mx-auto mb-1" />
                USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency('NEURAL')}
                className={`py-2 px-4 rounded-lg border-2 transition-colors ${
                  currency === 'NEURAL'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                    : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <CreditCard className="w-5 h-5 mx-auto mb-1" />
                NEURAL
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Montant
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              required
            />
          </div>

          {type === 'deposit' && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-xs text-blue-700 dark:text-blue-400">
                Mode test Stripe - Utilisez la carte: 4242 4242 4242 4242
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={processing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? 'Traitement...' : type === 'deposit' ? 'Déposer' : 'Retirer'}
          </button>
        </form>
      </div>
    </div>
  )
}
