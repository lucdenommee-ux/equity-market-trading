'use client'

import { useState, useEffect } from 'react'
import { getMultipleQuotes, popularStocks, StockData } from '@/lib/api/market-data'
import { useStore } from '@/lib/store'

export default function Heatmap() {
  const [stocks, setStocks] = useState<StockData[]>([])
  const [loading, setLoading] = useState(true)
  const { setSelectedStock } = useStore()

  useEffect(() => {
    loadStocks()
    const interval = setInterval(loadStocks, 5000)
    return () => clearInterval(interval)
  }, [])

  const loadStocks = async () => {
    const data = await getMultipleQuotes(popularStocks)
    setStocks(data)
    setLoading(false)
  }

  const getColorClass = (changePercent: number) => {
    if (changePercent > 5) return 'bg-green-600 dark:bg-green-700'
    if (changePercent > 2) return 'bg-green-500 dark:bg-green-600'
    if (changePercent > 0) return 'bg-green-400 dark:bg-green-500'
    if (changePercent > -2) return 'bg-red-400 dark:bg-red-500'
    if (changePercent > -5) return 'bg-red-500 dark:bg-red-600'
    return 'bg-red-600 dark:bg-red-700'
  }

  const getTextColor = (changePercent: number) => {
    return Math.abs(changePercent) > 1 ? 'text-white' : 'text-gray-900 dark:text-white'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="h-full p-4 overflow-auto">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
        {stocks.map((stock) => {
          const size = Math.max(100, Math.min(200, stock.volume / 1000000))

          return (
            <div
              key={stock.symbol}
              className={`heatmap-cell ${getColorClass(
                stock.changePercent
              )} ${getTextColor(
                stock.changePercent
              )} rounded-lg p-3 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
              style={{
                minHeight: `${size}px`,
              }}
              onClick={() => setSelectedStock(stock.symbol)}
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="font-bold text-sm sm:text-base">{stock.symbol}</div>
                  <div className="text-xs opacity-90 truncate">{stock.name}</div>
                </div>

                <div>
                  <div className="text-lg sm:text-xl font-bold">${stock.price.toFixed(2)}</div>
                  <div className="text-xs sm:text-sm font-semibold">
                    {stock.changePercent >= 0 ? '+' : ''}
                    {stock.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
