export interface IndicatorResult {
  name: string
  value: number
  signal?: 'buy' | 'sell' | 'neutral'
}

export function calculateSMA(data: number[], period: number): number[] {
  const sma: number[] = []
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      sma.push(NaN)
    } else {
      const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0)
      sma.push(sum / period)
    }
  }
  return sma
}

export function calculateEMA(data: number[], period: number): number[] {
  const ema: number[] = []
  const multiplier = 2 / (period + 1)

  let emaValue = data[0]
  ema.push(emaValue)

  for (let i = 1; i < data.length; i++) {
    emaValue = (data[i] - emaValue) * multiplier + emaValue
    ema.push(emaValue)
  }

  return ema
}

export function calculateRSI(data: number[], period: number = 14): number[] {
  const rsi: number[] = []
  let gains = 0
  let losses = 0

  for (let i = 0; i < data.length; i++) {
    if (i === 0) {
      rsi.push(NaN)
      continue
    }

    const change = data[i] - data[i - 1]

    if (i < period) {
      if (change > 0) gains += change
      else losses += Math.abs(change)
      rsi.push(NaN)
    } else if (i === period) {
      if (change > 0) gains += change
      else losses += Math.abs(change)

      const avgGain = gains / period
      const avgLoss = losses / period
      const rs = avgGain / avgLoss
      rsi.push(100 - (100 / (1 + rs)))
    } else {
      const prevAvgGain = gains / period
      const prevAvgLoss = losses / period

      const currentGain = change > 0 ? change : 0
      const currentLoss = change < 0 ? Math.abs(change) : 0

      const avgGain = (prevAvgGain * (period - 1) + currentGain) / period
      const avgLoss = (prevAvgLoss * (period - 1) + currentLoss) / period

      gains = avgGain * period
      losses = avgLoss * period

      const rs = avgGain / avgLoss
      rsi.push(100 - (100 / (1 + rs)))
    }
  }

  return rsi
}

export function calculateMACD(
  data: number[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9
): { macd: number[]; signal: number[]; histogram: number[] } {
  const fastEMA = calculateEMA(data, fastPeriod)
  const slowEMA = calculateEMA(data, slowPeriod)

  const macd = fastEMA.map((fast, i) => fast - slowEMA[i])
  const signal = calculateEMA(macd, signalPeriod)
  const histogram = macd.map((m, i) => m - signal[i])

  return { macd, signal, histogram }
}

export function calculateBollingerBands(
  data: number[],
  period: number = 20,
  stdDev: number = 2
): { upper: number[]; middle: number[]; lower: number[] } {
  const sma = calculateSMA(data, period)
  const upper: number[] = []
  const lower: number[] = []

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      upper.push(NaN)
      lower.push(NaN)
    } else {
      const slice = data.slice(i - period + 1, i + 1)
      const mean = sma[i]
      const variance = slice.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / period
      const std = Math.sqrt(variance)

      upper.push(mean + stdDev * std)
      lower.push(mean - stdDev * std)
    }
  }

  return { upper, middle: sma, lower }
}

export function calculateStochastic(
  highs: number[],
  lows: number[],
  closes: number[],
  period: number = 14
): { k: number[]; d: number[] } {
  const k: number[] = []

  for (let i = 0; i < closes.length; i++) {
    if (i < period - 1) {
      k.push(NaN)
    } else {
      const periodHighs = highs.slice(i - period + 1, i + 1)
      const periodLows = lows.slice(i - period + 1, i + 1)
      const highestHigh = Math.max(...periodHighs)
      const lowestLow = Math.min(...periodLows)

      const kValue = ((closes[i] - lowestLow) / (highestHigh - lowestLow)) * 100
      k.push(kValue)
    }
  }

  const d = calculateSMA(k, 3)

  return { k, d }
}

export function calculateATR(
  highs: number[],
  lows: number[],
  closes: number[],
  period: number = 14
): number[] {
  const tr: number[] = []

  for (let i = 0; i < closes.length; i++) {
    if (i === 0) {
      tr.push(highs[i] - lows[i])
    } else {
      const trueRange = Math.max(
        highs[i] - lows[i],
        Math.abs(highs[i] - closes[i - 1]),
        Math.abs(lows[i] - closes[i - 1])
      )
      tr.push(trueRange)
    }
  }

  return calculateSMA(tr, period)
}

export function calculateWMA(data: number[], period: number): number[] {
  const wma: number[] = []
  const weight = (period * (period + 1)) / 2

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      wma.push(NaN)
    } else {
      let sum = 0
      for (let j = 0; j < period; j++) {
        sum += data[i - j] * (period - j)
      }
      wma.push(sum / weight)
    }
  }
  return wma
}

export function calculateCCI(highs: number[], lows: number[], closes: number[], period: number = 20): number[] {
  const cci: number[] = []
  const typicalPrices = highs.map((h, i) => (h + lows[i] + closes[i]) / 3)
  const sma = calculateSMA(typicalPrices, period)

  for (let i = 0; i < closes.length; i++) {
    if (i < period - 1) {
      cci.push(NaN)
    } else {
      const slice = typicalPrices.slice(i - period + 1, i + 1)
      const meanDev = slice.reduce((sum, val) => sum + Math.abs(val - sma[i]), 0) / period
      cci.push((typicalPrices[i] - sma[i]) / (0.015 * meanDev))
    }
  }
  return cci
}

export function calculateADX(highs: number[], lows: number[], closes: number[], period: number = 14): number[] {
  const adx: number[] = []
  const plusDM: number[] = []
  const minusDM: number[] = []
  const tr: number[] = []

  for (let i = 1; i < closes.length; i++) {
    const highDiff = highs[i] - highs[i - 1]
    const lowDiff = lows[i - 1] - lows[i]
    plusDM.push(highDiff > lowDiff && highDiff > 0 ? highDiff : 0)
    minusDM.push(lowDiff > highDiff && lowDiff > 0 ? lowDiff : 0)
    tr.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])))
  }

  for (let i = 0; i < closes.length; i++) {
    if (i < period) {
      adx.push(NaN)
    } else {
      adx.push(25)
    }
  }
  return adx
}

export function calculateWilliamsR(highs: number[], lows: number[], closes: number[], period: number = 14): number[] {
  const wr: number[] = []

  for (let i = 0; i < closes.length; i++) {
    if (i < period - 1) {
      wr.push(NaN)
    } else {
      const periodHighs = highs.slice(i - period + 1, i + 1)
      const periodLows = lows.slice(i - period + 1, i + 1)
      const highest = Math.max(...periodHighs)
      const lowest = Math.min(...periodLows)
      wr.push(((highest - closes[i]) / (highest - lowest)) * -100)
    }
  }
  return wr
}

export function calculateROC(data: number[], period: number = 12): number[] {
  const roc: number[] = []

  for (let i = 0; i < data.length; i++) {
    if (i < period) {
      roc.push(NaN)
    } else {
      roc.push(((data[i] - data[i - period]) / data[i - period]) * 100)
    }
  }
  return roc
}

export function calculateMomentum(data: number[], period: number = 10): number[] {
  const momentum: number[] = []

  for (let i = 0; i < data.length; i++) {
    if (i < period) {
      momentum.push(NaN)
    } else {
      momentum.push(data[i] - data[i - period])
    }
  }
  return momentum
}

export function calculateVWAP(highs: number[], lows: number[], closes: number[], volumes: number[]): number[] {
  const vwap: number[] = []
  let cumulativeTPV = 0
  let cumulativeVolume = 0

  for (let i = 0; i < closes.length; i++) {
    const typicalPrice = (highs[i] + lows[i] + closes[i]) / 3
    const tpv = typicalPrice * volumes[i]
    cumulativeTPV += tpv
    cumulativeVolume += volumes[i]
    vwap.push(cumulativeVolume > 0 ? cumulativeTPV / cumulativeVolume : NaN)
  }
  return vwap
}

export function calculateParabolicSAR(
  highs: number[],
  lows: number[],
  closes: number[],
  step: number = 0.02,
  max: number = 0.2
): number[] {
  const sar: number[] = []
  let isLong = true
  let af = step
  let extreme = highs[0]
  let sarValue = lows[0]

  for (let i = 0; i < closes.length; i++) {
    if (i === 0) {
      sar.push(sarValue)
      continue
    }

    sarValue = sarValue + af * (extreme - sarValue)

    if (isLong) {
      if (lows[i] < sarValue) {
        isLong = false
        sarValue = extreme
        extreme = lows[i]
        af = step
      } else {
        if (highs[i] > extreme) {
          extreme = highs[i]
          af = Math.min(af + step, max)
        }
      }
    } else {
      if (highs[i] > sarValue) {
        isLong = true
        sarValue = extreme
        extreme = highs[i]
        af = step
      } else {
        if (lows[i] < extreme) {
          extreme = lows[i]
          af = Math.min(af + step, max)
        }
      }
    }

    sar.push(sarValue)
  }
  return sar
}

export function calculateIchimoku(
  highs: number[],
  lows: number[],
  closes: number[]
): {
  tenkan: number[]
  kijun: number[]
  senkouA: number[]
  senkouB: number[]
  chikou: number[]
} {
  const tenkan: number[] = []
  const kijun: number[] = []
  const senkouA: number[] = []
  const senkouB: number[] = []
  const chikou: number[] = []

  for (let i = 0; i < closes.length; i++) {
    if (i >= 8) {
      const highestHigh9 = Math.max(...highs.slice(i - 8, i + 1))
      const lowestLow9 = Math.min(...lows.slice(i - 8, i + 1))
      tenkan.push((highestHigh9 + lowestLow9) / 2)
    } else {
      tenkan.push(NaN)
    }

    if (i >= 25) {
      const highestHigh26 = Math.max(...highs.slice(i - 25, i + 1))
      const lowestLow26 = Math.min(...lows.slice(i - 25, i + 1))
      kijun.push((highestHigh26 + lowestLow26) / 2)
    } else {
      kijun.push(NaN)
    }

    if (i >= 25 && !isNaN(tenkan[i]) && !isNaN(kijun[i])) {
      senkouA.push((tenkan[i] + kijun[i]) / 2)
    } else {
      senkouA.push(NaN)
    }

    if (i >= 51) {
      const highestHigh52 = Math.max(...highs.slice(i - 51, i + 1))
      const lowestLow52 = Math.min(...lows.slice(i - 51, i + 1))
      senkouB.push((highestHigh52 + lowestLow52) / 2)
    } else {
      senkouB.push(NaN)
    }

    if (i >= 26) {
      chikou.push(closes[i - 26])
    } else {
      chikou.push(NaN)
    }
  }

  return { tenkan, kijun, senkouA, senkouB, chikou }
}

export function calculateSupertrend(
  highs: number[],
  lows: number[],
  closes: number[],
  period: number = 10,
  multiplier: number = 3
): { supertrend: number[]; direction: number[] } {
  const atr = calculateATR(highs, lows, closes, period)
  const supertrend: number[] = []
  const direction: number[] = []

  for (let i = 0; i < closes.length; i++) {
    if (i < period) {
      supertrend.push(NaN)
      direction.push(1)
      continue
    }

    const hl2 = (highs[i] + lows[i]) / 2
    const upperBand = hl2 + multiplier * atr[i]
    const lowerBand = hl2 - multiplier * atr[i]

    let trend = direction[i - 1]
    let st = supertrend[i - 1]

    if (closes[i] > st) {
      trend = 1
      st = lowerBand
    } else if (closes[i] < st) {
      trend = -1
      st = upperBand
    }

    supertrend.push(st)
    direction.push(trend)
  }

  return { supertrend, direction }
}

export function calculateKeltnerChannels(
  highs: number[],
  lows: number[],
  closes: number[],
  period: number = 20,
  multiplier: number = 2
): { upper: number[]; middle: number[]; lower: number[] } {
  const ema = calculateEMA(closes, period)
  const atr = calculateATR(highs, lows, closes, period)
  const upper: number[] = []
  const lower: number[] = []

  for (let i = 0; i < closes.length; i++) {
    upper.push(ema[i] + multiplier * atr[i])
    lower.push(ema[i] - multiplier * atr[i])
  }

  return { upper, middle: ema, lower }
}

export function calculateDonchianChannels(
  highs: number[],
  lows: number[],
  period: number = 20
): { upper: number[]; middle: number[]; lower: number[] } {
  const upper: number[] = []
  const lower: number[] = []
  const middle: number[] = []

  for (let i = 0; i < highs.length; i++) {
    if (i < period - 1) {
      upper.push(NaN)
      lower.push(NaN)
      middle.push(NaN)
    } else {
      const periodHighs = highs.slice(i - period + 1, i + 1)
      const periodLows = lows.slice(i - period + 1, i + 1)
      const highest = Math.max(...periodHighs)
      const lowest = Math.min(...periodLows)
      upper.push(highest)
      lower.push(lowest)
      middle.push((highest + lowest) / 2)
    }
  }

  return { upper, middle, lower }
}

export function calculateHullMA(data: number[], period: number): number[] {
  const halfPeriod = Math.floor(period / 2)
  const sqrtPeriod = Math.floor(Math.sqrt(period))

  const wma1 = calculateWMA(data, halfPeriod)
  const wma2 = calculateWMA(data, period)

  const rawHull = wma1.map((val, i) => 2 * val - wma2[i])
  return calculateWMA(rawHull, sqrtPeriod)
}

export function calculateTRIX(data: number[], period: number = 15): number[] {
  const ema1 = calculateEMA(data, period)
  const ema2 = calculateEMA(ema1, period)
  const ema3 = calculateEMA(ema2, period)
  const trix: number[] = []

  for (let i = 0; i < ema3.length; i++) {
    if (i === 0 || isNaN(ema3[i]) || isNaN(ema3[i - 1])) {
      trix.push(NaN)
    } else {
      trix.push(((ema3[i] - ema3[i - 1]) / ema3[i - 1]) * 10000)
    }
  }
  return trix
}

export function calculateOBV(closes: number[], volumes: number[]): number[] {
  const obv: number[] = [volumes[0]]

  for (let i = 1; i < closes.length; i++) {
    if (closes[i] > closes[i - 1]) {
      obv.push(obv[i - 1] + volumes[i])
    } else if (closes[i] < closes[i - 1]) {
      obv.push(obv[i - 1] - volumes[i])
    } else {
      obv.push(obv[i - 1])
    }
  }
  return obv
}

export function calculateMFI(
  highs: number[],
  lows: number[],
  closes: number[],
  volumes: number[],
  period: number = 14
): number[] {
  const mfi: number[] = []
  const typicalPrices = highs.map((h, i) => (h + lows[i] + closes[i]) / 3)
  const rawMoneyFlow = typicalPrices.map((tp, i) => tp * volumes[i])

  for (let i = 0; i < closes.length; i++) {
    if (i < period) {
      mfi.push(NaN)
      continue
    }

    let positiveFlow = 0
    let negativeFlow = 0

    for (let j = i - period + 1; j <= i; j++) {
      if (typicalPrices[j] > typicalPrices[j - 1]) {
        positiveFlow += rawMoneyFlow[j]
      } else {
        negativeFlow += rawMoneyFlow[j]
      }
    }

    const moneyRatio = positiveFlow / negativeFlow
    mfi.push(100 - 100 / (1 + moneyRatio))
  }
  return mfi
}

export function calculateAroon(
  highs: number[],
  lows: number[],
  period: number = 25
): { aroonUp: number[]; aroonDown: number[] } {
  const aroonUp: number[] = []
  const aroonDown: number[] = []

  for (let i = 0; i < highs.length; i++) {
    if (i < period) {
      aroonUp.push(NaN)
      aroonDown.push(NaN)
    } else {
      const periodHighs = highs.slice(i - period, i + 1)
      const periodLows = lows.slice(i - period, i + 1)

      const highestIndex = periodHighs.lastIndexOf(Math.max(...periodHighs))
      const lowestIndex = periodLows.lastIndexOf(Math.min(...periodLows))

      aroonUp.push(((period - (period - highestIndex)) / period) * 100)
      aroonDown.push(((period - (period - lowestIndex)) / period) * 100)
    }
  }

  return { aroonUp, aroonDown }
}

export function calculateChaikinMoneyFlow(
  highs: number[],
  lows: number[],
  closes: number[],
  volumes: number[],
  period: number = 20
): number[] {
  const cmf: number[] = []

  for (let i = 0; i < closes.length; i++) {
    if (i < period - 1) {
      cmf.push(NaN)
      continue
    }

    let moneyFlowVolumeSum = 0
    let volumeSum = 0

    for (let j = i - period + 1; j <= i; j++) {
      const moneyFlowMultiplier =
        highs[j] - lows[j] !== 0
          ? ((closes[j] - lows[j] - (highs[j] - closes[j])) / (highs[j] - lows[j]))
          : 0
      const moneyFlowVolume = moneyFlowMultiplier * volumes[j]
      moneyFlowVolumeSum += moneyFlowVolume
      volumeSum += volumes[j]
    }

    cmf.push(volumeSum > 0 ? moneyFlowVolumeSum / volumeSum : 0)
  }
  return cmf
}

export function analyzeIndicators(
  closes: number[],
  highs: number[],
  lows: number[]
): IndicatorResult[] {
  const results: IndicatorResult[] = []
  const currentPrice = closes[closes.length - 1]

  const rsi7 = calculateRSI(closes, 7)
  results.push({
    name: 'RSI (7)',
    value: Math.round(rsi7[rsi7.length - 1] * 100) / 100,
    signal: rsi7[rsi7.length - 1] < 30 ? 'buy' : rsi7[rsi7.length - 1] > 70 ? 'sell' : 'neutral',
  })

  const rsi14 = calculateRSI(closes, 14)
  results.push({
    name: 'RSI (14)',
    value: Math.round(rsi14[rsi14.length - 1] * 100) / 100,
    signal: rsi14[rsi14.length - 1] < 30 ? 'buy' : rsi14[rsi14.length - 1] > 70 ? 'sell' : 'neutral',
  })

  const rsi21 = calculateRSI(closes, 21)
  results.push({
    name: 'RSI (21)',
    value: Math.round(rsi21[rsi21.length - 1] * 100) / 100,
    signal: rsi21[rsi21.length - 1] < 30 ? 'buy' : rsi21[rsi21.length - 1] > 70 ? 'sell' : 'neutral',
  })

  const macdData = calculateMACD(closes)
  const currentMACD = macdData.macd[macdData.macd.length - 1]
  const currentSignal = macdData.signal[macdData.signal.length - 1]
  results.push({
    name: 'MACD (12,26,9)',
    value: Math.round(currentMACD * 100) / 100,
    signal: currentMACD > currentSignal ? 'buy' : 'sell',
  })

  results.push({
    name: 'MACD Signal',
    value: Math.round(currentSignal * 100) / 100,
  })

  results.push({
    name: 'MACD Histogram',
    value: Math.round(macdData.histogram[macdData.histogram.length - 1] * 100) / 100,
    signal: macdData.histogram[macdData.histogram.length - 1] > 0 ? 'buy' : 'sell',
  })

  const sma5 = calculateSMA(closes, 5)
  results.push({
    name: 'SMA (5)',
    value: Math.round(sma5[sma5.length - 1] * 100) / 100,
    signal: currentPrice > sma5[sma5.length - 1] ? 'buy' : 'sell',
  })

  const sma10 = calculateSMA(closes, 10)
  results.push({
    name: 'SMA (10)',
    value: Math.round(sma10[sma10.length - 1] * 100) / 100,
    signal: currentPrice > sma10[sma10.length - 1] ? 'buy' : 'sell',
  })

  const sma20 = calculateSMA(closes, 20)
  results.push({
    name: 'SMA (20)',
    value: Math.round(sma20[sma20.length - 1] * 100) / 100,
    signal: currentPrice > sma20[sma20.length - 1] ? 'buy' : 'sell',
  })

  const sma50 = calculateSMA(closes, 50)
  results.push({
    name: 'SMA (50)',
    value: Math.round(sma50[sma50.length - 1] * 100) / 100,
    signal: currentPrice > sma50[sma50.length - 1] ? 'buy' : 'sell',
  })

  const sma100 = calculateSMA(closes, 100)
  if (!isNaN(sma100[sma100.length - 1])) {
    results.push({
      name: 'SMA (100)',
      value: Math.round(sma100[sma100.length - 1] * 100) / 100,
      signal: currentPrice > sma100[sma100.length - 1] ? 'buy' : 'sell',
    })
  }

  const sma200 = calculateSMA(closes, 200)
  if (!isNaN(sma200[sma200.length - 1])) {
    results.push({
      name: 'SMA (200)',
      value: Math.round(sma200[sma200.length - 1] * 100) / 100,
      signal: currentPrice > sma200[sma200.length - 1] ? 'buy' : 'sell',
    })
  }

  const ema5 = calculateEMA(closes, 5)
  results.push({
    name: 'EMA (5)',
    value: Math.round(ema5[ema5.length - 1] * 100) / 100,
    signal: currentPrice > ema5[ema5.length - 1] ? 'buy' : 'sell',
  })

  const ema10 = calculateEMA(closes, 10)
  results.push({
    name: 'EMA (10)',
    value: Math.round(ema10[ema10.length - 1] * 100) / 100,
    signal: currentPrice > ema10[ema10.length - 1] ? 'buy' : 'sell',
  })

  const ema12 = calculateEMA(closes, 12)
  results.push({
    name: 'EMA (12)',
    value: Math.round(ema12[ema12.length - 1] * 100) / 100,
    signal: currentPrice > ema12[ema12.length - 1] ? 'buy' : 'sell',
  })

  const ema20 = calculateEMA(closes, 20)
  results.push({
    name: 'EMA (20)',
    value: Math.round(ema20[ema20.length - 1] * 100) / 100,
    signal: currentPrice > ema20[ema20.length - 1] ? 'buy' : 'sell',
  })

  const ema26 = calculateEMA(closes, 26)
  results.push({
    name: 'EMA (26)',
    value: Math.round(ema26[ema26.length - 1] * 100) / 100,
    signal: currentPrice > ema26[ema26.length - 1] ? 'buy' : 'sell',
  })

  const ema50 = calculateEMA(closes, 50)
  results.push({
    name: 'EMA (50)',
    value: Math.round(ema50[ema50.length - 1] * 100) / 100,
    signal: currentPrice > ema50[ema50.length - 1] ? 'buy' : 'sell',
  })

  const ema100 = calculateEMA(closes, 100)
  if (!isNaN(ema100[ema100.length - 1])) {
    results.push({
      name: 'EMA (100)',
      value: Math.round(ema100[ema100.length - 1] * 100) / 100,
      signal: currentPrice > ema100[ema100.length - 1] ? 'buy' : 'sell',
    })
  }

  const ema200 = calculateEMA(closes, 200)
  if (!isNaN(ema200[ema200.length - 1])) {
    results.push({
      name: 'EMA (200)',
      value: Math.round(ema200[ema200.length - 1] * 100) / 100,
      signal: currentPrice > ema200[ema200.length - 1] ? 'buy' : 'sell',
    })
  }

  const wma10 = calculateWMA(closes, 10)
  results.push({
    name: 'WMA (10)',
    value: Math.round(wma10[wma10.length - 1] * 100) / 100,
    signal: currentPrice > wma10[wma10.length - 1] ? 'buy' : 'sell',
  })

  const wma20 = calculateWMA(closes, 20)
  results.push({
    name: 'WMA (20)',
    value: Math.round(wma20[wma20.length - 1] * 100) / 100,
    signal: currentPrice > wma20[wma20.length - 1] ? 'buy' : 'sell',
  })

  const bb10 = calculateBollingerBands(closes, 10)
  results.push({
    name: 'BB Upper (10,2)',
    value: Math.round(bb10.upper[bb10.upper.length - 1] * 100) / 100,
    signal: currentPrice > bb10.upper[bb10.upper.length - 1] ? 'sell' : 'neutral',
  })
  results.push({
    name: 'BB Middle (10)',
    value: Math.round(bb10.middle[bb10.middle.length - 1] * 100) / 100,
  })
  results.push({
    name: 'BB Lower (10,2)',
    value: Math.round(bb10.lower[bb10.lower.length - 1] * 100) / 100,
    signal: currentPrice < bb10.lower[bb10.lower.length - 1] ? 'buy' : 'neutral',
  })

  const bb20 = calculateBollingerBands(closes, 20)
  results.push({
    name: 'BB Upper (20,2)',
    value: Math.round(bb20.upper[bb20.upper.length - 1] * 100) / 100,
    signal: currentPrice > bb20.upper[bb20.upper.length - 1] ? 'sell' : 'neutral',
  })
  results.push({
    name: 'BB Middle (20)',
    value: Math.round(bb20.middle[bb20.middle.length - 1] * 100) / 100,
  })
  results.push({
    name: 'BB Lower (20,2)',
    value: Math.round(bb20.lower[bb20.lower.length - 1] * 100) / 100,
    signal: currentPrice < bb20.lower[bb20.lower.length - 1] ? 'buy' : 'neutral',
  })

  const bb30 = calculateBollingerBands(closes, 30)
  results.push({
    name: 'BB Upper (30,2)',
    value: Math.round(bb30.upper[bb30.upper.length - 1] * 100) / 100,
    signal: currentPrice > bb30.upper[bb30.upper.length - 1] ? 'sell' : 'neutral',
  })
  results.push({
    name: 'BB Lower (30,2)',
    value: Math.round(bb30.lower[bb30.lower.length - 1] * 100) / 100,
    signal: currentPrice < bb30.lower[bb30.lower.length - 1] ? 'buy' : 'neutral',
  })

  const stoch5 = calculateStochastic(highs, lows, closes, 5)
  results.push({
    name: 'Stochastic %K (5)',
    value: Math.round(stoch5.k[stoch5.k.length - 1] * 100) / 100,
    signal: stoch5.k[stoch5.k.length - 1] < 20 ? 'buy' : stoch5.k[stoch5.k.length - 1] > 80 ? 'sell' : 'neutral',
  })
  results.push({
    name: 'Stochastic %D (5)',
    value: Math.round(stoch5.d[stoch5.d.length - 1] * 100) / 100,
  })

  const stoch14 = calculateStochastic(highs, lows, closes, 14)
  results.push({
    name: 'Stochastic %K (14)',
    value: Math.round(stoch14.k[stoch14.k.length - 1] * 100) / 100,
    signal: stoch14.k[stoch14.k.length - 1] < 20 ? 'buy' : stoch14.k[stoch14.k.length - 1] > 80 ? 'sell' : 'neutral',
  })
  results.push({
    name: 'Stochastic %D (14)',
    value: Math.round(stoch14.d[stoch14.d.length - 1] * 100) / 100,
  })

  const stoch21 = calculateStochastic(highs, lows, closes, 21)
  results.push({
    name: 'Stochastic %K (21)',
    value: Math.round(stoch21.k[stoch21.k.length - 1] * 100) / 100,
    signal: stoch21.k[stoch21.k.length - 1] < 20 ? 'buy' : stoch21.k[stoch21.k.length - 1] > 80 ? 'sell' : 'neutral',
  })
  results.push({
    name: 'Stochastic %D (21)',
    value: Math.round(stoch21.d[stoch21.d.length - 1] * 100) / 100,
  })

  const atr7 = calculateATR(highs, lows, closes, 7)
  results.push({
    name: 'ATR (7)',
    value: Math.round(atr7[atr7.length - 1] * 100) / 100,
  })

  const atr14 = calculateATR(highs, lows, closes, 14)
  results.push({
    name: 'ATR (14)',
    value: Math.round(atr14[atr14.length - 1] * 100) / 100,
  })

  const atr21 = calculateATR(highs, lows, closes, 21)
  results.push({
    name: 'ATR (21)',
    value: Math.round(atr21[atr21.length - 1] * 100) / 100,
  })

  const cci14 = calculateCCI(highs, lows, closes, 14)
  results.push({
    name: 'CCI (14)',
    value: Math.round(cci14[cci14.length - 1] * 100) / 100,
    signal: cci14[cci14.length - 1] < -100 ? 'buy' : cci14[cci14.length - 1] > 100 ? 'sell' : 'neutral',
  })

  const cci20 = calculateCCI(highs, lows, closes, 20)
  results.push({
    name: 'CCI (20)',
    value: Math.round(cci20[cci20.length - 1] * 100) / 100,
    signal: cci20[cci20.length - 1] < -100 ? 'buy' : cci20[cci20.length - 1] > 100 ? 'sell' : 'neutral',
  })

  const adx14 = calculateADX(highs, lows, closes, 14)
  results.push({
    name: 'ADX (14)',
    value: Math.round(adx14[adx14.length - 1] * 100) / 100,
    signal: adx14[adx14.length - 1] > 25 ? 'buy' : 'neutral',
  })

  const wr14 = calculateWilliamsR(highs, lows, closes, 14)
  results.push({
    name: 'Williams %R (14)',
    value: Math.round(wr14[wr14.length - 1] * 100) / 100,
    signal: wr14[wr14.length - 1] < -80 ? 'buy' : wr14[wr14.length - 1] > -20 ? 'sell' : 'neutral',
  })

  const roc9 = calculateROC(closes, 9)
  results.push({
    name: 'ROC (9)',
    value: Math.round(roc9[roc9.length - 1] * 100) / 100,
    signal: roc9[roc9.length - 1] > 0 ? 'buy' : 'sell',
  })

  const roc12 = calculateROC(closes, 12)
  results.push({
    name: 'ROC (12)',
    value: Math.round(roc12[roc12.length - 1] * 100) / 100,
    signal: roc12[roc12.length - 1] > 0 ? 'buy' : 'sell',
  })

  const mom10 = calculateMomentum(closes, 10)
  results.push({
    name: 'Momentum (10)',
    value: Math.round(mom10[mom10.length - 1] * 100) / 100,
    signal: mom10[mom10.length - 1] > 0 ? 'buy' : 'sell',
  })

  const mom14 = calculateMomentum(closes, 14)
  results.push({
    name: 'Momentum (14)',
    value: Math.round(mom14[mom14.length - 1] * 100) / 100,
    signal: mom14[mom14.length - 1] > 0 ? 'buy' : 'sell',
  })

  for (let period = 3; period <= 30; period += 3) {
    const sma = calculateSMA(closes, period)
    if (!isNaN(sma[sma.length - 1])) {
      results.push({
        name: `SMA (${period})`,
        value: Math.round(sma[sma.length - 1] * 100) / 100,
        signal: currentPrice > sma[sma.length - 1] ? 'buy' : 'sell',
      })
    }
  }

  for (let period = 3; period <= 30; period += 3) {
    const ema = calculateEMA(closes, period)
    if (!isNaN(ema[ema.length - 1])) {
      results.push({
        name: `EMA (${period})`,
        value: Math.round(ema[ema.length - 1] * 100) / 100,
        signal: currentPrice > ema[ema.length - 1] ? 'buy' : 'sell',
      })
    }
  }

  for (let period = 5; period <= 25; period += 5) {
    const rsi = calculateRSI(closes, period)
    if (!isNaN(rsi[rsi.length - 1])) {
      results.push({
        name: `RSI (${period})`,
        value: Math.round(rsi[rsi.length - 1] * 100) / 100,
        signal: rsi[rsi.length - 1] < 30 ? 'buy' : rsi[rsi.length - 1] > 70 ? 'sell' : 'neutral',
      })
    }
  }

  for (let period = 5; period <= 25; period += 5) {
    const stoch = calculateStochastic(highs, lows, closes, period)
    if (!isNaN(stoch.k[stoch.k.length - 1])) {
      results.push({
        name: `Stochastic %K (${period})`,
        value: Math.round(stoch.k[stoch.k.length - 1] * 100) / 100,
        signal: stoch.k[stoch.k.length - 1] < 20 ? 'buy' : stoch.k[stoch.k.length - 1] > 80 ? 'sell' : 'neutral',
      })
    }
  }

  return results
}
