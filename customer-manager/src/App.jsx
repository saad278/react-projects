
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const initialCustomers = [
  {
    id: 1,
    name: "Sophia Anderson",
    email: "sophia@example.com",
    phone: "+1 555 123 4567",
    company: "Acme Corporation",
    location: "New York, USA",
    status: "Active",
    joined: "2026-01-12",
    notes: "Interested in premium services."
  },
  {
    id: 2,
    name: "James Wilson",
    email: "james@example.com",
    phone: "+1 555 234 5678",
    company: "Bright Solutions",
    location: "London, UK",
    status: "Lead",
    joined: "2026-02-05",
    notes: "Follow up about the proposal."
  },
  {
    id: 3,
    name: "Olivia Martinez",
    email: "olivia@example.com",
    phone: "+1 555 345 6789",
    company: "Creative Studio",
    location: "Madrid, Spain",
    status: "Active",
    joined: "2026-02-18",
    notes: "Existing customer."
  },
  {
    id: 4,
    name: "William Brown",
    email: "william@example.com",
    phone: "+1 555 456 7890",
    company: "TechWorld",
    location: "Toronto, Canada",
    status: "Inactive",
    joined: "2026-03-01",
    notes: "Account currently inactive."
  },
  {
    id: 5,
    name: "Emma Taylor",
    email: "emma@example.com",
    phone: "+1 555 567 8901",
    company: "Digital Works",
    location: "Berlin, Germany",
    status: "Lead",
    joined: "2026-03-10",
    notes: "Requested a product demonstration."
  }
];

const emptyCustomer = {
  name: "",
  email: "",
  phone: "",
  company: "",
  location: "",
  status: "Lead",
  notes: ""
};

function App() {
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem("customer-manager-data");
      return saved ? JSON.parse(saved) : initialCustomers;
    } catch {
      return initialCustomers;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [activePage, setActivePage] = useState("Customers");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [form, setForm] = useState(emptyCustomer);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "customer-manager-data",
      JSON.stringify(customers)
    );
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const term = search.toLowerCase();

      const matchesSearch = [
        customer.name,
        customer.email,
        customer.company,
        customer.phone
      ].some(value => value?.toLowerCase().includes(term));

      const matchesFilter =
        filter === "All" || customer.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [customers, search, filter]);

  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === "Active").length,
    leads: customers.filter(c => c.status === "Lead").length,
    inactive: customers.filter(c => c.status === "Inactive").length
  };

  function openAddModal() {
    setEditingId(null);
    setForm(emptyCustomer);
    setModal(true);
  }

  function openEditModal(customer) {
    setEditingId(customer.id);
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      location: customer.location,
      status: customer.status,
      notes: customer.notes
    });
    setModal(true);
    setSelectedCustomer(null);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      setCustomers(previous =>
        previous.map(customer =>
          customer.id === editingId
            ? { ...customer, ...form }
            : customer
        )
      );
    } else {
      setCustomers(previous => [
        {
          ...form,
          id: Date.now(),
          joined: new Date().toISOString().slice(0, 10)
        },
        ...previous
      ]);
    }

    setModal(false);
    setForm(emptyCustomer);
    setEditingId(null);
  }

  function deleteCustomer(id) {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      setCustomers(previous =>
        previous.filter(customer => customer.id !== id)
      );
      setSelectedCustomer(null);
    }
  }

  function exportCSV() {
    const headers = [
      "Name", "Email", "Phone", "Company",
      "Location", "Status", "Joined"
    ];

    const rows = customers.map(c => [
      c.name, c.email, c.phone, c.company,
      c.location, c.status, c.joined
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "customers.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function initials(name) {
    return name
      .split(" ")
      .map(part => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  const navigation = [
    { name: "Dashboard", icon: "▦" },
    { name: "Customers", icon: "♙" },
    { name: "Reports", icon: "▤" }
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>ClientFlow</span>
        </div>

        <div className="workspace">
          <small>WORKSPACE</small>
          <div className="workspace-name">
            <span className="workspace-dot"></span>
            My Business
            <span className="workspace-arrow">⌄</span>
          </div>
        </div>

        <nav className="navigation">
          <small>MENU</small>
          {navigation.map(item => (
            <button
              key={item.name}
              className={`nav-link ${
                activePage === item.name ? "nav-active" : ""
              }`}
              onClick={() => {
                setActivePage(item.name);
                setMenuOpen(false);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
              {item.name === "Customers" && (
                <span className="nav-count">{customers.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <strong>Need some help?</strong>
            <p>Manage your customers with ease.</p>
            <button onClick={() => alert("Welcome to ClientFlow!")}>
              Learn more →
            </button>
          </div>

          <div className="profile">
            <div className="profile-avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <small>Administrator</small>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> {activePage}
          </div>

          <div className="topbar-actions">
            <button className="icon-button" title="Notifications">
              ♧
              <span className="notification-dot"></span>
            </button>
            <div className="topbar-avatar">JD</div>
          </div>
        </header>

        <div className="page-content">
          {activePage === "Dashboard" && (
            <Dashboard
              stats={stats}
              customers={customers}
              onNavigate={() => setActivePage("Customers")}
            />
          )}

          {activePage === "Reports" && (
            <Reports customers={customers} stats={stats} />
          )}

          {activePage === "Customers" && (
            <>
              <section className="page-heading">
                <div>
                  <div className="eyebrow">CUSTOMER RELATIONSHIPS</div>
                  <h1>Customers</h1>
                  <p>Manage your customers and grow your business.</p>
                </div>

                <div className="heading-actions">
                  <button className="secondary-button" onClick={exportCSV}>
                    ↓ Export CSV
                  </button>
                  <button className="primary-button" onClick={openAddModal}>
                    + Add Customer
                  </button>
                </div>
              </section>

              <section className="stats-grid">
                <StatCard
                  title="Total Customers"
                  value={stats.total}
                  icon="♙"
                  color="purple"
                  detail="All customer records"
                />
                <StatCard
                  title="Active Customers"
                  value={stats.active}
                  icon="✓"
                  color="green"
                  detail="Currently active"
                />
                <StatCard
                  title="Potential Leads"
                  value={stats.leads}
                  icon="✧"
                  color="orange"
                  detail="Potential customers"
                />
                <StatCard
                  title="Inactive Customers"
                  value={stats.inactive}
                  icon="◷"
                  color="blue"
                  detail="Currently inactive"
                />
              </section>

              <section className="table-panel">
                <div className="table-heading">
                  <div>
                    <h2>All Customers</h2>
                    <p>View and manage your customer database.</p>
                  </div>
                  <span className="record-count">
                    {filteredCustomers.length} records
                  </span>
                </div>

                <div className="table-toolbar">
                  <div className="search-box">
                    <span>⌕</span>
                    <input
                      type="text"
                      placeholder="Search customers..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                      <button onClick={() => setSearch("")}>×</button>
                    )}
                  </div>

                  <select
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="All">All statuses</option>
                    <option value="Active">Active</option>
                    <option value="Lead">Lead</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>CUSTOMER</th>
                        <th>COMPANY</th>
                        <th>PHONE</th>
                        <th>LOCATION</th>
                        <th>STATUS</th>
                        <th>JOINED</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCustomers.map(customer => (
                        <tr key={customer.id}>
                          <td>
                            <button
                              className="customer-cell"
                              onClick={() => setSelectedCustomer(customer)}
                            >
                              <span className="customer-avatar">
                                {initials(customer.name)}
                              </span>
                              <span className="customer-info">
                                <strong>{customer.name}</strong>
                                <small>{customer.email}</small>
                              </span>
                            </button>
                          </td>
                          <td>{customer.company || "—"}</td>
                          <td>{customer.phone || "—"}</td>
                          <td>{customer.location || "—"}</td>
                          <td>
                            <span className={`status status-${customer.status.toLowerCase()}`}>
                              {customer.status}
                            </span>
                          </td>
                          <td>{customer.joined || "—"}</td>
                          <td>
                            <div className="action-buttons">
                              <button
                                title="View"
                                onClick={() => setSelectedCustomer(customer)}
                              >⌕</button>
                              <button
                                title="Edit"
                                onClick={() => openEditModal(customer)}
                              >✎</button>
                              <button
                                title="Delete"
                                onClick={() => deleteCustomer(customer.id)}
                              >×</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredCustomers.length === 0 && (
                    <div className="empty-state">
                      <div>♙</div>
                      <h3>No customers found</h3>
                      <p>Try another search or add a new customer.</p>
                      <button className="primary-button" onClick={openAddModal}>
                        + Add Customer
                      </button>
                    </div>
                  )}
                </div>

                <div className="table-footer">
                  Showing {filteredCustomers.length} of {customers.length} customers
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {modal && (
        <div className="modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setModal(false);
        }}>
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Customer" : "Add New Customer"}</h2>
                <p>Enter the customer's information below.</p>
              </div>
              <button className="close-button" onClick={() => setModal(false)}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Full Name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />
                </label>

                <label>
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    required
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 555 000 0000"
                  />
                </label>

                <label>
                  Company
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company name"
                  />
                </label>

                <label>
                  Location
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                  />
                </label>

                <label>
                  Customer Status
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option>Lead</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>

                <label className="full-width">
                  Notes
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Add customer notes..."
                    rows="3"
                  />
                </label>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  {editingId ? "Save Changes" : "Create Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedCustomer && (
        <div className="modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setSelectedCustomer(null);
        }}>
          <div className="modal details-modal">
            <div className="modal-header">
              <div>
                <h2>Customer Details</h2>
                <p>Customer profile and contact information.</p>
              </div>
              <button className="close-button" onClick={() => setSelectedCustomer(null)}>
                ×
              </button>
            </div>

            <div className="details-profile">
              <div className="details-avatar">
                {initials(selectedCustomer.name)}
              </div>
              <h2>{selectedCustomer.name}</h2>
              <p>{selectedCustomer.company || "No company"}</p>
              <span className={`status status-${selectedCustomer.status.toLowerCase()}`}>
                {selectedCustomer.status}
              </span>
            </div>

            <div className="details-list">
              <Detail label="Email" value={selectedCustomer.email} />
              <Detail label="Phone" value={selectedCustomer.phone} />
              <Detail label="Company" value={selectedCustomer.company} />
              <Detail label="Location" value={selectedCustomer.location} />
              <Detail label="Joined" value={selectedCustomer.joined} />
              <Detail label="Notes" value={selectedCustomer.notes} />
            </div>

            <div className="modal-footer">
              <button
                className="secondary-button"
                onClick={() => openEditModal(selectedCustomer)}
              >
                ✎ Edit Customer
              </button>
              <button
                className="primary-button"
                onClick={() => setSelectedCustomer(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color, detail }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${color}`}>{icon}</div>
      </div>
      <h2>{value}</h2>
      <p>{detail}</p>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="detail-row">
      <span>{label}</span>
      <strong>{value || "—"}</strong>
    </div>
  );
}

function Dashboard({ stats, customers, onNavigate }) {
  const recent = [...customers]
    .sort((a, b) => (b.joined || "").localeCompare(a.joined || ""))
    .slice(0, 5);

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your customers.</p>
        </div>
        <button className="primary-button" onClick={onNavigate}>
          View Customers →
        </button>
      </section>

      <section className="stats-grid">
        <StatCard title="Total Customers" value={stats.total} icon="♙" color="purple" detail="All records" />
        <StatCard title="Active Customers" value={stats.active} icon="✓" color="green" detail="Currently active" />
        <StatCard title="Potential Leads" value={stats.leads} icon="✧" color="orange" detail="Potential customers" />
        <StatCard title="Inactive Customers" value={stats.inactive} icon="◷" color="blue" detail="Currently inactive" />
      </section>

      <section className="table-panel">
        <div className="table-heading">
          <div>
            <h2>Recent Customers</h2>
            <p>Your latest customer records.</p>
          </div>
          <button className="secondary-button" onClick={onNavigate}>View all →</button>
        </div>

        {recent.length ? recent.map(customer => (
          <div className="recent-row" key={customer.id}>
            <div className="customer-avatar">
              {customer.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
            </div>
            <div className="recent-info">
              <strong>{customer.name}</strong>
              <small>{customer.email}</small>
            </div>
            <span className={`status status-${customer.status.toLowerCase()}`}>
              {customer.status}
            </span>
          </div>
        )) : <p className="empty-message">No customers yet.</p>}
      </section>
    </>
  );
}

function Reports({ customers, stats }) {
  const percentage = value =>
    stats.total ? Math.round(value / stats.total * 100) : 0;

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow">BUSINESS INSIGHTS</div>
          <h1>Reports</h1>
          <p>Understand your customer database at a glance.</p>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard title="Total Customers" value={stats.total} icon="♙" color="purple" detail="All records" />
        <StatCard title="Active Customers" value={stats.active} icon="✓" color="green" detail={`${percentage(stats.active)}% of total`} />
        <StatCard title="Potential Leads" value={stats.leads} icon="✧" color="orange" detail={`${percentage(stats.leads)}% of total`} />
        <StatCard title="Inactive Customers" value={stats.inactive} icon="◷" color="blue" detail={`${percentage(stats.inactive)}% of total`} />
      </section>

      <section className="table-panel report-panel">
        <div className="table-heading">
          <div>
            <h2>Customer Status Breakdown</h2>
            <p>Distribution of your customer records.</p>
          </div>
        </div>
        {[
          ["Active", stats.active, "green"],
          ["Lead", stats.leads, "orange"],
          ["Inactive", stats.inactive, "blue"]
        ].map(([label, value, color]) => (
          <div className="report-row" key={label}>
            <div className="report-label">
              <strong>{label}</strong>
              <span>{value} customers · {percentage(value)}%</span>
            </div>
            <div className="progress-track">
              <div
                className={`progress-fill ${color}`}
                style={{ width: `${percentage(value)}%` }}
              />
            </div>
          </div>
        ))}
        <div className="report-total">Total records: {customers.length}</div>
      </section>
    </>
  );
}

export default App;
