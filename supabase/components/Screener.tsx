'use client'

import { useState, useEffect } from 'react'
import { useStore } from '@/lib/store'
import { getMultipleQuotes, popularStocks, StockData } from '@/lib/api/market-data'
import { TrendingUp, TrendingDown, Search, Star } from 'lucide-react'

export default function Screener() {
  const [stocks, setStocks] = useState<StockData[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const { setSelectedStock, watchlist, addToWatchlist, removeFromWatchlist } = useStore()

  useEffect(() => {
    loadStocks()
    const interval = setInterval(loadStocks, 3000)
    return () => clearInterval(interval)
  }, [])

  const loadStocks = async () => {
    setLoading(true)
    const data = await getMultipleQuotes(popularStocks)
    setStocks(data)
    setLoading(false)
  }

  const filteredStocks = stocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleWatchlist = (symbol: string) => {
    if (watchlist.includes(symbol)) {
      removeFromWatchlist(symbol)
    } else {
      addToWatchlist(symbol)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search stocks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {loading && stocks.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {filteredStocks.map((stock) => (
              <div
                key={stock.symbol}
                className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                onClick={() => setSelectedStock(stock.symbol)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {stock.symbol}
                      </h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleWatchlist(stock.symbol)
                        }}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            watchlist.includes(stock.symbol)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{stock.name}</p>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">
                      ${stock.price.toFixed(2)}
                    </div>
                    <div
                      className={`flex items-center space-x-1 text-sm ${
                        stock.change >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}
                    >
                      {stock.change >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>
                        {stock.change >= 0 ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>Vol: {(stock.volume / 1000000).toFixed(2)}M</span>
                  <span>H: ${stock.high.toFixed(2)}</span>
                  <span>L: ${stock.low.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
