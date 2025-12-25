'use client'

import { useState, useEffect } from 'react'
import { fetchNews, fetchInsiderTrading, NewsArticle } from '@/lib/api/news'
import { ExternalLink, Newspaper, TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { useStore } from '@/lib/store'

export default function NewsFeed() {
  const [news, setNews] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const { selectedStock } = useStore()

  useEffect(() => {
    loadNews()
    const interval = setInterval(loadNews, 10000)
    return () => clearInterval(interval)
  }, [selectedStock])

  const loadNews = async () => {
    const marketNews = await fetchNews(selectedStock || undefined)
    const insiderNews = selectedStock ? await fetchInsiderTrading(selectedStock) : []
    setNews([...insiderNews, ...marketNews].slice(0, 20))
    setLoading(false)
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'negative':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      case 'negative':
        return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
      default:
        return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
    }
  }

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 rounded-lg">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Newspaper className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {selectedStock ? `${selectedStock} News` : 'Market News'}
            </h2>
          </div>
          <div className="flex items-center space-x-1 text-xs text-orange-600 dark:text-orange-400 font-semibold">
            <AlertCircle className="w-3 h-3" />
            <span>SIMULATION</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="space-y-3">
            {news.map((item, index) => (
              <div
                key={index}
                className="block p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {getSentimentIcon(item.sentiment)}
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getSentimentColor(item.sentiment)}`}>
                        {item.sentiment.toUpperCase()}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getImpactColor(item.priceImpact)}`}>
                        {item.priceImpact.toUpperCase()} IMPACT
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
                      <span className="font-medium">{item.source}</span>
                      <span>•</span>
                      <span>
                        {formatDistanceToNow(new Date(item.publishedAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 ml-2 flex-shrink-0 cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
