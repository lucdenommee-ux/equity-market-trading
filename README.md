# EquityMarketTrading - Real-Time Stock Market Platform

Professional equity market trading platform with real-time data, advanced analytics, and comprehensive technical analysis.

## Features

### Real-Time Stock Screener
- Live stock quotes with 5-second refresh
- Search functionality across thousands of stocks
- Watchlist management
- Volume, price, and percentage change tracking
- 20+ popular stocks pre-loaded

### Interactive Heatmap
- Visual representation of market performance
- Color-coded by percentage change
- Real-time updates every 5 seconds
- Click to select stocks for detailed analysis
- Responsive grid layout

### Advanced Candlestick Charts
- Professional trading charts powered by Lightweight Charts
- Multiple timeframes: 1D, 1W, 1M, 3M, 1Y
- High-quality candlestick visualization
- Zoom and pan capabilities
- Real-time price updates

### 100+ Technical Indicators
Comprehensive indicator suite including:
- **Moving Averages**: SMA (5-200), EMA (5-200), WMA (10-20)
- **Momentum**: RSI (7-25), MACD, Stochastic (5-25), Williams %R, ROC, Momentum
- **Volatility**: Bollinger Bands (10-30), ATR (7-21)
- **Trend**: ADX, CCI (14-20)
- Buy/Sell/Neutral signals for each indicator
- Real-time calculation from live market data

### Market News Feed
- Latest market news from Polygon.io
- Article summaries and sources
- Time-based sorting
- Direct links to full articles
- 30-second refresh interval

### Professional UI/UX
- Dark/Light theme toggle
- Fully responsive design (mobile, tablet, desktop)
- Clean, modern interface
- Optimized for trading workflows
- Fast and smooth interactions

## Technical Architecture

### Stack
- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Charts**: Lightweight Charts for candlesticks
- **Data Sources**:
  - Polygon.io for real-time stock data
  - Alpha Vantage for additional market data
- **Database**: Supabase (PostgreSQL) for user preferences and watchlists
- **Theme**: next-themes for dark/light mode

### Performance
- 5-second refresh for live market data
- Optimized re-renders with React hooks
- Efficient state management
- Client-side caching
- Responsive design for all devices

### Data APIs
- **Polygon.io**: Real-time stock quotes, historical data, market news
- **Alpha Vantage**: Symbol search, additional market data
- Automatic fallback and error handling

## Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_POLYGON_API_KEY=your_polygon_api_key
NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key
```

### Development

```bash
npm run dev
```

Application will be available at http://localhost:3000

### Production Build

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

Configured for automatic deployments with `vercel.json`.

### Netlify

Configured with `netlify.toml` for Netlify deployments.

## API Keys

### Polygon.io
- Sign up at https://polygon.io
- Free tier: 5 API calls per minute
- Provides real-time stock data, historical data, and news

### Alpha Vantage
- Sign up at https://www.alphavantage.co
- Free tier: 5 API calls per minute, 500 per day
- Provides stock search and additional data

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own trading platform.

## Disclaimer

This platform is for informational and educational purposes only. It does not constitute financial advice. Always do your own research and consult with financial professionals before making investment decisions.

---

**Built with Next.js 14, Polygon.io, and modern web technologies**
