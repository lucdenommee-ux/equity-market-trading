import { create } from 'zustand'

interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
}

interface StoreState {
  watchlist: string[]
  selectedStock: string | null
  stocks: Stock[]
  filterMarketCap: [number, number]
  filterVolume: [number, number]
  filterChange: [number, number]
  refreshInterval: number
  addToWatchlist: (symbol: string) => void
  removeFromWatchlist: (symbol: string) => void
  setSelectedStock: (symbol: string | null) => void
  setStocks: (stocks: Stock[]) => void
  setFilterMarketCap: (range: [number, number]) => void
  setFilterVolume: (range: [number, number]) => void
  setFilterChange: (range: [number, number]) => void
}

export const useStore = create<StoreState>((set) => ({
  watchlist: [],
  selectedStock: null,
  stocks: [],
  filterMarketCap: [0, 10000000000000],
  filterVolume: [0, 1000000000],
  filterChange: [-100, 100],
  refreshInterval: 5000,
  addToWatchlist: (symbol) =>
    set((state) => ({
      watchlist: Array.from(new Set([...state.watchlist, symbol])),
    })),
  removeFromWatchlist: (symbol) =>
    set((state) => ({
      watchlist: state.watchlist.filter((s) => s !== symbol),
    })),
  setSelectedStock: (symbol) => set({ selectedStock: symbol }),
  setStocks: (stocks) => set({ stocks }),
  setFilterMarketCap: (range) => set({ filterMarketCap: range }),
  setFilterVolume: (range) => set({ filterVolume: range }),
  setFilterChange: (range) => set({ filterChange: range }),
}))
