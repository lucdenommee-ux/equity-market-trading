'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { ArrowDownCircle, ArrowUpCircle, ShoppingCart, Gift, Loader2 } from 'lucide-react'

interface Transaction {
  id: string
  type: 'deposit' | 'withdrawal' | 'purchase' | 'reward'
  amount: number
  currency: 'USD' | 'NEURAL'
  status: 'pending' | 'completed' | 'failed'
  description: string
  createdAt: string
}

export default function TransactionsPanel() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchTransactions()
    }
  }, [user])

  const fetchTransactions = async () => {
    if (!user) return

    const { data } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)

    if (data) {
      setTransactions(data.map(t => ({
        id: t.id,
        type: t.type,
        amount: Number(t.amount),
        currency: t.currency,
        status: t.status,
        description: t.description,
        createdAt: t.created_at,
      })))
    }
    setLoading(false)
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownCircle className="w-5 h-5 text-green-500" />
      case 'withdrawal':
        return <ArrowUpCircle className="w-5 h-5 text-red-500" />
      case 'purchase':
        return <ShoppingCart className="w-5 h-5 text-blue-500" />
      case 'reward':
        return <Gift className="w-5 h-5 text-purple-500" />
      default:
        return null
    }
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      deposit: 'Dépôt',
      withdrawal: 'Retrait',
      purchase: 'Achat',
      reward: 'Récompense',
    }
    return labels[type] || type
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
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Historique des transactions
      </h2>

      {transactions.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          Aucune transaction
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center gap-3">
                {getIcon(tx.type)}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {tx.description}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(tx.createdAt).toLocaleString('fr-FR')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  tx.type === 'deposit' || tx.type === 'reward'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-900 dark:text-white'
                }`}>
                  {tx.type === 'deposit' || tx.type === 'reward' ? '+' : '-'}
                  {tx.amount.toLocaleString()} {tx.currency}
                </p>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  tx.status === 'completed'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : tx.status === 'pending'
                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }`}>
                  {tx.status === 'completed' ? 'Complété' : tx.status === 'pending' ? 'En cours' : 'Échoué'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
