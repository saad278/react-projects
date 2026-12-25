
import React, { useEffect, useMemo, useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import {
  LayoutDashboard, BriefcaseBusiness, CandlestickChart, Star,
  ArrowLeftRight, Settings, Search, Bell, Plus, TrendingUp,
  TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, Menu,
  X, ChevronDown, Clock, Activity, DollarSign, CircleHelp
} from "lucide-react";
import "./App.css";

const initialStocks = [
  { symbol: "AAPL", name: "Apple Inc.", price: 278.32, change: 1.82, sector: "Technology", color: "#a3a3a3" },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 512.45, change: 0.94, sector: "Technology", color: "#58a6ff" },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 186.75, change: 3.42, sector: "Technology", color: "#82c91e" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 342.18, change: -1.25, sector: "Automotive", color: "#ef4444" },
  { symbol: "AMZN", name: "Amazon.com", price: 228.67, change: 1.14, sector: "Consumer", color: "#f59e0b" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 194.28, change: -0.42, sector: "Technology", color: "#4285f4" },
  { symbol: "META", name: "Meta Platforms", price: 691.35, change: 2.15, sector: "Technology", color: "#1687ef" },
  { symbol: "NFLX", name: "Netflix Inc.", price: 121.84, change: 0.68, sector: "Entertainment", color: "#e50914" }
];

const initialHoldings = [
  { symbol: "AAPL", shares: 24, average: 245.20 },
  { symbol: "NVDA", shares: 35, average: 159.80 },
  { symbol: "MSFT", shares: 12, average: 478.50 },
  { symbol: "AMZN", shares: 18, average: 205.30 }
];

const money = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
    maximumFractionDigits: 2
  }).format(value);

const number = (value) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function makeChartData(base, range) {
  const count = range === "1D" ? 24 : range === "1W" ? 7 : range === "1M" ? 30 : range === "1Y" ? 12 : 20;
  const labels = range === "1D"
    ? Array.from({ length: count }, (_, i) => `${i}:00`)
    : range === "1W"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : range === "1Y"
        ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        : Array.from({ length: count }, (_, i) => `Day ${i + 1}`);

  return labels.map((label, i) => ({
    label,
    price: Number((base * (0.91 + i / count * 0.09 + Math.sin(i * 1.3) * 0.012)).toFixed(2))
  }));
}

function App() {
  const [page, setPage] = useState("Overview");
  const [stocks] = useState(initialStocks);
  const [holdings, setHoldings] = useState(() => load("tf-holdings", initialHoldings));
  const [cash, setCash] = useState(() => load("tf-cash", 12500));
  const [watchlist, setWatchlist] = useState(() => load("tf-watchlist", ["AAPL", "NVDA", "MSFT", "TSLA", "AMZN"]));
  const [transactions, setTransactions] = useState(() => load("tf-transactions", []));
  const [selectedStock, setSelectedStock] = useState("AAPL");
  const [range, setRange] = useState("1M");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(false);
  const [tradeSide, setTradeSide] = useState("Buy");
  const [tradeSymbol, setTradeSymbol] = useState("AAPL");
  const [quantity, setQuantity] = useState("1");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem("tf-holdings", JSON.stringify(holdings)), [holdings]);
  useEffect(() => localStorage.setItem("tf-cash", JSON.stringify(cash)), [cash]);
  useEffect(() => localStorage.setItem("tf-watchlist", JSON.stringify(watchlist)), [watchlist]);
  useEffect(() => localStorage.setItem("tf-transactions", JSON.stringify(transactions)), [transactions]);

  const findStock = (symbol) => stocks.find((s) => s.symbol === symbol);
  const currentStock = findStock(selectedStock) || stocks[0];

  const portfolioValue = holdings.reduce((sum, holding) => {
    return sum + holding.shares * (findStock(holding.symbol)?.price || holding.average);
  }, 0);

  const investedValue = holdings.reduce((sum, holding) => sum + holding.shares * holding.average, 0);
  const totalValue = portfolioValue + cash;
  const totalProfit = portfolioValue - investedValue;
  const dailyChange = holdings.reduce((sum, holding) => {
    const stock = findStock(holding.symbol);
    return sum + (stock ? holding.shares * stock.price * stock.change / 100 : 0);
  }, 0);

  const chartData = useMemo(
    () => makeChartData(currentStock.price, range),
    [currentStock.price, range]
  );

  const filteredStocks = stocks.filter((stock) =>
    `${stock.symbol} ${stock.name}`.toLowerCase().includes(query.toLowerCase())
  );

  const allocation = holdings.map((holding) => ({
    name: holding.symbol,
    value: holding.shares * (findStock(holding.symbol)?.price || holding.average)
  }));

  const allocationColors = ["#8b78ff", "#3dd6a1", "#f5b84b", "#52a8ff", "#ec7189"];

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2800);
  };

  const openTrade = (side, symbol = selectedStock) => {
    setTradeSide(side);
    setTradeSymbol(symbol);
    setQuantity("1");
    setModal(true);
  };

  const executeTrade = (event) => {
    event.preventDefault();
    const stock = findStock(tradeSymbol);
    const shares = Number(quantity);

    if (!stock || !Number.isFinite(shares) || shares <= 0) {
      showToast("Enter a valid share quantity.");
      return;
    }

    const cost = stock.price * shares;
    const existing = holdings.find((h) => h.symbol === tradeSymbol);

    if (tradeSide === "Buy") {
      if (cost > cash) {
        showToast("Insufficient available cash.");
        return;
      }

      setCash((value) => value - cost);
      setHoldings((current) => {
        const found = current.find((h) => h.symbol === tradeSymbol);
        if (!found) return [...current, { symbol: tradeSymbol, shares, average: stock.price }];
        return current.map((h) => h.symbol === tradeSymbol
          ? {
              ...h,
              shares: h.shares + shares,
              average: (h.shares * h.average + cost) / (h.shares + shares)
            }
          : h
        );
      });
    } else {
      if (!existing || shares > existing.shares) {
        showToast("You don't own enough shares to sell.");
        return;
      }

      setCash((value) => value + cost);
      setHoldings((current) => current
        .map((h) => h.symbol === tradeSymbol ? { ...h, shares: h.shares - shares } : h)
        .filter((h) => h.shares > 0)
      );
    }

    setTransactions((current) => [{
      id: Date.now(),
      symbol: tradeSymbol,
      side: tradeSide,
      shares,
      price: stock.price,
      total: cost,
      date: new Date().toLocaleString()
    }, ...current]);

    setModal(false);
    showToast(`${tradeSide} order completed successfully.`);
  };

  const toggleWatch = (symbol) => {
    setWatchlist((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol]
    );
  };

  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Portfolio", icon: BriefcaseBusiness },
    { label: "Markets", icon: CandlestickChart },
    { label: "Watchlist", icon: Star },
    { label: "Transactions", icon: ArrowLeftRight }
  ];

  const renderOverview = () => (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">YOUR FINANCIAL OVERVIEW</div>
          <h1>Good morning, Alex <span className="wave">✦</span></h1>
          <p>Here's what's happening with your investments today.</p>
        </div>
        <button className="primary-button" onClick={() => openTrade("Buy")}>
          <Plus size={16} /> New trade
        </button>
      </div>

      <div className="stats-grid">
        <StatCard title="Total portfolio value" value={money(totalValue)}
          change="+4.82%" positive icon={<Wallet />} note="vs. last month" />
        <StatCard title="Today's profit / loss" value={money(dailyChange)}
          change={`${dailyChange >= 0 ? "+" : ""}${((dailyChange / (portfolioValue || 1)) * 100).toFixed(2)}%`}
          positive={dailyChange >= 0} icon={<Activity />} note="Today's movement" />
        <StatCard title="Total return" value={money(totalProfit)}
          change={`${investedValue ? (totalProfit / investedValue * 100).toFixed(2) : "0.00"}%`}
          positive={totalProfit >= 0} icon={<TrendingUp />} note="Unrealized P/L" />
        <StatCard title="Available cash" value={money(cash)}
          change="Ready to invest" positive icon={<DollarSign />} note="Buying power" />
      </div>

      <div className="content-grid">
        <section className="panel performance-panel">
          <div className="panel-heading">
            <div>
              <h2>Portfolio performance</h2>
              <p>Portfolio value over time · Illustrative chart</p>
            </div>
            <button className="select-control">Portfolio <ChevronDown size={13} /></button>
          </div>
          <div className="chart-summary">
            <strong>{money(totalValue)}</strong>
            <span className="positive"><ArrowUpRight size={14} /> 4.82%</span>
          </div>
          <div className="large-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={makeChartData(totalValue, "1M")} margin={{ top: 10, right: 5, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b78ff" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#8b78ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="label" tick={{ fill: "#78859a", fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
                <YAxis tick={{ fill: "#78859a", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
                <Tooltip contentStyle={{ background: "#171e2a", border: "1px solid #303a4b", borderRadius: 8, color: "#fff" }} formatter={(v) => money(v)} />
                <Area type="monotone" dataKey="price" stroke="#9a87ff" strokeWidth={2.5} fill="url(#portfolioGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-footer">
            <span>Performance history is illustrative</span>
            <div className="chart-legend"><i /> Portfolio value</div>
          </div>
        </section>

        <section className="panel allocation-panel">
          <div className="panel-heading">
            <div><h2>Asset allocation</h2><p>Your portfolio distribution</p></div>
            <button className="icon-button"><Plus size={16} /></button>
          </div>
          <div className="donut-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={allocation} dataKey="value" nameKey="name" innerRadius={65} outerRadius={88} paddingAngle={4} stroke="none">
                  {allocation.map((item, index) => <Cell key={item.name} fill={allocationColors[index % allocationColors.length]} />)}
                </Pie>
                <Tooltip formatter={(value) => money(value)} contentStyle={{ background: "#171e2a", border: "1px solid #303a4b", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center"><strong>{money(portfolioValue)}</strong><span>Invested value</span></div>
          </div>
          <div className="allocation-legend">
            {allocation.map((item, index) => (
              <div key={item.name}>
                <span><i style={{ background: allocationColors[index % allocationColors.length] }} />{item.name}</span>
                <strong>{portfolioValue ? (item.value / portfolioValue * 100).toFixed(1) : "0.0"}%</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="panel market-panel">
        <div className="panel-heading">
          <div><h2>Market watch</h2><p>Popular stocks to keep an eye on</p></div>
          <button className="link-button" onClick={() => setPage("Markets")}>View all markets <ArrowUpRight size={14} /></button>
        </div>
        <StockTable
          stocks={stocks.filter((s) => watchlist.includes(s.symbol)).slice(0, 5)}
          onSelect={(symbol) => { setSelectedStock(symbol); setPage("Markets"); }}
          onTrade={openTrade}
          watchlist={watchlist}
          onWatch={toggleWatch}
        />
      </section>

      <section className="panel transactions-panel">
        <div className="panel-heading">
          <div><h2>Recent transactions</h2><p>Your latest trading activity</p></div>
          <button className="link-button" onClick={() => setPage("Transactions")}>View history <ArrowUpRight size={14} /></button>
        </div>
        <TransactionTable transactions={transactions.slice(0, 4)} />
      </section>
    </>
  );

  const renderPortfolio = () => (
    <>
      <PageTitle title="My portfolio" subtitle="Manage your investments and track your holdings." action={() => openTrade("Buy")} />
      <div className="stats-grid two-stats">
        <StatCard title="Market value" value={money(portfolioValue)} positive icon={<Wallet />} note="Current holdings" />
        <StatCard title="Unrealized profit / loss" value={money(totalProfit)} positive={totalProfit >= 0} icon={<TrendingUp />} note="Based on average cost" />
      </div>
      <section className="panel">
        <div className="panel-heading"><div><h2>Your holdings</h2><p>{holdings.length} assets in your portfolio</p></div><button className="primary-button small" onClick={() => openTrade("Buy")}><Plus size={14}/> Buy stock</button></div>
        <StockTable stocks={holdings.map(h => ({ ...findStock(h.symbol), shares: h.shares, average: h.average }))} holdingsMode onSelect={setSelectedStock} onTrade={openTrade} watchlist={watchlist} onWatch={toggleWatch}/>
      </section>
    </>
  );

  const renderMarkets = () => (
    <>
      <PageTitle title="Explore markets" subtitle="Discover stocks and follow market movements." action={() => openTrade("Buy")} />
      <div className="market-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search stocks by name or symbol..."/></div>
      <section className="panel">
        <div className="panel-heading"><div><h2>All stocks</h2><p>Sample market data · Not live quotes</p></div><span className="market-open"><i/> Demo market</span></div>
        <StockTable stocks={filteredStocks} onSelect={setSelectedStock} onTrade={openTrade} watchlist={watchlist} onWatch={toggleWatch}/>
      </section>
      <StockDetail stock={currentStock} range={range} setRange={setRange} chartData={chartData} onBuy={() => openTrade("Buy")} onSell={() => openTrade("Sell")}/>
    </>
  );

  const renderWatchlist = () => (
    <>
      <PageTitle title="My watchlist" subtitle="Keep track of stocks you're interested in." action={() => setPage("Markets")} actionLabel="Explore stocks"/>
      <div className="market-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search watchlist..."/></div>
      <section className="panel">
        <div className="panel-heading"><div><h2>Saved stocks</h2><p>{watchlist.length} stocks followed</p></div></div>
        <StockTable stocks={stocks.filter(s => watchlist.includes(s.symbol)).filter(s => `${s.symbol} ${s.name}`.toLowerCase().includes(query.toLowerCase()))} onSelect={symbol => {setSelectedStock(symbol);setPage("Markets");}} onTrade={openTrade} watchlist={watchlist} onWatch={toggleWatch}/>
      </section>
    </>
  );

  const renderTransactions = () => (
    <>
      <PageTitle title="Transactions" subtitle="Review your simulated trading activity."/>
      <section className="panel">
        <div className="panel-heading"><div><h2>Order history</h2><p>{transactions.length} transactions recorded</p></div></div>
        <TransactionTable transactions={transactions}/>
        {transactions.length === 0 && <div className="empty-state"><ArrowLeftRight/><h3>No transactions yet</h3><p>Your buy and sell orders will appear here.</p></div>}
      </section>
    </>
  );

  return (
    <div className="app">
      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="logo"><div className="logo-mark"><Activity size={19}/></div><span>trade<span>flow</span></span><button className="close-menu" onClick={() => setMobileMenu(false)}><X/></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {navItems.map(({label, icon: Icon}) => (
            <button key={label} className={`nav-item ${page === label ? "active" : ""}`} onClick={() => {setPage(label);setMobileMenu(false);}}>
              <Icon size={17}/><span>{label}</span>
              {label === "Watchlist" && <small>{watchlist.length}</small>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-box"><CircleHelp size={18}/><strong>Need help?</strong><p>Explore our trading guide.</p><button onClick={() => showToast("Trading guide is coming soon.")}>View guide <ArrowUpRight size={12}/></button></div>
          <div className="profile"><div className="profile-avatar">AJ</div><div><strong>Alex Johnson</strong><span>Demo account</span></div><Settings size={16}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)}><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div>
          <div className="topbar-right">
            <span className="demo-pill"><i/> PAPER TRADING</span>
            <button className="top-icon" onClick={() => showToast("You're all caught up!")}><Bell size={17}/><i/></button>
            <div className="top-avatar">AJ</div>
          </div>
        </header>

        <div className="page-content">
          {page === "Overview" && renderOverview()}
          {page === "Portfolio" && renderPortfolio()}
          {page === "Markets" && renderMarkets()}
          {page === "Watchlist" && renderWatchlist()}
          {page === "Transactions" && renderTransactions()}
          <footer className="footer"><span>TRADEFLOW <b>v1.0.0</b></span><span>Demo trading environment · Market prices are illustrative</span></footer>
        </div>
      </main>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(false)}>
          <form className="trade-modal" onSubmit={executeTrade} onClick={e => e.stopPropagation()}>
            <div className="modal-heading"><div><span className="eyebrow">PAPER TRADING</span><h2>Place an order</h2></div><button type="button" className="icon-button" onClick={() => setModal(false)}><X size={18}/></button></div>
            <div className="trade-toggle">
              <button type="button" className={tradeSide === "Buy" ? "buy-active" : ""} onClick={() => setTradeSide("Buy")}>Buy</button>
              <button type="button" className={tradeSide === "Sell" ? "sell-active" : ""} onClick={() => setTradeSide("Sell")}>Sell</button>
            </div>
            <label>Stock</label>
            <select value={tradeSymbol} onChange={e => setTradeSymbol(e.target.value)}>
              {stocks.map(s => <option key={s.symbol} value={s.symbol}>{s.symbol} — {s.name}</option>)}
            </select>
            <label>Quantity (shares)</label>
            <input type="number" min="0.01" step="0.01" value={quantity} onChange={e => setQuantity(e.target.value)} required/>
            <div className="order-summary">
              <div><span>Market price</span><strong>{money(findStock(tradeSymbol)?.price || 0)}</strong></div>
              <div><span>Estimated total</span><strong>{money((findStock(tradeSymbol)?.price || 0) * Number(quantity || 0))}</strong></div>
              <div><span>Available cash</span><strong>{money(cash)}</strong></div>
            </div>
            <button className={`confirm-trade ${tradeSide === "Sell" ? "sell-confirm" : ""}`} type="submit">{tradeSide} {tradeSymbol}</button>
            <p className="modal-disclaimer">This is a simulated order. No real securities are purchased or sold.</p>
          </form>
        </div>
      )}
      {toast && <div className="toast">{toast}<button onClick={() => setToast("")}>×</button></div>}
    </div>
  );
}

function StatCard({title, value, change, positive = true, icon, note}) {
  return (
    <div className="stat-card">
      <div className="stat-top"><span>{title}</span><div className="stat-icon">{icon}</div></div>
      <strong className="stat-value">{value}</strong>
      <div className="stat-bottom">
        {change && <span className={`change ${positive ? "positive" : "negative"}`}>{positive ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {change}</span>}
        <span>{note}</span>
      </div>
    </div>
  );
}

function PageTitle({title, subtitle, action, actionLabel = "New trade"}) {
  return (
    <div className="page-heading">
      <div><div className="eyebrow">TRADEFLOW WORKSPACE</div><h1>{title}</h1><p>{subtitle}</p></div>
      {action && <button className="primary-button" onClick={action}><Plus size={16}/>{actionLabel}</button>}
    </div>
  );
}

function StockTable({stocks, onSelect, onTrade, watchlist = [], onWatch, holdingsMode = false}) {
  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>ASSET</th>{holdingsMode && <th>SHARES</th>}<th>PRICE</th><th>24H CHANGE</th>{holdingsMode && <th>AVG. COST</th>}<th>{holdingsMode ? "MARKET VALUE" : "SECTOR"}</th><th>ACTION</th></tr></thead>
        <tbody>
          {stocks.map(stock => (
            <tr key={stock.symbol}>
              <td><button className="asset-cell" onClick={() => onSelect(stock.symbol)}><span className="stock-logo" style={{"--stock-color": stock.color || "#8b78ff"}}>{stock.symbol[0]}</span><span><strong>{stock.symbol}</strong><small>{stock.name}</small></span></button></td>
              {holdingsMode && <td>{number(stock.shares)}</td>}
              <td className="price-cell">{money(stock.price)}</td>
              <td><span className={`change ${stock.change >= 0 ? "positive" : "negative"}`}>{stock.change >= 0 ? "+" : ""}{stock.change}%</span></td>
              {holdingsMode && <td>{money(stock.average)}</td>}
              <td>{holdingsMode ? money(stock.shares * stock.price) : <span className="sector">{stock.sector}</span>}</td>
              <td><div className="row-actions">{onWatch && <button className={`watch-action ${watchlist.includes(stock.symbol) ? "watched" : ""}`} title="Toggle watchlist" onClick={() => onWatch(stock.symbol)}><Star size={15} fill={watchlist.includes(stock.symbol) ? "currentColor" : "none"}/></button>}<button className="trade-action" onClick={() => onTrade("Buy", stock.symbol)}>Trade</button></div></td>
            </tr>
          ))}
          {stocks.length === 0 && <tr><td colSpan="7" className="no-results">No stocks found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

function TransactionTable({transactions}) {
  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>ASSET</th><th>TYPE</th><th>QUANTITY</th><th>PRICE</th><th>TOTAL</th><th>DATE</th></tr></thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id}>
              <td><strong>{tx.symbol}</strong></td>
              <td><span className={`order-badge ${tx.side.toLowerCase()}`}>{tx.side}</span></td>
              <td>{number(tx.shares)}</td><td>{money(tx.price)}</td><td className="price-cell">{money(tx.total)}</td><td className="date-cell">{tx.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {transactions.length === 0 && <div className="empty-state"><ArrowLeftRight/><h3>No transactions yet</h3><p>Place a simulated trade to get started.</p></div>}
    </div>
  );
}

function StockDetail({stock, range, setRange, chartData, onBuy, onSell}) {
  return (
    <section className="panel stock-detail">
      <div className="panel-heading">
        <div><span className="eyebrow">STOCK DETAILS</span><h2>{stock.name} <span className="ticker-tag">{stock.symbol}</span></h2></div>
        <div className="detail-actions"><button className="outline-button" onClick={onSell}>Sell</button><button className="primary-button small" onClick={onBuy}>Buy {stock.symbol}</button></div>
      </div>
      <div className="detail-price"><strong>{money(stock.price)}</strong><span className={stock.change >= 0 ? "positive" : "negative"}>{stock.change >= 0 ? "+" : ""}{stock.change}% today</span></div>
      <div className="range-controls">{["1D", "1W", "1M", "1Y", "ALL"].map(item => <button key={item} className={range === item ? "active" : ""} onClick={() => setRange(item)}>{item}</button>)}</div>
      <div className="detail-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs><linearGradient id="stockGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3dd6a1" stopOpacity={0.2}/><stop offset="100%" stopColor="#3dd6a1" stopOpacity={0}/></linearGradient></defs>
            <XAxis dataKey="label" tick={{fill:"#78859a",fontSize:9}} axisLine={false} tickLine={false}/>
            <YAxis domain={["auto","auto"]} tick={{fill:"#78859a",fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`}/>
            <Tooltip contentStyle={{background:"#171e2a",border:"1px solid #303a4b",borderRadius:8}} formatter={v => money(v)}/>
            <Area type="monotone" dataKey="price" stroke="#3dd6a1" strokeWidth={2} fill="url(#stockGradient)"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default App;
