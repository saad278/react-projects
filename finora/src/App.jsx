
import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard, Wallet, ArrowUpRight, ArrowDownRight,
  CreditCard, ChartNoAxesCombined, Target, Settings,
  Search, Bell, Plus, Menu, X, Trash2, Edit,
  ShoppingBag, Car, Utensils, HeartPulse, Home,
  GraduationCap, BriefcaseBusiness, MoreHorizontal,
  ChevronDown, PiggyBank, TrendingUp, CalendarDays
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";

import "./App.css";

const initialTransactions = [
  {
    id: 1,
    title: "Monthly Salary",
    category: "Salary",
    type: "Income",
    amount: 4500,
    date: "2026-12-01"
  },
  {
    id: 2,
    title: "Apartment Rent",
    category: "Housing",
    type: "Expense",
    amount: 1200,
    date: "2026-12-02"
  },
  {
    id: 3,
    title: "Grocery Shopping",
    category: "Food",
    type: "Expense",
    amount: 250,
    date: "2026-12-04"
  },
  {
    id: 4,
    title: "Freelance Project",
    category: "Freelance",
    type: "Income",
    amount: 850,
    date: "2026-12-05"
  },
  {
    id: 5,
    title: "Electricity Bill",
    category: "Utilities",
    type: "Expense",
    amount: 120,
    date: "2026-12-06"
  },
  {
    id: 6,
    title: "Transportation",
    category: "Transport",
    type: "Expense",
    amount: 90,
    date: "2026-12-08"
  },
  {
    id: 7,
    title: "Online Shopping",
    category: "Shopping",
    type: "Expense",
    amount: 180,
    date: "2026-12-09"
  },
  {
    id: 8,
    title: "Consulting Work",
    category: "Freelance",
    type: "Income",
    amount: 600,
    date: "2026-12-10"
  }
];

const initialBudgets = [
  { id: 1, category: "Food", limit: 500 },
  { id: 2, category: "Housing", limit: 1500 },
  { id: 3, category: "Transport", limit: 250 },
  { id: 4, category: "Shopping", limit: 300 },
  { id: 5, category: "Utilities", limit: 200 }
];

const initialGoals = [
  { id: 1, name: "New Laptop", target: 2000, saved: 1250 },
  { id: 2, name: "Emergency Fund", target: 5000, saved: 3200 },
  { id: 3, name: "Vacation", target: 3000, saved: 900 }
];

const chartData = [
  { month: "Jul", income: 3800, expenses: 2200 },
  { month: "Aug", income: 4200, expenses: 2600 },
  { month: "Sep", income: 3900, expenses: 2400 },
  { month: "Oct", income: 4800, expenses: 3100 },
  { month: "Nov", income: 4500, expenses: 2800 },
  { month: "Dec", income: 5950, expenses: 1840 }
];

const colors = [
  "#7567E8", "#30B98A", "#F4A64E",
  "#4D9BE8", "#EA718B", "#A48AE8"
];

const categories = [
  "Salary", "Freelance", "Investment",
  "Food", "Housing", "Transport",
  "Shopping", "Utilities", "Health",
  "Education", "Entertainment", "Other"
];

const icons = {
  Food: Utensils,
  Housing: Home,
  Transport: Car,
  Shopping: ShoppingBag,
  Utilities: CreditCard,
  Health: HeartPulse,
  Education: GraduationCap,
  Salary: BriefcaseBusiness,
  Freelance: BriefcaseBusiness,
  Investment: TrendingUp,
  Other: MoreHorizontal
};

const money = value =>
  "$" + Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

const today = () => new Date().toISOString().slice(0, 10);

function loadStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [transactions, setTransactions] = useState(
    () => loadStorage("finora-transactions", initialTransactions)
  );

  const [budgets, setBudgets] = useState(
    () => loadStorage("finora-budgets", initialBudgets)
  );

  const [goals, setGoals] = useState(
    () => loadStorage("finora-goals", initialGoals)
  );

  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [period, setPeriod] = useState("This Year");
  const [showGoalModal, setShowGoalModal] = useState(false);

  const emptyForm = {
    title: "",
    category: "Food",
    type: "Expense",
    amount: "",
    date: today()
  };

  const [form, setForm] = useState(emptyForm);

  const [goalForm, setGoalForm] = useState({
    name: "",
    target: "",
    saved: "0"
  });

  useEffect(() => {
    localStorage.setItem(
      "finora-transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(
      "finora-budgets",
      JSON.stringify(budgets)
    );
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem(
      "finora-goals",
      JSON.stringify(goals)
    );
  }, [goals]);

  // Monthly calculations
  const currentMonth = today().slice(0, 7);

  const monthlyTransactions = transactions.filter(
    t => t.date.slice(0, 7) === currentMonth
  );

  const income = monthlyTransactions
    .filter(t => t.type === "Income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = monthlyTransactions
    .filter(t => t.type === "Expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = transactions.reduce(
    (sum, t) =>
      sum + (t.type === "Income" ? Number(t.amount) : -Number(t.amount)),
    0
  );

  const totalIncome = transactions
    .filter(t => t.type === "Income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === "Expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const savings = income - expenses;

  // Category chart data
  const categoryData = useMemo(() => {
    const totals = {};

    monthlyTransactions
      .filter(t => t.type === "Expense")
      .forEach(t => {
        totals[t.category] = (totals[t.category] || 0) + Number(t.amount);
      });

    return Object.entries(totals).map(([name, value]) => ({
      name,
      value
    }));
  }, [monthlyTransactions]);

  // Transaction search and filters
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const matchesSearch =
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase());

        const matchesType =
          filterType === "All" || t.type === filterType;

        return matchesSearch && matchesType;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, search, filterType]);

  // Budget calculations
  const budgetUsage = budgets.map(b => {
    const spent = monthlyTransactions
      .filter(t => t.type === "Expense" && t.category === b.category)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      ...b,
      spent,
      percentage: Math.min((spent / b.limit) * 100, 100)
    };
  });

  // Transaction management
  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = transaction => {
    setEditingId(transaction.id);
    setForm({
      title: transaction.title,
      category: transaction.category,
      type: transaction.type,
      amount: transaction.amount,
      date: transaction.date
    });
    setShowModal(true);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const transaction = {
      ...form,
      amount: Number(form.amount)
    };

    if (editingId) {
      setTransactions(prev =>
        prev.map(t =>
          t.id === editingId ? { ...t, ...transaction } : t
        )
      );
    } else {
      setTransactions(prev => [
        { ...transaction, id: Date.now() },
        ...prev
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const deleteTransaction = id => {
    if (window.confirm("Delete this transaction?")) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  // Budget management
  const updateBudget = id => {
    const budget = budgets.find(b => b.id === id);
    const newLimit = window.prompt(
      "Enter new monthly budget:",
      budget.limit
    );

    if (newLimit !== null && Number(newLimit) > 0) {
      setBudgets(prev =>
        prev.map(b =>
          b.id === id ? { ...b, limit: Number(newLimit) } : b
        )
      );
    }
  };

  // Savings goal management
  const handleGoalSubmit = e => {
    e.preventDefault();

    setGoals(prev => [
      ...prev,
      {
        ...goalForm,
        id: Date.now(),
        target: Number(goalForm.target),
        saved: Number(goalForm.saved)
      }
    ]);

    setGoalForm({ name: "", target: "", saved: "0" });
    setShowGoalModal(false);
  };

  const addGoalSavings = id => {
    const amount = Number(
      window.prompt("How much would you like to add?")
    );

    if (!Number.isFinite(amount) || amount <= 0) return;

    setGoals(prev =>
      prev.map(g =>
        g.id === id
          ? { ...g, saved: Math.min(g.saved + amount, g.target) }
          : g
      )
    );
  };

  const deleteGoal = id => {
    if (window.confirm("Delete this savings goal?")) {
      setGoals(prev => prev.filter(g => g.id !== id));
    }
  };

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Transactions", icon: ArrowUpRight },
    { name: "Budgets", icon: Wallet },
    { name: "Savings Goals", icon: Target }
  ];

  const formatDate = date =>
    new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });

  const renderTransactions = () => (
    <div className="table-card">
      <div className="table-heading">
        <div>
          <h3>Recent Transactions</h3>
          <p>Your latest financial activities</p>
        </div>

        <button className="text-button" onClick={openAddModal}>
          <Plus size={16}/> Add New
        </button>
      </div>

      <div className="transaction-table">
        <table>
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.slice(
              0, activePage === "Dashboard" ? 5 : undefined
            ).map(t => {
              const Icon = icons[t.category] || MoreHorizontal;

              return (
                <tr key={t.id}>
                  <td>
                    <div className="transaction-name">
                      <div className={`transaction-icon ${t.type.toLowerCase()}`}>
                        <Icon size={18}/>
                      </div>
                      <strong>{t.title}</strong>
                    </div>
                  </td>

                  <td>{t.category}</td>
                  <td>{formatDate(t.date)}</td>

                  <td className={t.type === "Income" ? "income-text" : "expense-text"}>
                    {t.type === "Income" ? "+" : "-"}
                    {money(t.amount)}
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        title="Edit"
                        onClick={() => openEditModal(t)}
                      >
                        <Edit size={15}/>
                      </button>
                      <button
                        title="Delete"
                        onClick={() => deleteTransaction(t.id)}
                      >
                        <Trash2 size={15}/>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderBudgets = () => (
    <div className="budget-list">
      {budgetUsage.map(b => (
        <div className="budget-item" key={b.id}>
          <div className="budget-top">
            <div>
              <strong>{b.category}</strong>
              <small>{money(b.spent)} spent</small>
            </div>

            <div className="budget-right">
              <strong>{money(b.limit)}</strong>
              <button onClick={() => updateBudget(b.id)}>
                <Edit size={14}/>
              </button>
            </div>
          </div>

          <div className="progress-track">
            <div
              className={`progress-fill ${
                b.spent > b.limit ? "over-budget" : ""
              }`}
              style={{
                width: `${b.percentage}%`
              }}
            />
          </div>

          <small className="budget-remaining">
            {b.spent > b.limit
              ? `${money(b.spent - b.limit)} over budget`
              : `${money(b.limit - b.spent)} remaining`}
          </small>
        </div>
      ))}
    </div>
  );

  const renderGoals = () => (
    <div className="goals-grid">
      {goals.map(goal => {
        const percent = Math.min(
          (goal.saved / goal.target) * 100,
          100
        );

        return (
          <div className="goal-card" key={goal.id}>
            <div className="goal-header">
              <div className="goal-icon"><PiggyBank/></div>
              <button onClick={() => deleteGoal(goal.id)}>
                <Trash2 size={16}/>
              </button>
            </div>

            <h3>{goal.name}</h3>
            <p>{money(goal.saved)} saved of {money(goal.target)}</p>

            <div className="progress-track">
              <div
                className="progress-fill goal-progress"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="goal-bottom">
              <strong>{percent.toFixed(0)}%</strong>
              <button onClick={() => addGoalSavings(goal.id)}>
                <Plus size={15}/> Add Savings
              </button>
            </div>
          </div>
        );
      })}

      <button
        className="new-goal-card"
        onClick={() => setShowGoalModal(true)}
      >
        <Plus size={26}/>
        <strong>Create New Goal</strong>
        <span>Start saving for something important.</span>
      </button>
    </div>
  );

  return (
    <div className="finance-app">

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Wallet size={22}/></div>
          <span>finora<span className="brand-dot">.</span></span>
          <button
            className="close-sidebar"
            onClick={() => setMobileMenu(false)}
          >
            <X/>
          </button>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav>
          {navigation.map(item => (
            <button
              key={item.name}
              className={activePage === item.name ? "nav-item active" : "nav-item"}
              onClick={() => {
                setActivePage(item.name);
                setMobileMenu(false);
                setSearch("");
                setFilterType("All");
              }}
            >
              <item.icon size={19}/>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => alert("Settings are coming soon!")}
          >
            <Settings size={19}/> Settings
          </button>

          <div className="user-profile">
            <div className="user-avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <small>Personal Account</small>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenu && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Main */}
      <main className="main-content">

        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setMobileMenu(true)}
            >
              <Menu/>
            </button>
            <div>
              <h1>{activePage}</h1>
              <p>Welcome back, John! Here's your financial overview.</p>
            </div>
          </div>

          <div className="topbar-right">
            <div className="period-select">
              <CalendarDays size={17}/>
              <select
                value={period}
                onChange={e => setPeriod(e.target.value)}
              >
                <option>This Year</option>
                <option>This Month</option>
              </select>
            </div>
            <button className="notification-btn">
              <Bell size={19}/>
              <span/>
            </button>
            <div className="user-avatar">JD</div>
          </div>
        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            <section className="balance-card">
              <div>
                <span>TOTAL BALANCE</span>
                <h2>{money(balance)}</h2>
                <p>
                  <TrendingUp size={15}/>
                  Your current net financial balance
                </p>
              </div>
              <div className="balance-decoration">
                <Wallet size={90}/>
              </div>
              <button onClick={openAddModal}>
                <Plus size={17}/> Add Transaction
              </button>
            </section>

            {/* Stats */}
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon income-bg">
                    <ArrowDownRight/>
                  </div>
                  <span className="stat-label">Monthly Income</span>
                </div>
                <h2>{money(income)}</h2>
                <small>Money received this month</small>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon expense-bg">
                    <ArrowUpRight/>
                  </div>
                  <span className="stat-label">Monthly Expenses</span>
                </div>
                <h2>{money(expenses)}</h2>
                <small>Money spent this month</small>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon savings-bg">
                    <PiggyBank/>
                  </div>
                  <span className="stat-label">Net Savings</span>
                </div>
                <h2>{money(savings)}</h2>
                <small>Income minus expenses</small>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon balance-bg">
                    <CreditCard/>
                  </div>
                  <span className="stat-label">Transactions</span>
                </div>
                <h2>{monthlyTransactions.length}</h2>
                <small>Activity this month</small>
              </div>
            </section>

            {/* Charts */}
            <section className="charts-grid">
              <div className="chart-card">
                <div className="card-heading">
                  <div>
                    <h3>Income vs Expenses</h3>
                    <p>Your financial activity over time</p>
                  </div>
                  <span className="chart-period">Last 6 months</span>
                </div>

                <div className="chart-legend">
                  <span><i className="legend-income"/> Income</span>
                  <span><i className="legend-expense"/> Expenses</span>
                </div>

                <div className="line-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7567E8" stopOpacity={0.22}/>
                          <stop offset="95%" stopColor="#7567E8" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#30B98A" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#30B98A" stopOpacity={0}/>
                        </linearGradient>
                      </defs>

                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/>
                      <XAxis dataKey="month" axisLine={false} tickLine={false}/>
                      <YAxis axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`}/>
                      <Tooltip formatter={v => money(v)}/>
                      <Area
                        type="monotone"
                        dataKey="income"
                        stroke="#7567E8"
                        fill="url(#incomeGradient)"
                        strokeWidth={3}
                      />
                      <Area
                        type="monotone"
                        dataKey="expenses"
                        stroke="#30B98A"
                        fill="url(#expenseGradient)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="chart-card">
                <div className="card-heading">
                  <div>
                    <h3>Expense Breakdown</h3>
                    <p>Spending by category</p>
                  </div>
                </div>

                <div className="pie-chart">
                  {categoryData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={65}
                          outerRadius={95}
                          paddingAngle={4}
                        >
                          {categoryData.map((entry, index) => (
                            <Cell
                              key={entry.name}
                              fill={colors[index % colors.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip formatter={v => money(v)}/>
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="empty-chart">No expenses this month</div>
                  )}
                  <div className="pie-center">
                    <strong>{money(expenses)}</strong>
                    <small>Total Spending</small>
                  </div>
                </div>

                <div className="category-legend">
                  {categoryData.map((item, index) => (
                    <div key={item.name}>
                      <span>
                        <i style={{background: colors[index % colors.length]}}/>
                        {item.name}
                      </span>
                      <strong>{money(item.value)}</strong>
                    </div>
                  ))}
                  {categoryData.length === 0 && (
                    <p>No spending categories yet.</p>
                  )}
                </div>
              </div>
            </section>

            {/* Transactions and budgets */}
            <section className="lower-grid">
              <div className="transactions-section">
                {renderTransactions()}
              </div>

              <div className="budget-card">
                <div className="card-heading">
                  <div>
                    <h3>Monthly Budgets</h3>
                    <p>Track your spending limits</p>
                  </div>
                  <Wallet size={20}/>
                </div>
                {renderBudgets()}
                <button
                  className="view-all-btn"
                  onClick={() => setActivePage("Budgets")}
                >
                  Manage Budgets
                </button>
              </div>
            </section>
          </>
        )}

        {/* Transactions page */}
        {activePage === "Transactions" && (
          <section className="page-content">
            <div className="page-heading">
              <div>
                <h2>All Transactions</h2>
                <p>Manage your income and expenses.</p>
              </div>
              <button className="primary-btn" onClick={openAddModal}>
                <Plus size={17}/> Add Transaction
              </button>
            </div>

            <div className="filter-bar">
              <div className="search-box">
                <Search size={18}/>
                <input
                  placeholder="Search transactions..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <select
                value={filterType}
                onChange={e => setFilterType(e.target.value)}
              >
                <option>All</option>
                <option>Income</option>
                <option>Expense</option>
              </select>
            </div>

            {renderTransactions()}
          </section>
        )}

        {/* Budgets page */}
        {activePage === "Budgets" && (
          <section className="page-content">
            <div className="page-heading">
              <div>
                <h2>Budget Management</h2>
                <p>Monitor and manage your monthly budgets.</p>
              </div>
            </div>

            <div className="budget-page-grid">
              {renderBudgets()}
            </div>
          </section>
        )}

        {/* Goals page */}
        {activePage === "Savings Goals" && (
          <section className="page-content">
            <div className="page-heading">
              <div>
                <h2>Your Savings Goals</h2>
                <p>Keep moving towards your financial goals.</p>
              </div>
              <button
                className="primary-btn"
                onClick={() => setShowGoalModal(true)}
              >
                <Plus size={17}/> New Goal
              </button>
            </div>

            {renderGoals()}
          </section>
        )}

        <footer className="footer">
          © 2026 Finora. Personal finance made simple.
        </footer>
      </main>

      {/* Transaction modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Transaction" : "Add Transaction"}</h2>
                <p>Enter your financial transaction details.</p>
              </div>
              <button onClick={() => setShowModal(false)}><X/></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Transaction Name</label>
                  <input
                    required
                    placeholder="e.g. Grocery Shopping"
                    value={form.title}
                    onChange={e => setForm({...form, title: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Transaction Type</label>
                  <select
                    value={form.type}
                    onChange={e => setForm({
                      ...form,
                      type: e.target.value,
                      category: e.target.value === "Income" ? "Salary" : "Food"
                    })}
                  >
                    <option>Income</option>
                    <option>Expense</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({...form, category: e.target.value})}
                  >
                    {categories
                      .filter(c =>
                        form.type === "Income"
                          ? ["Salary", "Freelance", "Investment", "Other"].includes(c)
                          : !["Salary", "Freelance", "Investment"].includes(c)
                      )
                      .map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label>Amount ($)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={form.amount}
                    onChange={e => setForm({...form, amount: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={e => setForm({...form, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  {editingId ? "Save Changes" : "Add Transaction"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Savings goal modal */}
      {showGoalModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>Create Savings Goal</h2>
                <p>Set a target and start saving.</p>
              </div>
              <button onClick={() => setShowGoalModal(false)}><X/></button>
            </div>

            <form onSubmit={handleGoalSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Goal Name</label>
                  <input
                    required
                    placeholder="e.g. Buy a new car"
                    value={goalForm.name}
                    onChange={e => setGoalForm({...goalForm, name: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Target Amount ($)</label>
                  <input
                    required
                    min="1"
                    type="number"
                    value={goalForm.target}
                    onChange={e => setGoalForm({...goalForm, target: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Already Saved ($)</label>
                  <input
                    min="0"
                    type="number"
                    value={goalForm.saved}
                    onChange={e => setGoalForm({...goalForm, saved: e.target.value})}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowGoalModal(false)}
                >
                  Cancel
                </button>
                <button className="primary-btn" type="submit">
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
