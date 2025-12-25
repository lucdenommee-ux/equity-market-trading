import type { Metadata } from 'next'
import { Providers } from '@/components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'EquityMarketTrading - Real-Time Stock Market Platform',
  description: 'Professional equity market trading platform with real-time screener, interactive heatmap, candlestick charts, 100+ technical indicators, market news, and advanced analytics powered by Polygon.io and Alpha Vantage',
  keywords: 'stock trading, equity market, real-time stock screener, candlestick charts, technical indicators, market analysis, stock heatmap, trading platform',
  authors: [{ name: 'EquityMarketTrading' }],
  openGraph: {
    title: 'EquityMarketTrading - Real-Time Stock Market Platform',
    description: 'Professional trading platform with 100+ indicators and real-time market data',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
