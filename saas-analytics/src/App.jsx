
import React, { useState } from "react";
import {
  LayoutDashboard, Users, CreditCard, BarChart3,
  Settings, Bell, Search, Menu, X, Download,
  TrendingUp, TrendingDown, DollarSign, Activity,
  UserPlus, ArrowUpRight, CalendarDays, LogOut
} from "lucide-react";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar,
  PieChart, Pie, Cell
} from "recharts";

import "./App.css";

const revenueData = [
  { month: "Jan", revenue: 12000, expenses: 7000 },
  { month: "Feb", revenue: 15500, expenses: 8500 },
  { month: "Mar", revenue: 14000, expenses: 8000 },
  { month: "Apr", revenue: 19000, expenses: 11000 },
  { month: "May", revenue: 17500, expenses: 9500 },
  { month: "Jun", revenue: 23000, expenses: 12500 },
  { month: "Jul", revenue: 21000, expenses: 11500 },
  { month: "Aug", revenue: 28000, expenses: 14500 },
  { month: "Sep", revenue: 25000, expenses: 13000 },
  { month: "Oct", revenue: 32000, expenses: 16000 },
  { month: "Nov", revenue: 29000, expenses: 15000 },
  { month: "Dec", revenue: 38000, expenses: 18500 }
];

const customers = [
  { name: "Acme Corporation", email: "hello@acme.com", plan: "Enterprise", amount: "$499", status: "Active" },
  { name: "Pixel Studio", email: "team@pixel.com", plan: "Professional", amount: "$199", status: "Active" },
  { name: "Nova Technologies", email: "info@nova.com", plan: "Starter", amount: "$49", status: "Pending" },
  { name: "Creative Labs", email: "hi@creative.com", plan: "Professional", amount: "$199", status: "Active" },
  { name: "Cloud Systems", email: "support@cloud.com", plan: "Enterprise", amount: "$499", status: "Cancelled" }
];

const subscriptionData = [
  { name: "Starter", value: 35, color: "#818cf8" },
  { name: "Professional", value: 45, color: "#6366f1" },
  { name: "Enterprise", value: 20, color: "#312e81" }
];

const menu = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Analytics", icon: BarChart3 },
  { name: "Customers", icon: Users },
  { name: "Subscriptions", icon: CreditCard },
  { name: "Reports", icon: Activity },
  { name: "Settings", icon: Settings }
];

function App() {
  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("12 months");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notifications, setNotifications] = useState(false);

  const filteredCustomers = customers.filter(customer =>
    `${customer.name} ${customer.email} ${customer.plan}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { title: "Total Revenue", value: "$128,450", change: "+12.8%", icon: DollarSign, positive: true },
    { title: "Active Customers", value: "24,892", change: "+8.2%", icon: Users, positive: true },
    { title: "Subscriptions", value: "3,842", change: "+15.4%", icon: CreditCard, positive: true },
    { title: "Churn Rate", value: "2.4%", change: "-0.6%", icon: TrendingDown, positive: true }
  ];

  const exportCSV = () => {
    const rows = [
      ["Customer", "Email", "Plan", "Amount", "Status"],
      ...filteredCustomers.map(c => [c.name, c.email, c.plan, c.amount, c.status])
    ];
    const csv = rows.map(row =>
      row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
    ).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const Navigation = () => (
    <>
      <div className="brand">
        <div className="brand-icon"><BarChart3 /></div>
        <span>Nexus<span className="brand-light">Analytics</span></span>
      </div>

      <div className="menu-label">MENU</div>

      <nav className="sidebar-nav">
        {menu.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? "active" : ""}`}
              onClick={() => {
                setActive(item.name);
                setMobileMenu(false);
              }}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <div className="upgrade-icon"><TrendingUp /></div>
          <strong>Upgrade your plan</strong>
          <p>Unlock advanced analytics and reports.</p>
          <button onClick={() => setActive("Subscriptions")}>Explore plans</button>
        </div>
        <button className="nav-item">
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </>
  );

  return (
    <div className="app">
      {mobileMenu && (
        <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />
      )}

      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <Navigation />
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X /> : <Menu />}
            </button>
            <div>
              <div className="breadcrumb">Pages / {active}</div>
              <h2>{active}</h2>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                placeholder="Search customers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button className="icon-button" onClick={() => setNotifications(!notifications)}>
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            {notifications && (
              <div className="notification-panel">
                <strong>Notifications</strong>
                <p>You have 3 new customer signups.</p>
                <p>Your monthly report is ready.</p>
                <button onClick={() => setNotifications(false)}>Close</button>
              </div>
            )}
            <div className="profile">
              <div className="avatar">JD</div>
              <div className="profile-info">
                <strong>John Doe</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {active === "Overview" || active === "Analytics" ? (
          <div className="dashboard">
            <div className="welcome-row">
              <div>
                <h1>Dashboard Overview</h1>
                <p>Here's what's happening with your business today.</p>
              </div>
              <div className="welcome-actions">
                <select value={period} onChange={e => setPeriod(e.target.value)}>
                  <option>12 months</option>
                  <option>30 days</option>
                  <option>7 days</option>
                </select>
                <button className="primary-button" onClick={exportCSV}>
                  <Download size={17} /> Export
                </button>
              </div>
            </div>

            <section className="stats-grid">
              {stats.map(stat => {
                const Icon = stat.icon;
                return (
                  <div className="stat-card" key={stat.title}>
                    <div className="stat-top">
                      <span>{stat.title}</span>
                      <div className="stat-icon"><Icon size={20} /></div>
                    </div>
                    <h2>{stat.value}</h2>
                    <div className="stat-footer">
                      <span className="positive">
                        <TrendingUp size={14} /> {stat.change}
                      </span>
                      <span>vs last period</span>
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="charts-grid">
              <div className="panel revenue-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Revenue Overview</h3>
                    <p>Revenue and expenses performance</p>
                  </div>
                  <span className="chart-legend">
                    <i className="legend-revenue" /> Revenue
                    <i className="legend-expenses" /> Expenses
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={290}>
                  <AreaChart data={period === "7 days" ? revenueData.slice(-7) : period === "30 days" ? revenueData.slice(-6) : revenueData}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#edf0f5" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fill="url(#revenueFill)" />
                    <Area type="monotone" dataKey="expenses" stroke="#f59e0b" strokeWidth={2} fill="none" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Subscriptions</h3>
                    <p>Distribution by plan</p>
                  </div>
                </div>
                <div className="pie-wrap">
                  <ResponsiveContainer width="100%" height={210}>
                    <PieChart>
                      <Pie data={subscriptionData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={88} paddingAngle={5}>
                        {subscriptionData.map(item => <Cell key={item.name} fill={item.color} />)}
                      </Pie>
                      <Tooltip formatter={value => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pie-center">
                    <strong>3,842</strong>
                    <span>Subscribers</span>
                  </div>
                </div>
                <div className="subscription-legend">
                  {subscriptionData.map(item => (
                    <div key={item.name}>
                      <span><i style={{ background: item.color }} />{item.name}</span>
                      <strong>{item.value}%</strong>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="charts-grid secondary-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Customer Growth</h3>
                    <p>New customers this year</p>
                  </div>
                  <span className="growth-label">+18.5%</span>
                </div>
                <ResponsiveContainer width="100%" height={235}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#edf0f5" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#818cf8" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="panel activity-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Activity</h3>
                    <p>Latest platform updates</p>
                  </div>
                </div>
                {[
                  { icon: UserPlus, title: "New customer registered", detail: "Acme Corporation", time: "5 min ago" },
                  { icon: CreditCard, title: "New subscription", detail: "Professional plan", time: "25 min ago" },
                  { icon: DollarSign, title: "Payment received", detail: "$499.00 payment", time: "1 hour ago" },
                  { icon: Activity, title: "Monthly report generated", detail: "November analytics", time: "3 hours ago" }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div className="activity-item" key={index}>
                      <div className="activity-icon"><Icon size={17} /></div>
                      <div className="activity-text">
                        <strong>{item.title}</strong>
                        <span>{item.detail}</span>
                      </div>
                      <time>{item.time}</time>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="panel transactions-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Customers</h3>
                  <p>Manage your latest customers and subscriptions</p>
                </div>
                <button className="text-button" onClick={() => setActive("Customers")}>
                  View all <ArrowUpRight size={15} />
                </button>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Plan</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.slice(0, 5).map((customer, index) => (
                      <tr key={index}>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-avatar">{customer.name.charAt(0)}</div>
                            <div>
                              <strong>{customer.name}</strong>
                              <span>{customer.email}</span>
                            </div>
                          </div>
                        </td>
                        <td>{customer.plan}</td>
                        <td><strong>{customer.amount}</strong></td>
                        <td><span className={`status ${customer.status.toLowerCase()}`}>{customer.status}</span></td>
                      </tr>
                    ))}
                    {filteredCustomers.length === 0 && (
                      <tr><td colSpan="4">No matching customers found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : active === "Customers" ? (
          <div className="dashboard">
            <div className="welcome-row">
              <div><h1>Customers</h1><p>Manage and search your customer database.</p></div>
              <button className="primary-button" onClick={exportCSV}><Download size={17}/> Export CSV</button>
            </div>
            <section className="panel transactions-panel">
              <div className="panel-heading"><h3>All Customers ({filteredCustomers.length})</h3></div>
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Customer</th><th>Plan</th><th>Amount</th><th>Status</th></tr></thead>
                  <tbody>
                    {filteredCustomers.map((c, i) => (
                      <tr key={i}>
                        <td><div className="customer-cell"><div className="customer-avatar">{c.name[0]}</div><div><strong>{c.name}</strong><span>{c.email}</span></div></div></td>
                        <td>{c.plan}</td><td><strong>{c.amount}</strong></td>
                        <td><span className={`status ${c.status.toLowerCase()}`}>{c.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : (
          <div className="dashboard">
            <div className="welcome-row">
              <div><h1>{active}</h1><p>Manage your {active.toLowerCase()} and monitor performance.</p></div>
            </div>
            <div className="panel placeholder-panel">
              <div className="stat-icon"><Settings size={28}/></div>
              <h2>{active} Management</h2>
              <p>This section is ready for your next set of features.</p>
              <button className="primary-button" onClick={() => setActive("Overview")}>Back to Overview</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
