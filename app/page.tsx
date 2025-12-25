'use client'

import { useState } from 'react'
import Screener from '@/components/Screener'
import CandleChart from '@/components/CandleChart'
import Heatmap from '@/components/Heatmap'
import Indicators from '@/components/Indicators'
import NewsFeed from '@/components/NewsFeed'
import Header from '@/components/Header'
import DemoWarning from '@/components/DemoWarning'

export const dynamic = 'force-dynamic'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'chart' | 'heatmap'>('chart')

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <Header />
      <DemoWarning />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[calc(100vh-120px)]">
          <div className="lg:col-span-3 h-full overflow-hidden">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg h-full">
              <Screener />
            </div>
          </div>

          <div className="lg:col-span-6 h-full flex flex-col gap-4">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg flex-1 overflow-hidden">
              <div className="border-b border-gray-200 dark:border-gray-800">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('chart')}
                    className={`px-6 py-3 font-medium transition-colors ${
                      activeTab === 'chart'
                        ? 'border-b-2 border-blue-500 text-blue-500 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Chart
                  </button>
                  <button
                    onClick={() => setActiveTab('heatmap')}
                    className={`px-6 py-3 font-medium transition-colors ${
                      activeTab === 'heatmap'
                        ? 'border-b-2 border-blue-500 text-blue-500 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Heatmap
                  </button>
                </div>
              </div>
              <div className="h-[calc(100%-57px)]">
                {activeTab === 'chart' ? <CandleChart /> : <Heatmap />}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg h-64 overflow-hidden">
              <NewsFeed />
            </div>
          </div>

          <div className="lg:col-span-3 h-full overflow-hidden">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg h-full">
              <Indicators />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
