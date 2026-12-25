
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard, CalendarDays, Users, Clock,
  Settings, Plus, Search, Bell, Menu, X,
  CheckCircle, XCircle, CalendarCheck,
  TrendingUp, Trash2, Edit, ChevronLeft,
  ChevronRight, Filter, LogOut
} from "lucide-react";
import "./App.css";

const initialAppointments = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@email.com",
    phone: "555-0123",
    service: "General Consultation",
    date: "2026-12-12",
    time: "09:00",
    status: "Confirmed",
    color: "#dbeafe"
  },
  {
    id: 2,
    name: "Michael Brown",
    email: "michael@email.com",
    phone: "555-0145",
    service: "Dental Checkup",
    date: "2026-12-12",
    time: "10:30",
    status: "Pending",
    color: "#fef3c7"
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily@email.com",
    phone: "555-0178",
    service: "Eye Examination",
    date: "2026-12-13",
    time: "11:00",
    status: "Confirmed",
    color: "#fce7f3"
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james@email.com",
    phone: "555-0199",
    service: "General Consultation",
    date: "2026-12-14",
    time: "14:00",
    status: "Cancelled",
    color: "#dcfce7"
  }
];

const services = [
  "General Consultation",
  "Dental Checkup",
  "Eye Examination",
  "Follow-up Consultation",
  "Specialist Consultation"
];

function App() {
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    service: services[0],
    date: "",
    time: "",
    status: "Pending"
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  const today = new Date().toISOString().slice(0, 10);

  const todayAppointments = appointments.filter(
    a => a.date === today && a.status !== "Cancelled"
  );

  const confirmed = appointments.filter(
    a => a.status === "Confirmed"
  ).length;

  const pending = appointments.filter(
    a => a.status === "Pending"
  ).length;

  const filteredAppointments = appointments.filter(a => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.service.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || a.status === statusFilter;

    return matchesSearch && matchesStatus;
  }).sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time)
  );

  const openAddModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEditModal = appointment => {
    setForm({
      name: appointment.name,
      email: appointment.email,
      phone: appointment.phone,
      service: appointment.service,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status
    });
    setEditingId(appointment.id);
    setShowModal(true);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const duplicate = appointments.some(a =>
      a.id !== editingId &&
      a.date === form.date &&
      a.time === form.time &&
      a.status !== "Cancelled"
    );

    if (duplicate) {
      alert("This time slot is already booked!");
      return;
    }

    if (editingId) {
      setAppointments(prev =>
        prev.map(a =>
          a.id === editingId ? { ...a, ...form } : a
        )
      );
    } else {
      setAppointments(prev => [
        ...prev,
        { ...form, id: Date.now() }
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const deleteAppointment = id => {
    if (window.confirm("Delete this appointment?")) {
      setAppointments(prev =>
        prev.filter(a => a.id !== id)
      );
    }
  };

  const changeStatus = (id, status) => {
    setAppointments(prev =>
      prev.map(a =>
        a.id === id ? { ...a, status } : a
      )
    );
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Appointments", icon: CalendarDays },
    { name: "Customers", icon: Users }
  ];

  const formatDate = date =>
    new Date(date + "T00:00:00").toLocaleDateString(
      "en-US",
      { month: "short", day: "numeric", year: "numeric" }
    );

  const renderTable = () => (
    <div className="table-card">
      <div className="table-toolbar">
        <div>
          <h3>Appointment List</h3>
          <p>Manage your scheduled appointments</p>
        </div>

        <div className="table-actions">
          <div className="search-box">
            <Search size={17}/>
            <input
              placeholder="Search appointments..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Service</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredAppointments.map(a => (
              <tr key={a.id}>
                <td>
                  <div className="customer-cell">
                    <div
                      className="avatar"
                      style={{ background: a.color || "#e0e7ff" }}
                    >
                      {a.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{a.name}</strong>
                      <small>{a.email}</small>
                    </div>
                  </div>
                </td>

                <td>{a.service}</td>

                <td>
                  <strong>{formatDate(a.date)}</strong>
                  <small>{a.time}</small>
                </td>

                <td>
                  <span className={`status ${a.status.toLowerCase()}`}>
                    {a.status}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="icon-button"
                      title="Edit"
                      onClick={() => openEditModal(a)}
                    >
                      <Edit size={16}/>
                    </button>

                    {a.status === "Pending" && (
                      <button
                        className="icon-button success"
                        title="Confirm"
                        onClick={() => changeStatus(a.id, "Confirmed")}
                      >
                        <CheckCircle size={16}/>
                      </button>
                    )}

                    {a.status !== "Cancelled" && (
                      <button
                        className="icon-button danger"
                        title="Cancel"
                        onClick={() => changeStatus(a.id, "Cancelled")}
                      >
                        <XCircle size={16}/>
                      </button>
                    )}

                    <button
                      className="icon-button danger"
                      title="Delete"
                      onClick={() => deleteAppointment(a.id)}
                    >
                      <Trash2 size={16}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredAppointments.length === 0 && (
              <tr>
                <td colSpan="5" className="empty">
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <CalendarCheck size={23}/>
          </div>
          <span>Appoint<span className="brand-light">ly</span></span>
          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X/>
          </button>
        </div>

        <p className="nav-label">MENU</p>

        <nav>
          {navItems.map(item => (
            <button
              key={item.name}
              className={activePage === item.name ? "nav-item active" : "nav-item"}
              onClick={() => {
                setActivePage(item.name);
                setMobileMenu(false);
                setSearch("");
                setStatusFilter("All");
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
          <div className="profile">
            <div className="profile-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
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

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileMenu(true)}
          >
            <Menu/>
          </button>

          <div>
            <h2>
              {activePage === "Dashboard"
                ? "Dashboard"
                : activePage}
            </h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="topbar-right">
            <button className="notification">
              <Bell size={20}/>
              <span></span>
            </button>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            <section className="welcome-banner">
              <div>
                <span>YOUR BUSINESS OVERVIEW</span>
                <h1>Manage your appointments easily.</h1>
                <p>Keep track of bookings and stay organized.</p>
                <button
                  className="primary-button"
                  onClick={openAddModal}
                >
                  <Plus size={18}/> New Appointment
                </button>
              </div>
              <CalendarDays className="banner-icon"/>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon purple">
                  <CalendarDays/>
                </div>
                <p>Total Appointments</p>
                <h2>{appointments.length}</h2>
                <small>All recorded bookings</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <CalendarCheck/>
                </div>
                <p>Confirmed</p>
                <h2>{confirmed}</h2>
                <small>Confirmed bookings</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">
                  <Clock/>
                </div>
                <p>Pending</p>
                <h2>{pending}</h2>
                <small>Awaiting confirmation</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue">
                  <Users/>
                </div>
                <p>Customers</p>
                <h2>
                  {new Set(appointments.map(a => a.email)).size}
                </h2>
                <small>Unique customers</small>
              </div>
            </section>

            <section className="content-section">
              <div className="section-heading">
                <div>
                  <h2>Recent Appointments</h2>
                  <p>Review your latest bookings</p>
                </div>
                <button
                  className="outline-button"
                  onClick={() => setActivePage("Appointments")}
                >
                  View All
                </button>
              </div>

              {renderTable()}
            </section>

            <section className="today-section">
              <div className="section-heading">
                <div>
                  <h2>Today's Schedule</h2>
                  <p>Your upcoming appointments for today</p>
                </div>
              </div>

              {todayAppointments.length === 0 ? (
                <div className="table-card empty">
                  No appointments scheduled for today.
                </div>
              ) : (
                <div className="schedule-grid">
                  {todayAppointments.map(a => (
                    <div className="schedule-card" key={a.id}>
                      <div className="schedule-time">{a.time}</div>
                      <div>
                        <strong>{a.name}</strong>
                        <p>{a.service}</p>
                      </div>
                      <span className={`status ${a.status.toLowerCase()}`}>
                        {a.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* Appointments */}
        {activePage === "Appointments" && (
          <section className="content-section page-section">
            <div className="section-heading">
              <div>
                <h2>All Appointments</h2>
                <p>Create and manage all your bookings.</p>
              </div>
              <button className="primary-button" onClick={openAddModal}>
                <Plus size={18}/> Add Appointment
              </button>
            </div>
            {renderTable()}
          </section>
        )}

        {/* Customers */}
        {activePage === "Customers" && (
          <section className="content-section page-section">
            <div className="section-heading">
              <div>
                <h2>Customer Management</h2>
                <p>View your registered customers.</p>
              </div>
            </div>

            <div className="table-card">
              <div className="table-toolbar">
                <h3>Customer Directory</h3>
                <div className="search-box">
                  <Search size={17}/>
                  <input
                    placeholder="Search customers..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>Email</th>
                      <th>Total Bookings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...new Map(
                      appointments.map(a => [a.email, a])
                    ).values()]
                      .filter(a =>
                        a.name.toLowerCase().includes(search.toLowerCase())
                      )
                      .map(a => (
                        <tr key={a.email}>
                          <td><strong>{a.name}</strong></td>
                          <td>{a.phone}</td>
                          <td>{a.email}</td>
                          <td>
                            {appointments.filter(
                              x => x.email === a.email
                            ).length}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <footer>
          © 2026 Appointly. All rights reserved.
        </footer>
      </main>

      {/* Appointment Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Appointment" : "New Appointment"}
                </h2>
                <p>Enter the appointment details below.</p>
              </div>
              <button
                className="icon-button"
                onClick={() => setShowModal(false)}
              >
                <X/>
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Customer Name</label>
                  <input
                    required
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={e => setForm({
                      ...form, name: e.target.value
                    })}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={e => setForm({
                      ...form, email: e.target.value
                    })}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    required
                    placeholder="Phone number"
                    value={form.phone}
                    onChange={e => setForm({
                      ...form, phone: e.target.value
                    })}
                  />
                </div>

                <div className="form-group full">
                  <label>Service</label>
                  <select
                    value={form.service}
                    onChange={e => setForm({
                      ...form, service: e.target.value
                    })}
                  >
                    {services.map(s => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Appointment Date</label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={e => setForm({
                      ...form, date: e.target.value
                    })}
                  />
                </div>

                <div className="form-group">
                  <label>Appointment Time</label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={e => setForm({
                      ...form, time: e.target.value
                    })}
                  />
                </div>

                {editingId && (
                  <div className="form-group full">
                    <label>Booking Status</label>
                    <select
                      value={form.status}
                      onChange={e => setForm({
                        ...form, status: e.target.value
                      })}
                    >
                      <option>Pending</option>
                      <option>Confirmed</option>
                      <option>Cancelled</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  {editingId ? "Save Changes" : "Create Appointment"}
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
