'use client'

import { useEffect, useRef, useState } from 'react'
import { createChart, IChartApi, ISeriesApi } from 'lightweight-charts'
import { getHistoricalData, CandleData } from '@/lib/api/market-data'
import { useStore } from '@/lib/store'
import * as indicators from '@/lib/indicators'
import { ChevronDown } from 'lucide-react'

type IndicatorType = {
  id: string
  name: string
  category: 'overlay' | 'oscillator' | 'volume'
  color?: string
}

const AVAILABLE_INDICATORS: IndicatorType[] = [
  { id: 'sma_10', name: 'SMA (10)', category: 'overlay', color: '#3b82f6' },
  { id: 'sma_20', name: 'SMA (20)', category: 'overlay', color: '#8b5cf6' },
  { id: 'sma_50', name: 'SMA (50)', category: 'overlay', color: '#f59e0b' },
  { id: 'sma_100', name: 'SMA (100)', category: 'overlay', color: '#ec4899' },
  { id: 'sma_200', name: 'SMA (200)', category: 'overlay', color: '#14b8a6' },
  { id: 'ema_9', name: 'EMA (9)', category: 'overlay', color: '#06b6d4' },
  { id: 'ema_12', name: 'EMA (12)', category: 'overlay', color: '#3b82f6' },
  { id: 'ema_20', name: 'EMA (20)', category: 'overlay', color: '#8b5cf6' },
  { id: 'ema_26', name: 'EMA (26)', category: 'overlay', color: '#f59e0b' },
  { id: 'ema_50', name: 'EMA (50)', category: 'overlay', color: '#ec4899' },
  { id: 'ema_200', name: 'EMA (200)', category: 'overlay', color: '#14b8a6' },
  { id: 'wma_10', name: 'WMA (10)', category: 'overlay', color: '#10b981' },
  { id: 'wma_20', name: 'WMA (20)', category: 'overlay', color: '#8b5cf6' },
  { id: 'hull_9', name: 'Hull MA (9)', category: 'overlay', color: '#06b6d4' },
  { id: 'hull_16', name: 'Hull MA (16)', category: 'overlay', color: '#f59e0b' },
  { id: 'bb_20', name: 'Bollinger Bands (20)', category: 'overlay', color: '#8b5cf6' },
  { id: 'keltner_20', name: 'Keltner Channels (20)', category: 'overlay', color: '#14b8a6' },
  { id: 'donchian_20', name: 'Donchian Channels (20)', category: 'overlay', color: '#f59e0b' },
  { id: 'vwap', name: 'VWAP', category: 'overlay', color: '#06b6d4' },
  { id: 'psar', name: 'Parabolic SAR', category: 'overlay', color: '#f59e0b' },
  { id: 'supertrend', name: 'Supertrend', category: 'overlay', color: '#10b981' },
  { id: 'ichimoku', name: 'Ichimoku Cloud', category: 'overlay', color: '#8b5cf6' },
  { id: 'rsi_14', name: 'RSI (14)', category: 'oscillator', color: '#8b5cf6' },
  { id: 'macd', name: 'MACD (12,26,9)', category: 'oscillator', color: '#3b82f6' },
  { id: 'stochastic_14', name: 'Stochastic (14)', category: 'oscillator', color: '#10b981' },
  { id: 'cci_20', name: 'CCI (20)', category: 'oscillator', color: '#f59e0b' },
  { id: 'adx_14', name: 'ADX (14)', category: 'oscillator', color: '#ec4899' },
  { id: 'williams_14', name: 'Williams %R (14)', category: 'oscillator', color: '#14b8a6' },
  { id: 'roc_12', name: 'ROC (12)', category: 'oscillator', color: '#06b6d4' },
  { id: 'momentum_10', name: 'Momentum (10)', category: 'oscillator', color: '#8b5cf6' },
  { id: 'mfi_14', name: 'Money Flow Index (14)', category: 'volume', color: '#10b981' },
  { id: 'obv', name: 'On Balance Volume', category: 'volume', color: '#3b82f6' },
  { id: 'cmf_20', name: 'Chaikin Money Flow (20)', category: 'volume', color: '#f59e0b' },
  { id: 'trix_15', name: 'TRIX (15)', category: 'oscillator', color: '#ec4899' },
  { id: 'aroon_25', name: 'Aroon (25)', category: 'oscillator', color: '#14b8a6' },
]

export default function CandleChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null)
  const indicatorSeriesRef = useRef<Map<string, ISeriesApi<any>>>(new Map())
  const [timeframe, setTimeframe] = useState<'1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1D' | '1W' | '1M'>('1D')
  const [loading, setLoading] = useState(false)
  const [showIndicatorsMenu, setShowIndicatorsMenu] = useState(false)
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([])
  const [chartData, setChartData] = useState<CandleData[]>([])
  const { selectedStock } = useStore()

  useEffect(() => {
    if (!chartContainerRef.current) return

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: 'transparent' },
        textColor: '#d1d5db',
      },
      grid: {
        vertLines: { color: '#374151' },
        horzLines: { color: '#374151' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 500,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
      },
    })

    const candleSeries = chart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#ef4444',
      borderUpColor: '#10b981',
      borderDownColor: '#ef4444',
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    })

    chartRef.current = chart
    candleSeriesRef.current = candleSeries

    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        })
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.remove()
    }
  }, [])

  useEffect(() => {
    if (selectedStock && candleSeriesRef.current) {
      loadChartData()
    }
  }, [selectedStock, timeframe])

  useEffect(() => {
    if (chartData.length > 0) {
      updateIndicators()
    }
  }, [selectedIndicators, chartData])

  useEffect(() => {
    const interval = setInterval(() => {
      if (selectedStock && candleSeriesRef.current) {
        loadChartData()
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [selectedStock, timeframe])

  const loadChartData = async () => {
    if (!selectedStock || !candleSeriesRef.current) return

    setLoading(true)
    const data = await getHistoricalData(selectedStock, timeframe)

    if (data.length > 0) {
      setChartData(data)
      const formattedData = data.map((candle: CandleData) => ({
        time: Math.floor(candle.timestamp / 1000) as any,
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close,
      }))

      candleSeriesRef.current.setData(formattedData)
      chartRef.current?.timeScale().fitContent()
    }

    setLoading(false)
  }

  const updateIndicators = () => {
    if (!chartRef.current || chartData.length === 0) return

    indicatorSeriesRef.current.forEach((series) => {
      chartRef.current?.removeSeries(series)
    })
    indicatorSeriesRef.current.clear()

    const closes = chartData.map((d) => d.close)
    const highs = chartData.map((d) => d.high)
    const lows = chartData.map((d) => d.low)
    const volumes = chartData.map((d) => d.volume || 1000)

    selectedIndicators.forEach((indicatorId) => {
      const indicator = AVAILABLE_INDICATORS.find((i) => i.id === indicatorId)
      if (!indicator || indicator.category !== 'overlay') return

      let data: number[] | any = []

      if (indicatorId.startsWith('sma_')) {
        const period = parseInt(indicatorId.split('_')[1])
        data = indicators.calculateSMA(closes, period)
      } else if (indicatorId.startsWith('ema_')) {
        const period = parseInt(indicatorId.split('_')[1])
        data = indicators.calculateEMA(closes, period)
      } else if (indicatorId.startsWith('wma_')) {
        const period = parseInt(indicatorId.split('_')[1])
        data = indicators.calculateWMA(closes, period)
      } else if (indicatorId.startsWith('hull_')) {
        const period = parseInt(indicatorId.split('_')[1])
        data = indicators.calculateHullMA(closes, period)
      } else if (indicatorId === 'bb_20') {
        const bb = indicators.calculateBollingerBands(closes, 20, 2)
        const upperSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          title: 'BB Upper',
        })
        const middleSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 2,
          title: 'BB Middle',
        })
        const lowerSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          title: 'BB Lower',
        })

        const upperData = chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: bb.upper[i],
        })).filter((d) => !isNaN(d.value))

        const middleData = chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: bb.middle[i],
        })).filter((d) => !isNaN(d.value))

        const lowerData = chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: bb.lower[i],
        })).filter((d) => !isNaN(d.value))

        upperSeries.setData(upperData)
        middleSeries.setData(middleData)
        lowerSeries.setData(lowerData)

        indicatorSeriesRef.current.set(indicatorId + '_upper', upperSeries)
        indicatorSeriesRef.current.set(indicatorId + '_middle', middleSeries)
        indicatorSeriesRef.current.set(indicatorId + '_lower', lowerSeries)
        return
      } else if (indicatorId === 'psar') {
        data = indicators.calculateParabolicSAR(highs, lows, closes)
      } else if (indicatorId === 'vwap') {
        data = indicators.calculateVWAP(highs, lows, closes, volumes)
      } else if (indicatorId === 'supertrend') {
        const st = indicators.calculateSupertrend(highs, lows, closes)
        data = st.supertrend
      } else if (indicatorId === 'keltner_20') {
        const kc = indicators.calculateKeltnerChannels(highs, lows, closes, 20, 2)
        const upperSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          title: 'Keltner Upper',
        })
        const middleSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 2,
          title: 'Keltner Middle',
        })
        const lowerSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          title: 'Keltner Lower',
        })

        upperSeries.setData(chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: kc.upper[i],
        })).filter((d) => !isNaN(d.value)))

        middleSeries.setData(chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: kc.middle[i],
        })).filter((d) => !isNaN(d.value)))

        lowerSeries.setData(chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: kc.lower[i],
        })).filter((d) => !isNaN(d.value)))

        indicatorSeriesRef.current.set(indicatorId + '_upper', upperSeries)
        indicatorSeriesRef.current.set(indicatorId + '_middle', middleSeries)
        indicatorSeriesRef.current.set(indicatorId + '_lower', lowerSeries)
        return
      } else if (indicatorId === 'donchian_20') {
        const dc = indicators.calculateDonchianChannels(highs, lows, 20)
        const upperSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          title: 'Donchian Upper',
        })
        const middleSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 2,
          title: 'Donchian Middle',
        })
        const lowerSeries = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 1,
          title: 'Donchian Lower',
        })

        upperSeries.setData(chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: dc.upper[i],
        })).filter((d) => !isNaN(d.value)))

        middleSeries.setData(chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: dc.middle[i],
        })).filter((d) => !isNaN(d.value)))

        lowerSeries.setData(chartData.map((candle, i) => ({
          time: Math.floor(candle.timestamp / 1000) as any,
          value: dc.lower[i],
        })).filter((d) => !isNaN(d.value)))

        indicatorSeriesRef.current.set(indicatorId + '_upper', upperSeries)
        indicatorSeriesRef.current.set(indicatorId + '_middle', middleSeries)
        indicatorSeriesRef.current.set(indicatorId + '_lower', lowerSeries)
        return
      }

      if (Array.isArray(data) && data.length > 0) {
        const series = chartRef.current!.addLineSeries({
          color: indicator.color,
          lineWidth: 2,
          title: indicator.name,
        })

        const lineData = chartData
          .map((candle, i) => ({
            time: Math.floor(candle.timestamp / 1000) as any,
            value: data[i],
          }))
          .filter((d) => !isNaN(d.value))

        series.setData(lineData)
        indicatorSeriesRef.current.set(indicatorId, series)
      }
    })
  }

  const toggleIndicator = (indicatorId: string) => {
    setSelectedIndicators((prev) =>
      prev.includes(indicatorId)
        ? prev.filter((id) => id !== indicatorId)
        : [...prev, indicatorId]
    )
  }

  const timeframes: Array<{ value: '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1D' | '1W' | '1M'; label: string }> = [
    { value: '1m', label: '1m' },
    { value: '5m', label: '5m' },
    { value: '15m', label: '15m' },
    { value: '30m', label: '30m' },
    { value: '1h', label: '1h' },
    { value: '4h', label: '4h' },
    { value: '1D', label: '1d' },
    { value: '1W', label: '1w' },
    { value: '1M', label: '1mo' },
  ]

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 rounded-lg">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {selectedStock || 'Select a stock'}
            </h2>
            <div className="flex items-center space-x-1 text-xs text-orange-600 dark:text-orange-400 font-semibold">
              <span>SIMULATION</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Timeframe:</span>
              <div className="flex space-x-1">
                {timeframes.map((tf) => (
                  <button
                    key={tf.value}
                    onClick={() => setTimeframe(tf.value)}
                    className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                      timeframe === tf.value
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowIndicatorsMenu(!showIndicatorsMenu)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <span>Indicateurs ({selectedIndicators.length})</span>
                <ChevronDown size={16} />
              </button>

              {showIndicatorsMenu && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 max-h-96 overflow-y-auto">
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-2">
                      Overlay Indicators
                    </h3>
                    <div className="space-y-2 mb-4">
                      {AVAILABLE_INDICATORS.filter((i) => i.category === 'overlay').map((indicator) => (
                        <label
                          key={indicator.id}
                          className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded"
                        >
                          <input
                            type="checkbox"
                            checked={selectedIndicators.includes(indicator.id)}
                            onChange={() => toggleIndicator(indicator.id)}
                            className="w-4 h-4 text-blue-500 rounded"
                          />
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: indicator.color }}
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {indicator.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-900 bg-opacity-50 dark:bg-opacity-50 z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        )}
        {!selectedStock ? (
          <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            Select a stock from the screener to view the chart
          </div>
        ) : (
          <div ref={chartContainerRef} className="chart-container" />
        )}
      </div>
    </div>
  )
}
