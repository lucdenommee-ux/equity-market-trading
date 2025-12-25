'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { signOut } from '@/lib/auth'
import WalletPanel from './WalletPanel'
import KYCPanel from './KYCPanel'
import APIKeysPanel from './APIKeysPanel'
import AIComputePanel from './AIComputePanel'
import TransactionsPanel from './TransactionsPanel'
import LicenseGuide from './LicenseGuide'
import DepositWithdrawModal from './DepositWithdrawModal'
import {
  Wallet,
  Key,
  FileCheck,
  Cpu,
  Receipt,
  BookOpen,
  LogOut,
  Menu,
  X
} from 'lucide-react'

type View = 'wallet' | 'kyc' | 'api' | 'compute' | 'transactions' | 'docs'

export default function FintechDashboard() {
  const { user } = useAuth()
  const [activeView, setActiveView] = useState<View>('wallet')
  const [showDepositModal, setShowDepositModal] = useState(false)
  const [modalType, setModalType] = useState<'deposit' | 'withdraw'>('deposit')
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const handleLogout = async () => {
    await signOut()
    window.location.reload()
  }

  const openModal = (type: 'deposit' | 'withdraw') => {
    setModalType(type)
    setShowDepositModal(true)
  }

  const menuItems = [
    { id: 'wallet' as View, icon: Wallet, label: 'Wallet' },
    { id: 'kyc' as View, icon: FileCheck, label: 'KYC' },
    { id: 'api' as View, icon: Key, label: 'API' },
    { id: 'compute' as View, icon: Cpu, label: 'IA' },
    { id: 'transactions' as View, icon: Receipt, label: 'Transactions' },
    { id: 'docs' as View, icon: BookOpen, label: 'Licences' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                QuantumNeural
              </h1>
              <span className="hidden sm:inline-block px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold rounded">
                DEMO
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {user?.fullName || user?.email}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user?.kycStatus === 'approved' ? '✓ Vérifié' : 'Non vérifié'}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                title="Déconnexion"
              >
                <LogOut className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside className={`
          ${showMobileMenu ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800
          transition-transform duration-300 ease-in-out
          mt-16 lg:mt-0
        `}>
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id)
                  setShowMobileMenu(false)
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${activeView === item.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
          {activeView === 'wallet' && (
            <div className="space-y-6">
              <WalletPanel />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <button
                  onClick={() => openModal('deposit')}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-6 rounded-lg transition-colors"
                >
                  Déposer des fonds (Simulation)
                </button>
                <button
                  onClick={() => openModal('withdraw')}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 rounded-lg transition-colors"
                >
                  Retirer des fonds (Simulation)
                </button>
              </div>
            </div>
          )}

          {activeView === 'kyc' && <KYCPanel />}
          {activeView === 'api' && <APIKeysPanel />}
          {activeView === 'compute' && <AIComputePanel />}
          {activeView === 'transactions' && <TransactionsPanel />}
          {activeView === 'docs' && <LicenseGuide />}
        </main>
      </div>

      {showDepositModal && (
        <DepositWithdrawModal
          type={modalType}
          onClose={() => setShowDepositModal(false)}
          onSuccess={() => {
            setShowDepositModal(false)
            window.location.reload()
          }}
        />
      )}
    </div>
  )
}
