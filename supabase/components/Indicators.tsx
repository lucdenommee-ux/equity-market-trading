'use client'

import { useState, useEffect } from 'react'
import { useStore } from '@/lib/store'
import { getHistoricalData } from '@/lib/api/market-data'
import { analyzeIndicators, IndicatorResult } from '@/lib/indicators'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function Indicators() {
  const [indicators, setIndicators] = useState<IndicatorResult[]>([])
  const [loading, setLoading] = useState(false)
  const { selectedStock } = useStore()

  useEffect(() => {
    if (selectedStock) {
      loadIndicators()
    }
  }, [selectedStock])

  const loadIndicators = async () => {
    if (!selectedStock) return

    setLoading(true)
    const data = await getHistoricalData(selectedStock, '1M')

    if (data.length > 0) {
      const closes = data.map((d) => d.close)
      const highs = data.map((d) => d.high)
      const lows = data.map((d) => d.low)

      const results = analyzeIndicators(closes, highs, lows)
      setIndicators(results)
    }

    setLoading(false)
  }

  const getSignalIcon = (signal?: string) => {
    if (signal === 'buy')
      return <TrendingUp className="w-4 h-4 text-green-500" />
    if (signal === 'sell')
      return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-400" />
  }

  const getSignalColor = (signal?: string) => {
    if (signal === 'buy') return 'text-green-500'
    if (signal === 'sell') return 'text-red-500'
    return 'text-gray-500'
  }

  const buySignals = indicators.filter((i) => i.signal === 'buy').length
  const sellSignals = indicators.filter((i) => i.signal === 'sell').length
  const overallSignal =
    buySignals > sellSignals ? 'BUY' : sellSignals > buySignals ? 'SELL' : 'NEUTRAL'

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 rounded-lg">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Technical Indicators
        </h2>
        {selectedStock && (
          <div className="mt-2 flex items-center space-x-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Overall Signal:
            </span>
            <span
              className={`text-lg font-bold ${
                overallSignal === 'BUY'
                  ? 'text-green-500'
                  : overallSignal === 'SELL'
                  ? 'text-red-500'
                  : 'text-gray-500'
              }`}
            >
              {overallSignal}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              ({buySignals} Buy / {sellSignals} Sell)
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {!selectedStock ? (
          <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            Select a stock to view technical indicators
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="space-y-2">
            {indicators.map((indicator, index) => (
              <div
                key={index}
                className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {getSignalIcon(indicator.signal)}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {indicator.name}
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="text-gray-700 dark:text-gray-300 font-mono">
                    {indicator.value.toFixed(2)}
                  </span>
                  {indicator.signal && (
                    <span
                      className={`text-sm font-semibold uppercase ${getSignalColor(
                        indicator.signal
                      )}`}
                    >
                      {indicator.signal}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
