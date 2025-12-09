import React, { useState, useEffect, useRef } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  ReferenceLine, 
  Legend
} from 'recharts';
import { 
  RefreshCw, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  Activity, 
  DollarSign, 
  BarChart3,
  Info,
  Clock,
  History,
  PlayCircle,
  MinusCircle, 
  AlertTriangle,
  Database,
  Wifi,
  WifiOff,
  Coins,
  Cpu,
  Landmark,
  Zap,
  Globe,
  ArrowLeft,
  Euro,
  Key,
  ShoppingBag,
  HeartPulse,
  Layers,
  Wallet,
  PieChart,
  Trash2,
  Plus,
  RefreshCcw, // For updating portfolio prices
  Check, // For buy confirmation
  Search // For view icon
} from 'lucide-react';

// --- CONFIGURATION ---
//const API_KEY = 'd23646ceefab40799c9581be4312ab31'; 
// NEW:
const API_KEY = import.meta.env.VITE_TWELVE_DATA_KEY;
const RATE_LIMIT_MAX = 8; // Calls per minute for free tier

// --- CURATED DATABASE ---
const CURATED_ASSETS = [
  // US TECH
  { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'MSFT', name: 'Microsoft', sector: 'Technology', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'NVDA', name: 'NVIDIA', sector: 'Semiconductors', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'GOOGL', name: 'Alphabet', sector: 'Technology', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'AMZN', name: 'Amazon', sector: 'Retail', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'TSLA', name: 'Tesla', sector: 'Automotive', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'AMD', name: 'AMD', sector: 'Semiconductors', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'INTC', name: 'Intel', sector: 'Semiconductors', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'CRM', name: 'Salesforce', sector: 'Technology', type: 'stock', exchange: 'NYSE' },
  { symbol: 'ADBE', name: 'Adobe', sector: 'Technology', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'NFLX', name: 'Netflix', sector: 'Technology', type: 'stock', exchange: 'NASDAQ' },
  
  // US FINANCE
  { symbol: 'JPM', name: 'JPMorgan', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'V', name: 'Visa', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'MA', name: 'Mastercard', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'BAC', name: 'Bank of America', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'GS', name: 'Goldman Sachs', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'MS', name: 'Morgan Stanley', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'WFC', name: 'Wells Fargo', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'BLK', name: 'BlackRock', sector: 'Finance', type: 'stock', exchange: 'NYSE' },
  { symbol: 'AXP', name: 'American Express', sector: 'Finance', type: 'stock', exchange: 'NYSE' },

  // CONSUMER
  { symbol: 'WMT', name: 'Walmart', sector: 'Consumer', type: 'stock', exchange: 'NYSE' },
  { symbol: 'PG', name: 'Procter & Gamble', sector: 'Consumer', type: 'stock', exchange: 'NYSE' },
  { symbol: 'KO', name: 'Coca-Cola', sector: 'Consumer', type: 'stock', exchange: 'NYSE' },
  { symbol: 'PEP', name: 'PepsiCo', sector: 'Consumer', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'COST', name: 'Costco', sector: 'Consumer', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'MCD', name: 'McDonald\'s', sector: 'Consumer', type: 'stock', exchange: 'NYSE' },
  { symbol: 'NKE', name: 'Nike', sector: 'Consumer', type: 'stock', exchange: 'NYSE' },
  { symbol: 'SBUX', name: 'Starbucks', sector: 'Consumer', type: 'stock', exchange: 'NASDAQ' },
  { symbol: 'DIS', name: 'Disney', sector: 'Consumer', type: 'stock', exchange: 'NYSE' },

  // HEALTHCARE
  { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', type: 'stock', exchange: 'NYSE' },
  { symbol: 'LLY', name: 'Eli Lilly', sector: 'Healthcare', type: 'stock', exchange: 'NYSE' },
  { symbol: 'UNH', name: 'UnitedHealth', sector: 'Healthcare', type: 'stock', exchange: 'NYSE' },
  { symbol: 'PFE', name: 'Pfizer', sector: 'Healthcare', type: 'stock', exchange: 'NYSE' },
  { symbol: 'MRK', name: 'Merck & Co.', sector: 'Healthcare', type: 'stock', exchange: 'NYSE' },
  { symbol: 'ABBV', name: 'AbbVie', sector: 'Healthcare', type: 'stock', exchange: 'NYSE' },

  // ENERGY & INDUSTRIAL
  { symbol: 'XOM', name: 'Exxon Mobil', sector: 'Energy', type: 'stock', exchange: 'NYSE' },
  { symbol: 'CVX', name: 'Chevron', sector: 'Energy', type: 'stock', exchange: 'NYSE' },
  { symbol: 'GE', name: 'General Electric', sector: 'Industrial', type: 'stock', exchange: 'NYSE' },
  { symbol: 'CAT', name: 'Caterpillar', sector: 'Industrial', type: 'stock', exchange: 'NYSE' },
  { symbol: 'BA', name: 'Boeing', sector: 'Industrial', type: 'stock', exchange: 'NYSE' },
  { symbol: 'UPS', name: 'UPS', sector: 'Industrial', type: 'stock', exchange: 'NYSE' },

  // EUROPE
  { symbol: 'SIE', name: 'Siemens AG', sector: 'Europe', type: 'stock', exchange: 'XETRA' },
  { symbol: 'BMW', name: 'BMW', sector: 'Europe', type: 'stock', exchange: 'XETRA' },
  { symbol: 'SAP', name: 'SAP SE', sector: 'Europe', type: 'stock', exchange: 'XETRA' },
  { symbol: 'ALV', name: 'Allianz', sector: 'Europe', type: 'stock', exchange: 'XETRA' },
  { symbol: 'VOW3', name: 'Volkswagen', sector: 'Europe', type: 'stock', exchange: 'XETRA' },
  { symbol: 'MC', name: 'LVMH', sector: 'Europe', type: 'stock', exchange: 'Euronext Paris' },
  { symbol: 'OR', name: 'L\'Oréal', sector: 'Europe', type: 'stock', exchange: 'Euronext Paris' },
  { symbol: 'AIR', name: 'Airbus', sector: 'Europe', type: 'stock', exchange: 'Euronext Paris' },
  { symbol: 'TTE', name: 'TotalEnergies', sector: 'Europe', type: 'stock', exchange: 'Euronext Paris' },
  { symbol: 'HSBA', name: 'HSBC Holdings', sector: 'Europe', type: 'stock', exchange: 'LSE' },
  { symbol: 'BP', name: 'BP p.l.c.', sector: 'Europe', type: 'stock', exchange: 'LSE' },
  { symbol: 'AZN', name: 'AstraZeneca', sector: 'Europe', type: 'stock', exchange: 'LSE' },
  { symbol: 'SHEL', name: 'Shell', sector: 'Europe', type: 'stock', exchange: 'LSE' },

  // CRYPTO
  { symbol: 'BTC/USD', name: 'Bitcoin', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'ETH/USD', name: 'Ethereum', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'SOL/USD', name: 'Solana', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'ADA/USD', name: 'Cardano', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'XRP/USD', name: 'XRP', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'DOGE/USD', name: 'Dogecoin', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'DOT/USD', name: 'Polkadot', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'LINK/USD', name: 'Chainlink', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'LTC/USD', name: 'Litecoin', sector: 'Crypto', type: 'crypto', exchange: '' },
  { symbol: 'AVAX/USD', name: 'Avalanche', sector: 'Crypto', type: 'crypto', exchange: '' },
];

// Fallback generator
const generateHistory = (startPrice) => {
  let currentPrice = startPrice;
  const history = [];
  const days = 30;
  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.5) * (startPrice * 0.05);
    currentPrice += change;
    history.push({
      day: `Day ${i + 1}`,
      price: parseFloat(currentPrice.toFixed(2)),
    });
  }
  return history;
};

// --- TWELVE DATA API FETCH ---
const fetchLiveHistory = async (symbol, exchange) => {
  let url = `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=1day&outputsize=30&apikey=${API_KEY}`;
  if (exchange) url += `&exchange=${exchange}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.status === 'error') {
      console.warn("Twelve Data Error:", data.message);
      if (data.code === 429) return 'RATE_LIMIT'; 
      if (data.code === 401) return 'INVALID_KEY';
      return 'API_ERROR';
    }

    if (data.values && Array.isArray(data.values)) {
      const history = data.values.reverse().map((candle, index) => ({
        day: `Day ${index + 1}`,
        price: parseFloat(parseFloat(candle.close).toFixed(2))
      }));
      return history;
    }
    
    return 'NO_DATA';
  } catch (error) {
    console.error("Network Error", error);
    return 'NETWORK_ERROR';
  }
};

// Analysis Logic
const analyzeStock = (history) => {
  const latestPrice = history[history.length - 1].price;
  const startPrice = history[0].price;
  const sumPrice = history.reduce((acc, curr) => acc + curr.price, 0);
  const averagePrice = parseFloat((sumPrice / history.length).toFixed(2));
  
  const changes = [];
  for(let i=1; i<history.length; i++) {
    changes.push(history[i].price - history[i-1].price);
  }
  const gains = changes.filter(c => c > 0).reduce((a, b) => a + b, 0);
  const losses = Math.abs(changes.filter(c => c < 0).reduce((a, b) => a + b, 0));
  
  let rsi = 50;
  if (losses === 0) rsi = 100;
  else if (gains === 0) rsi = 0;
  else {
    const rs = gains / losses;
    rsi = Math.floor(100 - (100 / (1 + rs)));
  }
  
  const isUptrend = latestPrice > startPrice;
  const volatility = Math.abs((latestPrice - startPrice) / startPrice) * 100;

  let score = 0;
  const reasons = [];

  if (rsi < 30) { score += 3; reasons.push({ type: 'bullish', text: `RSI is ${rsi} (Oversold). Bounce potential.` }); }
  else if (rsi < 45) { score += 1; reasons.push({ type: 'bullish', text: `RSI is ${rsi} (Bullish).` }); }
  else if (rsi > 70) { score -= 3; reasons.push({ type: 'bearish', text: `RSI is ${rsi} (Overbought). Correction risk.` }); }
  else if (rsi > 55) { score -= 1; reasons.push({ type: 'bearish', text: `RSI is ${rsi} (Bearish).` }); }
  else { reasons.push({ type: 'neutral', text: `RSI is ${rsi} (Neutral).` }); }

  if (isUptrend) { score += 2; reasons.push({ type: 'bullish', text: 'Price in 30-day uptrend.' }); }
  else { score -= 2; reasons.push({ type: 'bearish', text: 'Price in 30-day downtrend.' }); }

  if (volatility > 20) { score -= 1; reasons.push({ type: 'warning', text: 'High volatility (>20%).' }); }

  let timeHorizon = "Medium Term";
  if (volatility > 15) timeHorizon = "Short Term (< 2 Weeks)";
  else if (isUptrend && volatility < 8) timeHorizon = "Long Term (1 Year+)";

  let verdict = 'HOLD';
  if (score >= 4) verdict = 'STRONG BUY';
  else if (score >= 2) verdict = 'BUY';
  else if (score >= -1) verdict = 'HOLD';
  else if (score >= -3) verdict = 'LEAVE';
  else verdict = 'STRONG LEAVE';
  
  return { rsi, isUptrend, volatility: volatility.toFixed(1), score, reasons, verdict, timeHorizon, history, latestPrice, averagePrice };
};

const getVerdictStyles = (verdict) => {
  switch (verdict) {
    case 'STRONG BUY': return { bg: 'bg-emerald-500/20', border: 'border-emerald-500', text: 'text-emerald-400', icon: CheckCircle2 };
    case 'BUY': return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/50', text: 'text-emerald-300', icon: CheckCircle2 };
    case 'HOLD': return { bg: 'bg-amber-500/10', border: 'border-amber-500/50', text: 'text-amber-400', icon: MinusCircle };
    case 'LEAVE': return { bg: 'bg-orange-500/10', border: 'border-orange-500/50', text: 'text-orange-400', icon: XCircle };
    case 'STRONG LEAVE': return { bg: 'bg-rose-500/20', border: 'border-rose-500', text: 'text-rose-500', icon: AlertTriangle };
    default: return { bg: 'bg-slate-700/50', border: 'border-slate-600', text: 'text-slate-300', icon: Info };
  }
};

const fetchCompanyDescription = async (companyName) => {
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(companyName)}&format=json&origin=*`;
    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();
    if (searchData.query && searchData.query.search.length > 0) {
      const pageTitle = searchData.query.search[0].title;
      const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(pageTitle)}`;
      const summaryRes = await fetch(summaryUrl);
      const summaryData = await summaryRes.json();
      if (summaryData.extract) return summaryData.extract.length > 250 ? summaryData.extract.substring(0, 250) + "..." : summaryData.extract;
    }
    return null;
  } catch (error) { return null; }
};

const InfoTooltip = ({ text, width = "w-56" }) => (
  <span className="group relative inline-block ml-1 align-middle">
    <Info className="w-4 h-4 text-slate-500 hover:text-indigo-400 cursor-help" />
    <span className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 ${width} p-3 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-300 shadow-xl hidden group-hover:block z-50 pointer-events-none`}>
      {text}
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-r border-b border-slate-700 rotate-45"></span>
    </span>
  </span>
);

const CategoryCard = ({ icon: Icon, title, count, live, onClick, subtext }) => (
  <button 
    onClick={onClick}
    className="bg-slate-800 border border-slate-700 p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-slate-750 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group w-full text-left relative overflow-hidden"
  >
    <div className="p-4 bg-slate-900 rounded-full group-hover:scale-110 transition-transform z-10">
      <Icon className="w-8 h-8 text-indigo-400" />
    </div>
    <div className="text-center z-10">
      <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
      <p className="text-xs text-slate-400 mb-2">{subtext || `${count} Curated Assets`}</p>
      <span className={`text-[10px] px-2 py-1 rounded-full border ${live ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-500/10 border-slate-500/30 text-slate-400'}`}>
        {live ? '● Live Data' : '● Live (Curated)'}
      </span>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  </button>
);

// --- COMPONENT: TOAST NOTIFICATION ---
const Toast = ({ message, visible }) => (
  <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 transition-all duration-300 z-50 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
    <CheckCircle2 className="w-5 h-5" />
    <span className="font-bold text-sm">{message}</span>
  </div>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('filter'); 
  const [selectedCategory, setSelectedCategory] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [stockData, setStockData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [buyHistory, setBuyHistory] = useState([]);
  const [activePool, setActivePool] = useState([]); 
  const [statusMessage, setStatusMessage] = useState("Ready to Spin");
  const [isLive, setIsLive] = useState(false); 
  const [dynamicPoolLoaded, setDynamicPoolLoaded] = useState(false);
  const [dynamicPool, setDynamicPool] = useState([]);
  
  // --- GAMIFICATION STATE ---
  const [walletBalance, setWalletBalance] = useState(10000);
  const [portfolio, setPortfolio] = useState([]);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  
  // --- API TRACKING ---
  const [apiUsage, setApiUsage] = useState([]); // Stores timestamps of calls

  // Load Wallet/Portfolio from LocalStorage on mount
  useEffect(() => {
    const savedBalance = localStorage.getItem('mr_balance');
    const savedPortfolio = localStorage.getItem('mr_portfolio');
    if (savedBalance) setWalletBalance(parseFloat(savedBalance));
    if (savedPortfolio) setPortfolio(JSON.parse(savedPortfolio));
  }, []);

  // Save on change
  useEffect(() => {
    localStorage.setItem('mr_balance', walletBalance.toString());
    localStorage.setItem('mr_portfolio', JSON.stringify(portfolio));
  }, [walletBalance, portfolio]);

  // Clean up API usage logs (remove calls older than 60s)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setApiUsage(prev => prev.filter(time => now - time < 60000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const trackApiCall = () => {
    setApiUsage(prev => [...prev, Date.now()]);
  };

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBuy = () => {
    if (!analysis || !stockData) return;
    
    // Safety check: Prevent buying simulated data
    if (!isLive) {
      alert("Cannot buy assets on simulated data.");
      return;
    }
    
    // Simple Buy Logic: Buy $1000 worth (or remaining balance if less)
    const investmentAmount = Math.min(1000, walletBalance);
    
    if (investmentAmount <= 0) {
      alert("You are out of fake money! Sell some assets or reset.");
      return;
    }

    const shares = investmentAmount / analysis.latestPrice;
    
    const newAsset = {
      id: Date.now(),
      symbol: stockData.symbol,
      name: stockData.name,
      buyPrice: analysis.latestPrice,
      currentPrice: analysis.latestPrice, // Initial current price is same as buy
      quantity: shares,
      investment: investmentAmount,
      date: new Date().toLocaleDateString(),
      type: stockData.type,
      exchange: stockData.exchange
    };

    setPortfolio([newAsset, ...portfolio]);
    setWalletBalance(prev => prev - investmentAmount);
    triggerToast(`Bought $${investmentAmount} of ${stockData.symbol}`);
  };

  const handleSell = (id) => {
    const asset = portfolio.find(p => p.id === id);
    if (!asset) return;

    // Use the stored currentPrice for the sell value
    const sellPrice = asset.currentPrice * asset.quantity;
    
    setWalletBalance(prev => prev + sellPrice);
    setPortfolio(portfolio.filter(p => p.id !== id));
    triggerToast(`Sold ${asset.symbol} for $${sellPrice.toFixed(0)}`);
  };

  const handleSellAllPosition = () => {
    if (!stockData) return;
    
    const assetsToSell = portfolio.filter(p => p.symbol === stockData.symbol);
    if (assetsToSell.length === 0) return;

    let totalSale = 0;
    assetsToSell.forEach(asset => {
        // Assume current card price is the latest price
        const saleValue = analysis.latestPrice * asset.quantity;
        totalSale += saleValue;
    });

    setWalletBalance(prev => prev + totalSale);
    setPortfolio(prev => prev.filter(p => p.symbol !== stockData.symbol));
    triggerToast(`Sold all ${stockData.symbol} for $${totalSale.toFixed(0)}`);
  };

  const handleRefreshAsset = async (id, symbol, exchange) => {
    // Check limit before firing
    if (apiUsage.length >= RATE_LIMIT_MAX) {
      triggerToast("API Limit Reached. Wait a moment.");
      return;
    }

    trackApiCall(); // Log the call
    
    try {
      const history = await fetchLiveHistory(symbol, exchange);
      
      if (Array.isArray(history) && history.length > 0) {
        const latestPrice = history[history.length - 1].price;
        
        setPortfolio(prev => prev.map(item => {
          if (item.id === id) {
            return { ...item, currentPrice: latestPrice };
          }
          return item;
        }));
        
        triggerToast(`Updated ${symbol} Price: $${latestPrice}`);
      } else {
        triggerToast("Update Failed. Try again.");
      }
    } catch (e) {
      triggerToast("Update Failed. Error.");
    }
  };

  // View asset from wallet
  const handleViewAsset = (portfolioItem) => {
    // Hide portfolio
    setShowPortfolio(false);
    // Trigger analysis for this item
    const target = {
        symbol: portfolioItem.symbol,
        name: portfolioItem.name,
        type: portfolioItem.type,
        exchange: portfolioItem.exchange
    };
    performAnalysis(target);
    setCurrentScreen('roulette');
  };

  const handleResetWallet = () => {
    if(confirm("Reset wallet to $10,000? All trades will be lost.")) {
      setWalletBalance(10000);
      setPortfolio([]);
    }
  };

  // --- EXISTING LOGIC ---
  useEffect(() => {
    const fetchDynamicPool = async () => {
      try {
        const response = await fetch(`https://api.twelvedata.com/stocks?exchange=NASDAQ&type=common%20stock`);
        const data = await response.json();
        if (data.data && Array.isArray(data.data)) {
          const formatted = data.data.map(item => ({
            symbol: item.symbol,
            name: item.name,
            sector: 'Dynamic Market',
            type: 'stock',
            exchange: 'NASDAQ'
          }));
          setDynamicPool(formatted);
          setDynamicPoolLoaded(true);
        }
      } catch (err) { console.warn("Failed to load dynamic pool."); }
    };
    fetchDynamicPool();
  }, []);

  const handleCategorySelect = (category) => {
    let pool = [];
    if (category === 'All') {
      if (dynamicPoolLoaded && dynamicPool.length > 0) {
        pool = dynamicPool;
        setStatusMessage(`Filter: All Markets (Pool: ${pool.length.toLocaleString()})`);
      } else {
        pool = CURATED_ASSETS;
        setStatusMessage(`Filter: Curated All`);
      }
    } else {
      pool = CURATED_ASSETS.filter(asset => asset.sector === category || (category === 'Stock' && asset.type === 'stock'));
      setStatusMessage(`Filter: ${category}`);
    }
    if (pool.length === 0) pool = CURATED_ASSETS;
    setActivePool(pool);
    setSelectedCategory(category);
    setCurrentScreen('roulette');
  };

  const performAnalysis = async (targetStock = null) => {
    // Rate limit check
    if (apiUsage.length >= RATE_LIMIT_MAX) {
      setStatusMessage("⚠️ Rate Limit Hit. Switching to Sim...");
    }

    setLoading(true);
    setStockData(null);
    setAnalysis(null);
    setIsLive(false);
    
    // Only track call if we are likely to use API (not forcing sim)
    if (apiUsage.length < RATE_LIMIT_MAX) {
      setStatusMessage("Connecting to Twelve Data...");
      trackApiCall(); 
    }

    let stockToAnalyze = targetStock;
    if (!stockToAnalyze) {
      stockToAnalyze = activePool[Math.floor(Math.random() * activePool.length)];
    }

    const delayPromise = new Promise(resolve => setTimeout(resolve, 800));
    let descriptionPromise = Promise.resolve(stockToAnalyze.description);
    if (!stockToAnalyze.description) {
      descriptionPromise = fetchCompanyDescription(stockToAnalyze.name);
    }

    try {
      let [_, fetchedDescription, liveHistory] = await Promise.all([
        delayPromise, 
        descriptionPromise,
        // Only fetch if we have quota
        apiUsage.length < RATE_LIMIT_MAX 
          ? fetchLiveHistory(stockToAnalyze.symbol, stockToAnalyze.exchange)
          : Promise.resolve('RATE_LIMIT')
      ]);
      
      if ((liveHistory === 'NO_DATA' || liveHistory === 'API_ERROR') && !targetStock) {
        for (let i = 0; i < 3; i++) {
           if (apiUsage.length >= RATE_LIMIT_MAX) break;
           const retryStock = activePool[Math.floor(Math.random() * activePool.length)];
           trackApiCall();
           const retryHistory = await fetchLiveHistory(retryStock.symbol, retryStock.exchange);
           if (Array.isArray(retryHistory)) {
             liveHistory = retryHistory;
             stockToAnalyze = retryStock;
             fetchedDescription = await fetchCompanyDescription(retryStock.name);
             break;
           }
        }
      }

      let history = liveHistory;
      let usingRealData = true;

      if (!Array.isArray(history)) {
        usingRealData = false;
        switch(history) {
          case 'RATE_LIMIT': setStatusMessage("⚠️ Rate Limit (8/min). Using Simulation."); break;
          case 'INVALID_KEY': setStatusMessage("⚠️ Invalid API Key. Using Simulation."); break;
          case 'NO_DATA': setStatusMessage("⚠️ No Data Found. Using Simulation."); break;
          default: setStatusMessage("⚠️ API Error. Using Simulation.");
        }
        const basePrice = Math.floor(Math.random() * 990) + 10;
        history = generateHistory(basePrice);
      } else {
        setStatusMessage(`✅ Live Data: ${stockToAnalyze.symbol}`);
      }
      
      const result = analyzeStock(history);
      setIsLive(usingRealData);

      const sector = stockToAnalyze.sector || 'Unknown';
      const description = fetchedDescription || `${stockToAnalyze.name}. A ${sector} asset.`;

      const newStockData = {
        symbol: stockToAnalyze.symbol, 
        name: stockToAnalyze.name,
        sector: sector,
        type: stockToAnalyze.type,
        exchange: stockToAnalyze.exchange,
        description: description
      };

      setStockData(newStockData);
      setAnalysis(result);

      if (result.verdict.includes('BUY')) {
        setBuyHistory(prev => [{
          symbol: newStockData.symbol,
          name: newStockData.name,
          sector: newStockData.sector,
          type: newStockData.type,
          exchange: newStockData.exchange,
          price: result.latestPrice,
          score: result.score,
          timeHorizon: result.timeHorizon,
          verdict: result.verdict, 
          isLive: usingRealData,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }, ...prev].slice(0, 10));
      }
    } catch (e) {
      console.error("Error", e);
      setStatusMessage("Critical Error. Restart.");
    } finally {
      setLoading(false);
    }
  };

  const handleRandomize = () => performAnalysis(null);
  const handleRespin = (item) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const stockToSpin = CURATED_ASSETS.find(a => a.symbol === item.symbol) || item;
    performAnalysis(stockToSpin);
  };

  const verdictStyle = analysis ? getVerdictStyles(analysis.verdict) : {};

  // Calculate Net Worth
  const investmentsValue = portfolio.reduce((acc, item) => acc + (item.currentPrice * item.quantity), 0);
  const netWorth = walletBalance + investmentsValue;

  // Check if current stock is owned
  const ownedAssets = stockData ? portfolio.filter(p => p.symbol === stockData.symbol) : [];
  const totalOwnedValue = ownedAssets.reduce((acc, item) => acc + (analysis ? analysis.latestPrice * item.quantity : 0), 0);
  const isOwned = ownedAssets.length > 0;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 md:p-8">
      {/* Toast */}
      <Toast message={toastMsg} visible={showToast} />

      {/* HEADER */}
      <header className="max-w-2xl mx-auto flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">MarketRoulette</h1>
            {/* API LIMIT TRACKER */}
            <div className="flex items-center gap-2 mt-1">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">API Limit</div>
              <div className="flex gap-0.5">
                {[...Array(RATE_LIMIT_MAX)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-3 rounded-sm ${i < apiUsage.length ? 'bg-rose-500' : 'bg-slate-700'}`} 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          {/* WALLET BUTTON */}
          <button 
            onClick={() => setShowPortfolio(!showPortfolio)}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-xs font-bold transition-colors ${showPortfolio ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'}`}
          >
            <Wallet className="w-3 h-3" /> 
            {showPortfolio ? 'Close' : `$${walletBalance.toLocaleString(undefined, {maximumFractionDigits:0})}`}
          </button>

          {currentScreen === 'roulette' && !showPortfolio && (
            <button 
              onClick={() => { setCurrentScreen('filter'); setStockData(null); setStatusMessage("Select a Market"); }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-bold transition-colors"
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
          )}
        </div>
      </header>

      {/* --- PORTFOLIO VIEW --- */}
      {showPortfolio && (
        <main className="max-w-2xl mx-auto mb-8 animate-in fade-in slide-in-from-top-4">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <PieChart className="w-6 h-6 text-indigo-400" /> Paper Portfolio
              </h2>
              <button onClick={handleResetWallet} className="text-xs text-rose-400 hover:text-rose-300 underline">Reset Account</button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-500 uppercase font-bold">Cash Balance</p>
                <p className="text-2xl font-mono text-emerald-400">${walletBalance.toLocaleString(undefined, {maximumFractionDigits:0})}</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-500 uppercase font-bold">Total Net Worth</p>
                <p className="text-2xl font-mono text-indigo-400">${netWorth.toLocaleString(undefined, {maximumFractionDigits:0})}</p>
              </div>
            </div>
            
            {portfolio.length === 0 ? (
              <div className="text-center py-10 text-slate-500 border-t border-slate-700/50">
                <p>Your portfolio is empty.</p>
                <p className="text-sm mt-2">Spin the wheel and click "Buy" to start trading.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-12 text-[10px] text-slate-500 uppercase font-bold px-4 gap-2">
                  <span className="col-span-3">Asset</span>
                  <span className="col-span-2 text-right">Avg Buy</span>
                  <span className="col-span-2 text-right">Current</span>
                  <span className="col-span-2 text-right">P/L</span>
                  <span className="col-span-3 text-right">Actions</span>
                </div>
                {portfolio.map((item) => {
                  const gain = (item.currentPrice - item.buyPrice) * item.quantity;
                  const percent = ((item.currentPrice - item.buyPrice) / item.buyPrice) * 100;
                  return (
                    <div 
                      key={item.id} 
                      className="grid grid-cols-12 items-center bg-slate-900/30 p-3 rounded-xl border border-slate-700/50 hover:border-indigo-500/50 hover:bg-slate-800 transition-colors gap-2 group cursor-pointer"
                      onClick={() => handleViewAsset(item)} // CLICK TO VIEW CHART
                    >
                      <div className="col-span-3 overflow-hidden">
                        <div className="font-bold text-white text-sm truncate flex items-center gap-1">
                          {item.symbol}
                          <Search className="w-3 h-3 text-slate-500 opacity-0 group-hover:opacity-100" />
                        </div>
                        <div className="text-[9px] text-slate-400 truncate">{item.name}</div>
                      </div>
                      <div className="col-span-2 text-slate-400 font-mono text-xs text-right">${item.buyPrice.toFixed(0)}</div>
                      <div className="col-span-2 text-white font-mono text-xs text-right">${item.currentPrice.toFixed(0)}</div>
                      <div className={`col-span-2 font-mono text-xs text-right ${gain >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {gain >= 0 ? '+' : ''}{percent.toFixed(1)}%
                      </div>
                      <div className="col-span-3 text-right flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => handleRefreshAsset(item.id, item.symbol, item.exchange)}
                          className="p-2 bg-slate-700 hover:bg-indigo-600 hover:text-white rounded-lg text-slate-400 transition-colors"
                          title="Update Price"
                        >
                          <RefreshCcw className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => handleSell(item.id)}
                          className="p-2 bg-slate-700 hover:bg-rose-600 hover:text-white rounded-lg text-slate-400 transition-colors"
                          title="Sell Asset"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      )}

      {/* --- SCREEN 1: FILTER SELECTION --- */}
      {!showPortfolio && currentScreen === 'filter' && (
        <main className="max-w-4xl mx-auto">
          {API_KEY === 'demo' && (
            <div className="mb-8 p-4 bg-amber-900/30 border border-amber-500/30 rounded-xl flex items-start gap-4">
              <Key className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-amber-200">API Key Required for Live Data</h3>
                <p className="text-sm text-amber-200/80 mt-1">
                  The app is currently in Demo mode (Only AAPL works). To get live data for all stocks, 
                  edit the code and replace <code>const API_KEY = 'demo'</code> with your free key from 
                  <a href="https://twelvedata.com" target="_blank" className="underline ml-1">twelvedata.com</a>.
                </p>
              </div>
            </div>
          )}

          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-white mb-4">MarketRoulette</h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              Spin the wheel to find random market opportunities. Start with a virtual <b>$10,000</b>.
            </p>
          </div>

          {/* SURPRISE ME HERO SECTION */}
          <div className="mb-12">
             <button 
                onClick={() => handleCategorySelect('All')} 
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border border-indigo-400/30 p-8 rounded-3xl flex flex-col items-center gap-4 shadow-2xl shadow-indigo-900/20 transition-all group active:scale-[0.99]"
              >
                <div className="p-6 bg-white/10 rounded-full group-hover:scale-110 transition-transform backdrop-blur-sm">
                  <RefreshCw className="w-12 h-12 text-white" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-black text-white mb-2">Surprise Me</h3>
                  <p className="text-indigo-100 mb-1">
                    {dynamicPoolLoaded ? `Spin from ${dynamicPool.length.toLocaleString()} Global Assets` : `Spin from ${CURATED_ASSETS.length} Curated Assets`}
                  </p>
                  <span className="text-xs bg-black/20 px-3 py-1 rounded-full text-indigo-200">
                    Full Market Access
                  </span>
                </div>
              </button>
          </div>

          {/* SUB CATEGORIES */}
          <div>
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6 text-center">Or Explore Specific Sectors</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <CategoryCard icon={Coins} title="Crypto" count={CURATED_ASSETS.filter(a => a.type === 'crypto').length} live={true} onClick={() => handleCategorySelect('Crypto')} />
              <CategoryCard icon={Cpu} title="US Tech" count={CURATED_ASSETS.filter(a => a.sector === 'Technology' || a.sector === 'Semiconductors').length} live={true} onClick={() => handleCategorySelect('Technology')} />
              <CategoryCard icon={Landmark} title="US Finance" count={CURATED_ASSETS.filter(a => a.sector === 'Finance').length} live={true} onClick={() => handleCategorySelect('Finance')} />
              <CategoryCard icon={ShoppingBag} title="Consumer" count={CURATED_ASSETS.filter(a => a.sector === 'Consumer').length} live={true} onClick={() => handleCategorySelect('Consumer')} />
              <CategoryCard icon={HeartPulse} title="Healthcare" count={CURATED_ASSETS.filter(a => a.sector === 'Healthcare').length} live={true} onClick={() => handleCategorySelect('Healthcare')} />
              <CategoryCard icon={Zap} title="Energy & Ind." count={CURATED_ASSETS.filter(a => a.sector === 'Energy' || a.sector === 'Industrial').length} live={true} onClick={() => handleCategorySelect('Energy')} />
              <CategoryCard icon={Euro} title="Europe" count={CURATED_ASSETS.filter(a => a.sector === 'Europe').length} live={true} onClick={() => handleCategorySelect('Europe')} />
            </div>
          </div>
        </main>
      )}

      {/* --- SCREEN 2: ROULETTE / ANALYSIS --- */}
      {!showPortfolio && currentScreen === 'roulette' && (
        <main className="max-w-2xl mx-auto space-y-6">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-200">{selectedCategory === 'All' ? 'Global Market' : selectedCategory} Spot Analysis</h2>
                <p className="text-slate-500 text-sm">Powered by Twelve Data</p>
              </div>
              <button
                onClick={handleRandomize}
                disabled={loading}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all transform active:scale-95 ${loading ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25'}`}
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Scanning...' : 'Spin the Wheel'}
              </button>
            </div>

            <div className="p-6 md:p-8 min-h-[400px]">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center space-y-4 py-20 animate-pulse">
                  <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-slate-400">Fetching live market data...</p>
                </div>
              ) : stockData && analysis ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-slate-700 text-indigo-300 rounded-full text-xs font-bold mb-2 tracking-wide uppercase">{stockData.sector}</span>
                      <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-1">{stockData.symbol}</h1>
                      <div className="flex items-center gap-2">
                        <p className="text-slate-400 text-lg">{stockData.name}</p>
                        <InfoTooltip text={stockData.description} width="w-72" />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-white flex items-center justify-end gap-1"><DollarSign className="w-5 h-5 text-slate-400" />{analysis.latestPrice.toFixed(2)}</p>
                      <p className={`flex items-center justify-end gap-1 font-medium ${analysis.isUptrend ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {analysis.isUptrend ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {analysis.isUptrend ? '+Uptrend' : '-Downtrend'}
                      </p>
                    </div>
                  </div>

                  <div className="h-64 w-full bg-slate-800/50 rounded-xl relative overflow-hidden group">
                    <div className={`absolute top-2 right-2 z-10 backdrop-blur-sm border rounded-lg px-2 py-1 text-[10px] flex items-center gap-1 shadow-lg ${isLive ? 'bg-emerald-900/60 border-emerald-500/30 text-emerald-100' : 'bg-amber-900/60 border-amber-500/30 text-amber-100'}`}>
                      {isLive ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                      {isLive ? "Data: Live (Twelve Data)" : "Data: Simulated (Fallback)"}
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={analysis.history} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={analysis.isUptrend ? "#10b981" : "#f43f5e"} stopOpacity={0.3}/>
                            <stop offset="95%" stopColor={analysis.isUptrend ? "#10b981" : "#f43f5e"} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis hide dataKey="day" />
                        <YAxis 
                          domain={['auto', 'auto']} 
                          tick={{ fill: '#94a3b8', fontSize: 11 }}
                          tickFormatter={(value) => `$${value}`}
                          width={60}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} itemStyle={{ color: '#fff' }} formatter={(value) => [`$${value}`, 'Price']} />
                        <ReferenceLine y={analysis.averagePrice} stroke="#94a3b8" strokeDasharray="3 3" label={{ position: 'insideTopRight', value: 'AVG', fill: '#94a3b8', fontSize: 10 }} />
                        <Area type="monotone" dataKey="price" stroke={analysis.isUptrend ? "#10b981" : "#f43f5e"} strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-slate-700/30 p-4 rounded-2xl border border-slate-700">
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1 flex items-center">RSI (14)<InfoTooltip text="Relative Strength Index. Below 30 is 'Oversold'." /></div>
                      <div className="flex items-baseline gap-2"><span className={`text-2xl font-bold ${analysis.rsi > 70 ? 'text-rose-400' : analysis.rsi < 30 ? 'text-emerald-400' : 'text-slate-200'}`}>{analysis.rsi}</span><span className="text-xs text-slate-500">/ 100</span></div>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-2xl border border-slate-700">
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1 flex items-center">Volatility<InfoTooltip text="Price fluctuation range." /></div>
                      <div className="flex items-baseline gap-2"><span className="text-2xl font-bold text-slate-200">{analysis.volatility}%</span></div>
                    </div>
                    <div className="col-span-2 md:col-span-1 bg-slate-700/30 p-4 rounded-2xl border border-slate-700">
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1 flex items-center">Tech Score<InfoTooltip text="Aggregate Buy/Sell signal score." /></div>
                      <div className="flex items-baseline gap-2"><span className={`text-2xl font-bold ${analysis.score > 0 ? 'text-emerald-400' : analysis.score < 0 ? 'text-rose-400' : 'text-amber-400'}`}>{analysis.score > 0 ? '+' : ''}{analysis.score}</span></div>
                    </div>
                  </div>

                  <div className={`rounded-2xl p-6 border-2 transition-all ${verdictStyle.bg} ${verdictStyle.border}`}>
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        {React.createElement(verdictStyle.icon, { className: `w-10 h-10 ${verdictStyle.text}` })}
                        <div>
                          <p className="text-sm font-bold uppercase tracking-wider text-slate-400">AI Verdict</p>
                          <h3 className={`text-3xl font-black ${verdictStyle.text}`}>{analysis.verdict}</h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {/* BUY / SELL BUTTON */}
                        {isOwned ? (
                          <div className="flex flex-col items-end">
                            <span className="text-[10px] uppercase font-bold text-emerald-400 mb-1">You Own: ${totalOwnedValue.toLocaleString()}</span>
                            <button 
                              onClick={handleSellAllPosition}
                              className="bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-rose-900/20 transition-all active:scale-95 text-sm"
                            >
                              <DollarSign className="w-4 h-4" />
                              Sell Position
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={handleBuy}
                            disabled={!isLive}
                            className={`${!isLive ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20'} px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95 text-sm`}
                            title={!isLive ? "Trading disabled for simulated data" : "Buy $1k"}
                          >
                            <Plus className="w-4 h-4" />
                            Buy $1k
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      {analysis.reasons.map((reason, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${reason.type === 'bullish' ? 'bg-emerald-400' : reason.type === 'bearish' ? 'bg-rose-400' : 'bg-slate-400'}`} />
                          <span className="text-slate-300">{reason.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center space-y-4 py-20 text-slate-500">
                  <div className="p-4 bg-slate-800/50 rounded-full mb-2"><RefreshCw className="w-10 h-10 opacity-50" /></div>
                  <p>Press "Spin the Wheel" to find a random {selectedCategory === 'All' ? 'Asset' : selectedCategory}</p>
                </div>
              )}
            </div>
          </div>

          {buyHistory.length > 0 && (
            <div className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden p-6 shadow-xl animate-in fade-in slide-in-from-bottom-8">
              <div className="flex items-center gap-2 mb-4 text-slate-200">
                <History className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-lg">Recent Opportunities</h3>
                <span className="text-xs text-slate-500 ml-auto font-normal">Click row to re-spin</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-700/50">
                    <tr><th className="px-4 py-3 rounded-l-lg">Time</th><th className="px-4 py-3">Ticker</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Score</th><th className="px-4 py-3">Verdict</th><th className="px-4 py-3 rounded-r-lg">Horizon</th></tr>
                  </thead>
                  <tbody>
                    {buyHistory.map((item, index) => (
                      <tr key={index} onClick={() => handleRespin(item)} className="border-b border-slate-700/50 hover:bg-slate-700/40 hover:cursor-pointer transition-all active:scale-[0.99]" title="Click to analyze this stock again">
                        <td className="px-4 py-3 font-mono text-slate-400 flex items-center gap-2"><PlayCircle className="w-3 h-3 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />{item.timestamp}</td>
                        <td className="px-4 py-3 font-bold text-indigo-300">{item.symbol.includes('/') ? item.symbol : item.symbol}</td>
                        <td className="px-4 py-3">${item.price.toFixed(2)}</td>
                        <td className="px-4 py-3 text-emerald-400 font-bold">+{item.score}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs font-bold ${item.verdict === 'STRONG BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/10 text-emerald-300'}`}>{item.verdict}</span></td>
                        <td className="px-4 py-3 text-slate-300">{item.timeHorizon}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-8 text-center border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-8 text-xs text-slate-500 max-w-2xl mx-auto">
              <div className="text-left">
                <p className="font-bold text-slate-400 mb-1 flex items-center gap-1"><Database className="w-3 h-3" /> Data Sources</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Global Data: <span className="text-emerald-400">Twelve Data (API)</span></li>
                  <li>Descriptions: <span className="text-slate-400">Wikipedia</span></li>
                </ul>
              </div>
              <div className="text-left max-w-xs">
                <p className="font-bold text-slate-400 mb-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Disclaimer</p>
                <p>This application is for educational purposes. Do not make financial decisions based on these results.</p>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}