
import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

const initialTransactions = [
  { id: 1, title: "Salary", category: "Salary", amount: 4500, type: "income", date: "2026-12-01" },
  { id: 2, title: "Groceries", category: "Food", amount: 120, type: "expense", date: "2026-12-02" },
  { id: 3, title: "Netflix Subscription", category: "Entertainment", amount: 15, type: "expense", date: "2026-12-03" },
  { id: 4, title: "Freelance Project", category: "Freelance", amount: 850, type: "income", date: "2026-12-04" },
  { id: 5, title: "Electricity Bill", category: "Bills", amount: 95, type: "expense", date: "2026-12-05" },
  { id: 6, title: "Restaurant", category: "Food", amount: 65, type: "expense", date: "2026-12-06" },
  { id: 7, title: "Shopping", category: "Shopping", amount: 210, type: "expense", date: "2026-12-06" }
];

const categories = [
  "Food", "Shopping", "Transportation", "Bills",
  "Entertainment", "Health", "Education", "Salary",
  "Freelance", "Other"
];

const currency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("expense-transactions");
      return saved !== null ? JSON.parse(saved) : initialTransactions;
    } catch {
      return initialTransactions;
    }
  });

  const [activePage, setActivePage] = useState("dashboard");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "Food",
    amount: "",
    type: "expense",
    date: new Date().toISOString().slice(0, 10)
  });

  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  useEffect(() => {
    localStorage.setItem(
      "expense-transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const monthlyTransactions = useMemo(
    () => transactions.filter(t => t.date.startsWith(selectedMonth)),
    [transactions, selectedMonth]
  );

  const totalIncome = monthlyTransactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = monthlyTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const filteredTransactions = monthlyTransactions
    .filter(t => filter === "all" || t.type === filter)
    .filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  const categoryTotals = useMemo(() => {
    return categories.map(category => ({
      name: category,
      total: monthlyTransactions
        .filter(t => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + t.amount, 0)
    })).filter(item => item.total > 0)
      .sort((a, b) => b.total - a.total);
  }, [monthlyTransactions]);

  const maxCategory = Math.max(
    ...categoryTotals.map(item => item.total),
    1
  );

  const monthlyChart = useMemo(() => {
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        Number(selectedMonth.slice(0, 4)),
        Number(selectedMonth.slice(5, 7)) - 1 - (5 - index),
        1
      );

      const month = date.toISOString().slice(0, 7);
      const label = date.toLocaleString("en-US", { month: "short" });

      const income = transactions
        .filter(t => t.type === "income" && t.date.startsWith(month))
        .reduce((sum, t) => sum + t.amount, 0);

      const expense = transactions
        .filter(t => t.type === "expense" && t.date.startsWith(month))
        .reduce((sum, t) => sum + t.amount, 0);

      return { label, income, expense };
    });
  }, [transactions, selectedMonth]);

  const chartMax = Math.max(
    ...monthlyChart.flatMap(m => [m.income, m.expense]),
    1
  );

  function openAddModal() {
    setEditingId(null);
    setForm({
      title: "",
      category: "Food",
      amount: "",
      type: "expense",
      date: new Date().toISOString().slice(0, 10)
    });
    setShowModal(true);
  }

  function openEditModal(transaction) {
    setEditingId(transaction.id);
    setForm({
      title: transaction.title,
      category: transaction.category,
      amount: String(transaction.amount),
      type: transaction.type,
      date: transaction.date
    });
    setShowModal(true);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const amount = Number(form.amount);

    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0 || !form.date) {
      alert("Please enter valid transaction details.");
      return;
    }

    const transaction = {
      id: editingId ?? Date.now(),
      title: form.title.trim(),
      category: form.category,
      amount,
      type: form.type,
      date: form.date
    };

    if (editingId !== null) {
      setTransactions(prev =>
        prev.map(t => t.id === editingId ? transaction : t)
      );
    } else {
      setTransactions(prev => [transaction, ...prev]);
    }

    setShowModal(false);
  }

  function deleteTransaction(id) {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  }

  function exportCSV() {
    const rows = [
      ["Title", "Category", "Type", "Amount", "Date"],
      ...filteredTransactions.map(t => [
        t.title, t.category, t.type, t.amount, t.date
      ])
    ];

    const csv = rows.map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "expense-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">$</div>
          <span>FinTrack</span>
        </div>

        <p className="nav-label">MENU</p>

        <button
          className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => setActivePage("dashboard")}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          className={`nav-link ${activePage === "transactions" ? "active" : ""}`}
          onClick={() => setActivePage("transactions")}
        >
          <span>↔</span> Transactions
        </button>

        <button
          className={`nav-link ${activePage === "analytics" ? "active" : ""}`}
          onClick={() => setActivePage("analytics")}
        >
          <span>▥</span> Analytics
        </button>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <small>Personal Account</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>
              {activePage === "dashboard" ? "Dashboard" :
               activePage === "transactions" ? "Transactions" : "Analytics"}
            </h1>
            <p>Welcome back, John! Here's your financial overview.</p>
          </div>

          <div className="top-actions">
            <input
              type="month"
              value={selectedMonth}
              onChange={e => setSelectedMonth(e.target.value)}
              aria-label="Select month"
            />
            <button className="primary-btn" onClick={openAddModal}>
              + Add Transaction
            </button>
          </div>
        </header>

        {activePage !== "analytics" && (
          <section className="summary-grid">

            <div className="summary-card balance-card">
              <div className="card-top">
                <span>Total Balance</span>
                <span className="card-icon">◈</span>
              </div>
              <h2>{currency(balance)}</h2>
              <small>Monthly income minus expenses</small>
            </div>

            <div className="summary-card">
              <div className="card-top">
                <span>Total Income</span>
                <span className="card-icon green">↗</span>
              </div>
              <h2>{currency(totalIncome)}</h2>
              <small className="green-text">Money received this month</small>
            </div>

            <div className="summary-card">
              <div className="card-top">
                <span>Total Expenses</span>
                <span className="card-icon red">↘</span>
              </div>
              <h2>{currency(totalExpenses)}</h2>
              <small className="red-text">Money spent this month</small>
            </div>

            <div className="summary-card">
              <div className="card-top">
                <span>Transactions</span>
                <span className="card-icon purple">▤</span>
              </div>
              <h2>{monthlyTransactions.length}</h2>
              <small>Transactions this month</small>
            </div>

          </section>
        )}

        {(activePage === "dashboard" || activePage === "analytics") && (
          <section className="charts-grid">

            <div className="panel chart-panel">
              <div className="panel-header">
                <div>
                  <h3>Income vs Expenses</h3>
                  <p>Monthly financial activity</p>
                </div>
                <span className="chart-legend">
                  <i className="legend-income"></i> Income
                  <i className="legend-expense"></i> Expenses
                </span>
              </div>

              <div className="bar-chart">
                {monthlyChart.map((month, index) => (
                  <div className="bar-group" key={index}>
                    <div className="bars">
                      <div
                        className="bar income-bar"
                        style={{ height: `${month.income / chartMax * 100}%` }}
                        title={`Income: ${currency(month.income)}`}
                      />
                      <div
                        className="bar expense-bar"
                        style={{ height: `${month.expense / chartMax * 100}%` }}
                        title={`Expenses: ${currency(month.expense)}`}
                      />
                    </div>
                    <span>{month.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel category-panel">
              <div className="panel-header">
                <div>
                  <h3>Spending by Category</h3>
                  <p>Expense distribution</p>
                </div>
              </div>

              {categoryTotals.length === 0 ? (
                <p className="empty-message">No expenses recorded this month.</p>
              ) : (
                <div className="category-list">
                  {categoryTotals.map((item, index) => (
                    <div className="category-item" key={item.name}>
                      <div className="category-info">
                        <span>
                          <i className={`category-dot dot-${index % 5}`} />
                          {item.name}
                        </span>
                        <strong>{currency(item.total)}</strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className={`progress-fill fill-${index % 5}`}
                          style={{ width: `${item.total / maxCategory * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </section>
        )}

        {activePage !== "analytics" && (
          <section className="panel transactions-panel">
            <div className="panel-header transaction-heading">
              <div>
                <h3>{activePage === "dashboard" ? "Recent Transactions" : "All Transactions"}</h3>
                <p>Manage your financial activities</p>
              </div>
              <button className="text-btn" onClick={() => setActivePage("transactions")}>
                View all →
              </button>
            </div>

            <div className="table-controls">
              <input
                type="search"
                placeholder="Search transactions..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">All Transactions</option>
                <option value="income">Income</option>
                <option value="expense">Expenses</option>
              </select>

              <button className="secondary-btn" onClick={exportCSV}>
                ↓ Export CSV
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>TRANSACTION</th>
                    <th>CATEGORY</th>
                    <th>DATE</th>
                    <th>AMOUNT</th>
                    <th>TYPE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {(activePage === "dashboard"
                    ? filteredTransactions.slice(0, 5)
                    : filteredTransactions
                  ).map(t => (
                    <tr key={t.id}>
                      <td>
                        <div className="transaction-name">
                          <div className={`transaction-icon ${t.type}`}>
                            {t.type === "income" ? "↗" : "↘"}
                          </div>
                          <strong>{t.title}</strong>
                        </div>
                      </td>
                      <td><span className="category-badge">{t.category}</span></td>
                      <td>{new Date(t.date + "T00:00:00").toLocaleDateString("en-US", {
                        month: "short", day: "numeric", year: "numeric"
                      })}</td>
                      <td className={t.type === "income" ? "green-text" : "red-text"}>
                        <strong>{t.type === "income" ? "+" : "-"}{currency(t.amount)}</strong>
                      </td>
                      <td>
                        <span className={`type-badge ${t.type}`}>{t.type}</span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button onClick={() => openEditModal(t)} title="Edit">✎</button>
                          <button onClick={() => deleteTransaction(t.id)} title="Delete">×</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredTransactions.length === 0 && (
                <p className="empty-message">No transactions found.</p>
              )}
            </div>
          </section>
        )}

        {activePage === "analytics" && (
          <section className="panel analytics-details">
            <div className="panel-header">
              <div>
                <h3>Expense Analysis</h3>
                <p>Detailed breakdown for the selected month</p>
              </div>
            </div>
            <div className="analytics-total">
              <span>Total spending</span>
              <h2>{currency(totalExpenses)}</h2>
            </div>
            {categoryTotals.map(item => (
              <div className="category-item" key={item.name}>
                <div className="category-info">
                  <span>{item.name}</span>
                  <strong>{currency(item.total)} · {totalExpenses
                    ? (item.total / totalExpenses * 100).toFixed(1) : 0}%</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.total / maxCategory * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {categoryTotals.length === 0 && (
              <p className="empty-message">No expenses to analyze.</p>
            )}
          </section>
        )}

      </main>

      {showModal && (
        <div className="modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setShowModal(false);
        }}>
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Transaction" : "Add Transaction"}</h2>
                <p>Enter your transaction details below.</p>
              </div>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Transaction Title</label>
              <input
                type="text"
                placeholder="e.g. Grocery shopping"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />

              <label>Amount ($)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                required
              />

              <label>Transaction Type</label>
              <select
                value={form.type}
                onChange={e => setForm({
                  ...form,
                  type: e.target.value,
                  category: e.target.value === "income" ? "Salary" : "Food"
                })}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>

              <label>Category</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
              >
                {categories
                  .filter(c => form.type === "income"
                    ? ["Salary", "Freelance", "Other"].includes(c)
                    : !["Salary", "Freelance"].includes(c))
                  .map(c => <option key={c}>{c}</option>)}
              </select>

              <label>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
              />

              <div className="modal-actions">
                <button type="button" className="secondary-btn" onClick={() => setShowModal(false)}>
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

    </div>
  );
}

export default App;