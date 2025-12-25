'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Key, Plus, Copy, Trash2, Eye, EyeOff, CheckCircle } from 'lucide-react'

interface APIKey {
  id: string
  key: string
  name: string
  isActive: boolean
  createdAt: string
  lastUsedAt: string | null
}

export default function APIKeysPanel() {
  const { user } = useAuth()
  const [apiKeys, setApiKeys] = useState<APIKey[]>([])
  const [showKey, setShowKey] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')

  useEffect(() => {
    if (user) {
      fetchAPIKeys()
    }
  }, [user])

  const fetchAPIKeys = async () => {
    if (!user) return

    const { data } = await supabase
      .from('api_keys')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) {
      setApiKeys(data.map(k => ({
        id: k.id,
        key: k.key,
        name: k.name,
        isActive: k.is_active,
        createdAt: k.created_at,
        lastUsedAt: k.last_used_at,
      })))
    }
  }

  const generateAPIKey = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let key = 'QN-API-'
    for (let i = 0; i < 32; i++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return key
  }

  const handleCreateKey = async () => {
    if (!user || !newKeyName.trim()) return

    setCreating(true)
    const newKey = generateAPIKey()

    const { error } = await supabase
      .from('api_keys')
      .insert({
        user_id: user.id,
        key: newKey,
        name: newKeyName,
        is_active: true,
      })

    if (!error) {
      await fetchAPIKeys()
      setNewKeyName('')
    }

    setCreating(false)
  }

  const handleDeleteKey = async (id: string) => {
    if (!confirm('Supprimer cette clé API ?')) return

    await supabase
      .from('api_keys')
      .delete()
      .eq('id', id)

    await fetchAPIKeys()
  }

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  const maskKey = (key: string) => {
    return key.substring(0, 15) + '...' + key.substring(key.length - 4)
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Key className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Clés API
          </h2>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-700 dark:text-blue-400">
          Clés API simulées pour tester l'intégration. Format: QN-API-XXXX
        </p>
      </div>

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={newKeyName}
          onChange={(e) => setNewKeyName(e.target.value)}
          placeholder="Nom de la clé (ex: Production API)"
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
        <button
          onClick={handleCreateKey}
          disabled={creating || !newKeyName.trim()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Créer
        </button>
      </div>

      <div className="space-y-3">
        {apiKeys.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            Aucune clé API. Créez-en une pour commencer.
          </div>
        ) : (
          apiKeys.map((apiKey) => (
            <div
              key={apiKey.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {apiKey.name}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    apiKey.isActive
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}>
                    {apiKey.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowKey(showKey === apiKey.id ? null : apiKey.id)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                  >
                    {showKey === apiKey.id ? (
                      <EyeOff className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => handleCopyKey(apiKey.key)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                  >
                    {copied === apiKey.key ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDeleteKey(apiKey.id)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
              <code className="text-sm font-mono text-gray-600 dark:text-gray-400 block">
                {showKey === apiKey.id ? apiKey.key : maskKey(apiKey.key)}
              </code>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Créée le {new Date(apiKey.createdAt).toLocaleDateString('fr-FR')}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
