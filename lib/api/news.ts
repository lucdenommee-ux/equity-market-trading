export interface NewsArticle {
  title: string
  source: string
  url: string
  publishedAt: string
  sentiment: 'positive' | 'negative' | 'neutral'
  priceImpact: 'high' | 'medium' | 'low'
  description?: string
}

const DEMO_NEWS: NewsArticle[] = [
  {
    title: 'Tech Giants Rally on Strong Earnings Reports',
    source: 'NewsAPI',
    url: '#',
    publishedAt: new Date().toISOString(),
    sentiment: 'positive',
    priceImpact: 'high',
    description: 'Major technology companies exceed Q4 expectations'
  },
  {
    title: 'Federal Reserve Signals Rate Hold Position',
    source: 'Benzinga',
    url: '#',
    publishedAt: new Date(Date.now() - 300000).toISOString(),
    sentiment: 'neutral',
    priceImpact: 'medium',
    description: 'Fed maintains current interest rate policy'
  },
  {
    title: 'Insider Trading Alert: CEO Purchases $5M in Company Stock',
    source: 'SEC Edgar',
    url: '#',
    publishedAt: new Date(Date.now() - 600000).toISOString(),
    sentiment: 'positive',
    priceImpact: 'high',
    description: 'Form 4 filing shows significant insider buying'
  },
  {
    title: 'Market Volatility Expected Due to Geopolitical Tensions',
    source: 'NewsAPI',
    url: '#',
    publishedAt: new Date(Date.now() - 900000).toISOString(),
    sentiment: 'negative',
    priceImpact: 'medium',
    description: 'Analysts warn of potential market corrections'
  },
  {
    title: 'AI Sector Continues Unprecedented Growth Trajectory',
    source: 'Benzinga',
    url: '#',
    publishedAt: new Date(Date.now() - 1200000).toISOString(),
    sentiment: 'positive',
    priceImpact: 'high',
    description: 'Artificial intelligence companies see record investments'
  }
]

function analyzeSentiment(title: string, description: string): 'positive' | 'negative' | 'neutral' {
  const text = (title + ' ' + description).toLowerCase()

  const positiveWords = ['rally', 'surge', 'gain', 'growth', 'exceed', 'strong', 'bullish', 'upgrade', 'breakthrough', 'record', 'profit']
  const negativeWords = ['fall', 'drop', 'decline', 'loss', 'bearish', 'downgrade', 'crash', 'volatility', 'warning', 'tension']

  let positiveCount = 0
  let negativeCount = 0

  positiveWords.forEach(word => {
    if (text.includes(word)) positiveCount++
  })

  negativeWords.forEach(word => {
    if (text.includes(word)) negativeCount++
  })

  if (positiveCount > negativeCount) return 'positive'
  if (negativeCount > positiveCount) return 'negative'
  return 'neutral'
}

function calculatePriceImpact(sentiment: string, title: string): 'high' | 'medium' | 'low' {
  const text = title.toLowerCase()

  const highImpactWords = ['earnings', 'fed', 'ceo', 'merger', 'acquisition', 'bankruptcy', 'lawsuit', 'sec']
  const isHighImpact = highImpactWords.some(word => text.includes(word))

  if (isHighImpact) return 'high'
  if (sentiment !== 'neutral') return 'medium'
  return 'low'
}

export async function fetchNews(symbol?: string): Promise<NewsArticle[]> {
  const demoArticles = DEMO_NEWS.map(article => ({
    ...article,
    title: symbol ? `${symbol}: ${article.title}` : article.title,
    publishedAt: new Date(Date.now() - Math.random() * 3600000).toISOString(),
    sentiment: analyzeSentiment(article.title, article.description || ''),
    priceImpact: calculatePriceImpact(article.sentiment, article.title)
  }))

  const additionalNews = [
    `${symbol || 'Market'} Shows Strong Momentum in Early Trading`,
    `Analysts Upgrade ${symbol || 'Several Stocks'} Price Target`,
    `${symbol || 'Tech Sector'} Reaches New All-Time High`,
    `Institutional Investors Increase ${symbol || 'Market'} Holdings`,
    `${symbol || 'Market'} Volume Surges on Positive Economic Data`
  ].map((title, i) => ({
    title,
    source: ['NewsAPI', 'Benzinga', 'SEC Edgar'][i % 3],
    url: '#',
    publishedAt: new Date(Date.now() - (i * 180000)).toISOString(),
    sentiment: analyzeSentiment(title, ''),
    priceImpact: calculatePriceImpact('positive', title) as 'high' | 'medium' | 'low',
    description: `Live market update for ${symbol || 'the market'}`
  }))

  return [...demoArticles, ...additionalNews].sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export async function fetchInsiderTrading(symbol: string): Promise<NewsArticle[]> {
  const insiderTypes = ['Purchase', 'Sale', 'Option Exercise', 'Gift']
  const titles = ['CEO', 'CFO', 'Director', 'VP']

  return Array.from({ length: 3 }, (_, i) => ({
    title: `${symbol} Insider ${insiderTypes[i % 4]}: ${titles[i % 4]} ${insiderTypes[i % 4]} $${(Math.random() * 10).toFixed(1)}M`,
    source: 'SEC Edgar',
    url: '#',
    publishedAt: new Date(Date.now() - (i * 300000)).toISOString(),
    sentiment: insiderTypes[i % 4] === 'Purchase' ? 'positive' : 'negative',
    priceImpact: 'high',
    description: `Form 4 filing shows insider ${insiderTypes[i % 4].toLowerCase()}`
  }))
}
