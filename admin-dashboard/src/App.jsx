import { useState, useEffect } from "react";
import "./App.css";

const initialUsers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    role: "Administrator",
    status: "Active",
    joined: "2026-10-12"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Editor",
    status: "Active",
    joined: "2026-10-15"
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    role: "Customer",
    status: "Inactive",
    joined: "2026-10-20"
  },
  {
    id: 4,
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Editor",
    status: "Active",
    joined: "2026-11-02"
  },
  {
    id: 5,
    name: "Daniel Wilson",
    email: "daniel@example.com",
    role: "Customer",
    status: "Active",
    joined: "2026-11-10"
  },
  {
    id: 6,
    name: "Olivia Martin",
    email: "olivia@example.com",
    role: "Customer",
    status: "Active",
    joined: "2026-11-18"
  }
];

const initialOrders = [
  {
    id: "#ORD-1001",
    customer: "John Smith",
    product: "Wireless Headphones",
    amount: 89.99,
    status: "Completed",
    date: "2026-12-01"
  },
  {
    id: "#ORD-1002",
    customer: "Sarah Johnson",
    product: "Smart Watch",
    amount: 149.99,
    status: "Pending",
    date: "2026-12-02"
  },
  {
    id: "#ORD-1003",
    customer: "Michael Brown",
    product: "Running Sneakers",
    amount: 79.99,
    status: "Processing",
    date: "2026-12-03"
  },
  {
    id: "#ORD-1004",
    customer: "Emma Davis",
    product: "Classic Backpack",
    amount: 49.99,
    status: "Completed",
    date: "2026-12-04"
  },
  {
    id: "#ORD-1005",
    customer: "Daniel Wilson",
    product: "Modern Camera",
    amount: 599.99,
    status: "Cancelled",
    date: "2026-12-05"
  }
];

const initialActivities = [
  {
    id: 1,
    title: "New user registered",
    description: "Olivia Martin created an account.",
    time: "10 minutes ago",
    type: "user"
  },
  {
    id: 2,
    title: "New order received",
    description: "Order #ORD-1005 was placed.",
    time: "30 minutes ago",
    type: "order"
  },
  {
    id: 3,
    title: "User profile updated",
    description: "Sarah Johnson updated her profile.",
    time: "1 hour ago",
    type: "user"
  },
  {
    id: 4,
    title: "Payment completed",
    description: "A payment of $149.99 was received.",
    time: "2 hours ago",
    type: "payment"
  }
];

function App() {
  const [page, setPage] = useState("dashboard");

  const [users, setUsers] = useState(() =>
    JSON.parse(localStorage.getItem("adminUsers") || "null") || initialUsers
  );

  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("adminOrders") || "null") || initialOrders
  );

  const [activities, setActivities] = useState(() =>
    JSON.parse(localStorage.getItem("adminActivities") || "null") || initialActivities
  );

  const [search, setSearch] = useState("");
  const [userModal, setUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [notice, setNotice] = useState("");
  const [settings, setSettings] = useState({
    storeName: "AdminPanel",
    email: "admin@example.com",
    notifications: true,
    darkMode: false
  });

  useEffect(() => {
    localStorage.setItem("adminUsers", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("adminOrders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("adminActivities", JSON.stringify(activities));
  }, [activities]);

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const addActivity = (title, description, type = "user") => {
    setActivities(prev => [
      {
        id: Date.now(),
        title,
        description,
        time: "Just now",
        type
      },
      ...prev
    ]);
  };

  const saveUser = (userData) => {
    if (editingUser) {
      setUsers(prev =>
        prev.map(user =>
          user.id === editingUser.id
            ? { ...userData, id: user.id }
            : user
        )
      );
      addActivity("User updated", `${userData.name} was updated.`);
      notify("User updated successfully!");
    } else {
      setUsers(prev => [
        { ...userData, id: Date.now() },
        ...prev
      ]);
      addActivity("New user added", `${userData.name} was added.`);
      notify("User added successfully!");
    }

    setUserModal(false);
    setEditingUser(null);
  };

  const deleteUser = (user) => {
    if (!window.confirm(`Delete ${user.name}?`)) return;

    setUsers(prev => prev.filter(item => item.id !== user.id));
    addActivity("User deleted", `${user.name} was removed.`);
    notify("User deleted successfully!");
  };

  const updateOrder = (id, status) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );

    addActivity("Order updated", `${id} changed to ${status}.`, "order");
    notify("Order status updated!");
  };

  const totalRevenue = orders
    .filter(order => order.status === "Completed")
    .reduce((sum, order) => sum + order.amount, 0);

  const activeUsers = users.filter(
    user => user.status === "Active"
  ).length;

  const stats = [
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`,
      icon: "$",
      color: "purple",
      change: "+12.5%"
    },
    {
      label: "Total Users",
      value: users.length,
      icon: "♙",
      color: "blue",
      change: "+8.2%"
    },
    {
      label: "Total Orders",
      value: orders.length,
      icon: "▣",
      color: "orange",
      change: "+5.4%"
    },
    {
      label: "Active Users",
      value: activeUsers,
      icon: "✓",
      color: "green",
      change: "+10.1%"
    }
  ];

  const pageTitles = {
    dashboard: "Dashboard",
    users: "User Management",
    orders: "Order Management",
    analytics: "Analytics",
    activity: "Activity Logs",
    settings: "Settings"
  };

  return (
    <div className={`admin-app ${settings.darkMode ? "dark-mode" : ""}`}>

      <Sidebar
        page={page}
        setPage={setPage}
        storeName={settings.storeName}
      />

      <main className="main-content">

        <Header
          title={pageTitles[page]}
          search={search}
          setSearch={setSearch}
        />

        {notice && (
          <div className="notification">{notice}</div>
        )}

        {page === "dashboard" && (
          <Dashboard
            stats={stats}
            users={users}
            orders={orders}
            activities={activities}
            setPage={setPage}
          />
        )}

        {page === "users" && (
          <Users
            users={users}
            search={search}
            setSearch={setSearch}
            onAdd={() => {
              setEditingUser(null);
              setUserModal(true);
            }}
            onEdit={(user) => {
              setEditingUser(user);
              setUserModal(true);
            }}
            onDelete={deleteUser}
          />
        )}

        {page === "orders" && (
          <Orders
            orders={orders}
            search={search}
            setSearch={setSearch}
            onUpdate={updateOrder}
          />
        )}

        {page === "analytics" && (
          <Analytics users={users} orders={orders} />
        )}

        {page === "activity" && (
          <Activity activities={activities} />
        )}

        {page === "settings" && (
          <Settings
            settings={settings}
            setSettings={setSettings}
            notify={notify}
          />
        )}

      </main>

      {userModal && (
        <UserModal
          user={editingUser}
          onSave={saveUser}
          onClose={() => {
            setUserModal(false);
            setEditingUser(null);
          }}
        />
      )}

    </div>
  );
}

/* Sidebar */

function Sidebar({ page, setPage, storeName }) {
  const menu = [
    ["dashboard", "▦", "Dashboard"],
    ["users", "♙", "Users"],
    ["orders", "▣", "Orders"],
    ["analytics", "▥", "Analytics"],
    ["activity", "◷", "Activity Logs"],
    ["settings", "⚙", "Settings"]
  ];

  return (
    <aside className="sidebar">

      <div className="brand">
        <span>◈</span> {storeName}
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {menu.map(([id, icon, label]) => (
          <button
            key={id}
            className={page === id ? "menu-item active" : "menu-item"}
            onClick={() => setPage(id)}
          >
            <span className="menu-icon">{icon}</span>
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-profile">
        <div className="avatar">AD</div>
        <div>
          <strong>Admin User</strong>
          <small>Super Administrator</small>
        </div>
      </div>

    </aside>
  );
}

/* Header */

function Header({ title, search, setSearch }) {
  return (
    <header className="header">

      <div>
        <h2>{title}</h2>
        <p>Welcome back! Here's your administration overview.</p>
      </div>

      <div className="header-actions">
        <div className="global-search">
          <span>⌕</span>
          <input
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <button className="notification-icon" title="Notifications">
          ♧
          <span />
        </button>

        <div className="avatar">AD</div>
      </div>

    </header>
  );
}

/* Dashboard */

function Dashboard({ stats, users, orders, activities, setPage }) {
  return (
    <section className="page">

      <div className="welcome-row">
        <div>
          <h1>Overview</h1>
          <p>Here's what's happening with your business today.</p>
        </div>

        <span className="date-label">December 2026</span>
      </div>

      <div className="stats-grid">
        {stats.map(stat => (
          <div className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <div className="stat-info">
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
              <small className="positive">
                ↑ {stat.change} <span>from last month</span>
              </small>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">

        <div className="panel revenue-panel">
          <div className="panel-heading">
            <div>
              <h3>Revenue Overview</h3>
              <p>Monthly revenue performance</p>
            </div>

            <select defaultValue="2026">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>

          <RevenueChart />
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest system activities</p>
            </div>

            <button className="view-link" onClick={() => setPage("activity")}>
              View All
            </button>
          </div>

          <div className="activity-list">
            {activities.slice(0, 4).map(item => (
              <div className="activity-item" key={item.id}>
                <div className={`activity-dot ${item.type}`} />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <small>{item.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="panel table-panel">

        <div className="panel-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest customer transactions</p>
          </div>

          <button className="view-link" onClick={() => setPage("orders")}>
            View All →
          </button>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.slice(0, 5).map(order => (
                <tr key={order.id}>
                  <td><strong>{order.id}</strong></td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td>${order.amount.toFixed(2)}</td>
                  <td>{order.date}</td>
                  <td><Status status={order.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Recently Registered Users</h3>
            <p>Your latest registered accounts</p>
          </div>

          <button className="view-link" onClick={() => setPage("users")}>
            Manage Users →
          </button>
        </div>

        <div className="mini-users">
          {users.slice(0, 4).map(user => (
            <div className="mini-user" key={user.id}>
              <div className="avatar">{user.name.slice(0, 1)}</div>
              <div>
                <strong>{user.name}</strong>
                <small>{user.email}</small>
              </div>
              <Status status={user.status} />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

/* Revenue Chart */

function RevenueChart() {
  const values = [25, 38, 32, 52, 45, 67, 58, 75, 63, 88, 76, 95];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const points = values.map((value, index) =>
    `${index * (300 / 11)},${130 - value * 1.15}`
  ).join(" ");

  return (
    <div className="chart-container">
      <div className="chart-total">
        <h2>$24,680</h2>
        <span>↑ 12.5%</span>
      </div>

      <svg viewBox="0 0 320 145" className="revenue-chart">
        {[20, 50, 80, 110].map(y => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="320"
            y2={y}
            stroke="currentColor"
            opacity=".1"
            strokeDasharray="4 4"
          />
        ))}

        <polyline
          points={points}
          fill="none"
          stroke="#6C70F5"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {values.map((value, index) => (
          <circle
            key={index}
            cx={index * (300 / 11)}
            cy={130 - value * 1.15}
            r="3"
            fill="#6C70F5"
          />
        ))}
      </svg>

      <div className="chart-months">
        {months.map(month => <span key={month}>{month}</span>)}
      </div>
    </div>
  );
}

/* Status */

function Status({ status }) {
  return (
    <span className={`status ${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

/* Users */

function Users({ users, search, setSearch, onAdd, onEdit, onDelete }) {
  const [filter, setFilter] = useState("All");

  const filtered = users.filter(user =>
    (
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    ) &&
    (filter === "All" || user.status === filter)
  );

  return (
    <section className="page">

      <div className="welcome-row">
        <div>
          <h1>User Management</h1>
          <p>Manage user accounts, roles and permissions.</p>
        </div>

        <button className="primary-btn" onClick={onAdd}>
          + Add New User
        </button>
      </div>

      <div className="panel">

        <div className="toolbar">
          <input
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <div className="avatar">{user.name.charAt(0)}</div>
                      <strong>{user.name}</strong>
                    </div>
                  </td>

                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.joined}</td>
                  <td><Status status={user.status} /></td>

                  <td>
                    <div className="row-actions">
                      <button onClick={() => onEdit(user)}>Edit</button>
                      <button
                        className="delete-action"
                        onClick={() => onDelete(user)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          Showing {filtered.length} of {users.length} users
        </div>

      </div>

    </section>
  );
}

/* User Modal */

function UserModal({ user, onSave, onClose }) {
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "Customer",
    status: user?.status || "Active",
    joined: user?.joined || new Date().toISOString().slice(0, 10)
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form
        className="user-modal"
        onSubmit={submit}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <h2>{user ? "Edit User" : "Add New User"}</h2>
            <p>Enter the user information below.</p>
          </div>
          <button type="button" onClick={onClose}>×</button>
        </div>

        <label>Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={update}
          required
          placeholder="Enter full name"
        />

        <label>Email Address</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          required
          placeholder="Enter email address"
        />

        <label>Role</label>
        <select name="role" value={form.role} onChange={update}>
          <option>Administrator</option>
          <option>Editor</option>
          <option>Customer</option>
        </select>

        <label>Status</label>
        <select name="status" value={form.status} onChange={update}>
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <div className="modal-actions">
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary-btn">
            {user ? "Save Changes" : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* Orders */

function Orders({ orders, search, setSearch, onUpdate }) {
  const [filter, setFilter] = useState("All");

  const filtered = orders.filter(order =>
    (
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.product.toLowerCase().includes(search.toLowerCase())
    ) &&
    (filter === "All" || order.status === filter)
  );

  return (
    <section className="page">

      <div className="welcome-row">
        <div>
          <h1>Order Management</h1>
          <p>Monitor and manage customer orders.</p>
        </div>
      </div>

      <div className="panel">

        <div className="toolbar">
          <input
            placeholder="Search orders..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Cancelled</option>
          </select>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(order => (
                <tr key={order.id}>
                  <td><strong>{order.id}</strong></td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td>${order.amount.toFixed(2)}</td>
                  <td>{order.date}</td>
                  <td><Status status={order.status} /></td>
                  <td>
                    <select
                      className="status-select"
                      value={order.status}
                      onChange={e => onUpdate(order.id, e.target.value)}
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Completed</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-row">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </section>
  );
}

/* Analytics */

function Analytics({ users, orders }) {
  const completed = orders.filter(o => o.status === "Completed");
  const revenue = completed.reduce((sum, o) => sum + o.amount, 0);
  const pending = orders.filter(o => o.status === "Pending").length;
  const cancelled = orders.filter(o => o.status === "Cancelled").length;

  const metrics = [
    ["Completed Orders", completed.length],
    ["Pending Orders", pending],
    ["Cancelled Orders", cancelled],
    ["Registered Users", users.length]
  ];

  const max = Math.max(...orders.map(o => o.amount), 1);

  return (
    <section className="page">

      <div className="welcome-row">
        <div>
          <h1>Analytics & Reports</h1>
          <p>Analyze your business performance.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">$</div>
          <div className="stat-info">
            <p>Completed Revenue</p>
            <h2>${revenue.toFixed(2)}</h2>
          </div>
        </div>

        {metrics.map(([label, value]) => (
          <div className="stat-card" key={label}>
            <div className="stat-icon blue">▥</div>
            <div className="stat-info">
              <p>{label}</p>
              <h2>{value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="panel analytics-panel">
        <h3>Order Value Comparison</h3>
        <p>Comparison of individual order amounts.</p>

        <div className="bar-chart">
          {orders.map(order => (
            <div className="bar-item" key={order.id}>
              <strong>${order.amount.toFixed(0)}</strong>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ height: `${order.amount / max * 100}%` }}
                />
              </div>
              <small>{order.id.slice(-4)}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>Order Performance</h3>

        {["Completed", "Pending", "Processing", "Cancelled"].map(status => {
          const count = orders.filter(o => o.status === status).length;
          const percentage = orders.length
            ? Math.round(count / orders.length * 100)
            : 0;

          return (
            <div className="performance-row" key={status}>
              <div>
                <strong>{status}</strong>
                <span>{count} orders ({percentage}%)</span>
              </div>
              <div className="performance-track">
                <div
                  className={`performance-fill ${status.toLowerCase()}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}

/* Activity */

function Activity({ activities }) {
  return (
    <section className="page">

      <div className="welcome-row">
        <div>
          <h1>Activity Logs</h1>
          <p>Track recent actions across the dashboard.</p>
        </div>
      </div>

      <div className="panel activity-page">
        {activities.map(item => (
          <div className="activity-item" key={item.id}>
            <div className={`activity-dot ${item.type}`} />
            <div>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
              <small>{item.time}</small>
            </div>
          </div>
        ))}

        {activities.length === 0 && <p>No activities recorded.</p>}
      </div>

    </section>
  );
}

/* Settings */

function Settings({ settings, setSettings, notify }) {
  const update = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section className="page">

      <div className="welcome-row">
        <div>
          <h1>Settings</h1>
          <p>Configure your administration dashboard.</p>
        </div>
      </div>

      <div className="panel settings-panel">
        <h3>General Settings</h3>

        <label>Dashboard Name</label>
        <input
          value={settings.storeName}
          onChange={e => update("storeName", e.target.value)}
        />

        <label>Administrator Email</label>
        <input
          type="email"
          value={settings.email}
          onChange={e => update("email", e.target.value)}
        />

        <div className="setting-toggle">
          <div>
            <strong>Email Notifications</strong>
            <p>Receive notifications about new orders and users.</p>
          </div>

          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={e => update("notifications", e.target.checked)}
          />
        </div>

        <div className="setting-toggle">
          <div>
            <strong>Dark Mode</strong>
            <p>Enable the dark dashboard appearance.</p>
          </div>

          <input
            type="checkbox"
            checked={settings.darkMode}
            onChange={e => update("darkMode", e.target.checked)}
          />
        </div>

        <button
          className="primary-btn"
          onClick={() => notify("Settings saved successfully!")}
        >
          Save Settings
        </button>
      </div>

    </section>
  );
}

export default App;