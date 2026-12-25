
import React, { useEffect, useMemo, useState } from "react";

const STATUSES = ["Applied", "Interview", "Assessment", "Offer", "Rejected"];

const initialApplications = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    location: "Remote",
    salary: "$80,000 - $100,000",
    type: "Full-time",
    status: "Interview",
    date: "2026-12-02",
    interviewDate: "2026-12-15",
    contact: "recruiting@google.com",
    notes: "Technical interview scheduled. Review React and JavaScript."
  },
  {
    id: 2,
    company: "Microsoft",
    role: "React Developer",
    location: "New York",
    salary: "$90,000 - $120,000",
    type: "Full-time",
    status: "Applied",
    date: "2026-12-05",
    interviewDate: "",
    contact: "careers@microsoft.com",
    notes: "Applied through the company website."
  },
  {
    id: 3,
    company: "Netflix",
    role: "UI Developer",
    location: "Remote",
    salary: "$75,000 - $95,000",
    type: "Contract",
    status: "Assessment",
    date: "2026-12-01",
    interviewDate: "",
    contact: "",
    notes: "Complete the coding assessment."
  },
  {
    id: 4,
    company: "Adobe",
    role: "Web Designer",
    location: "London",
    salary: "$65,000 - $85,000",
    type: "Full-time",
    status: "Offer",
    date: "2026-11-20",
    interviewDate: "",
    contact: "hr@adobe.com",
    notes: "Review the offer details."
  },
  {
    id: 5,
    company: "Spotify",
    role: "Junior Developer",
    location: "Remote",
    salary: "$55,000 - $70,000",
    type: "Internship",
    status: "Rejected",
    date: "2026-11-18",
    interviewDate: "",
    contact: "",
    notes: "Keep looking for similar opportunities."
  }
];

const emptyForm = {
  company: "",
  role: "",
  location: "",
  salary: "",
  type: "Full-time",
  status: "Applied",
  date: new Date().toISOString().slice(0, 10),
  interviewDate: "",
  contact: "",
  notes: ""
};

const readApplications = () => {
  try {
    const saved = localStorage.getItem("job-tracker-applications");
    return saved ? JSON.parse(saved) : initialApplications;
  } catch {
    return initialApplications;
  }
};

function App() {
  const [applications, setApplications] = useState(readApplications);
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "job-tracker-applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === "Applied").length,
    interviews: applications.filter(a => a.status === "Interview").length,
    offers: applications.filter(a => a.status === "Offer").length,
    rejected: applications.filter(a => a.status === "Rejected").length
  }), [applications]);

  const filtered = useMemo(() => {
    return applications.filter(app => {
      const term = search.toLowerCase();
      const matchesSearch =
        app.company.toLowerCase().includes(term) ||
        app.role.toLowerCase().includes(term) ||
        app.location.toLowerCase().includes(term);

      const matchesStatus =
        filterStatus === "All" || app.status === filterStatus;

      const matchesType =
        filterType === "All" || app.type === filterType;

      return matchesSearch && matchesStatus && matchesType;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [applications, search, filterStatus, filterType]);

  const openNewForm = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      date: new Date().toISOString().slice(0, 10)
    });
    setModalOpen(true);
  };

  const openEditForm = (app) => {
    setEditingId(app.id);
    setForm({ ...app });
    setModalOpen(true);
    setSelected(null);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      setToast("Company and job title are required.");
      return;
    }

    if (editingId !== null) {
      setApplications(prev =>
        prev.map(app =>
          app.id === editingId ? { ...form, id: editingId } : app
        )
      );
      setToast("Application updated successfully!");
    } else {
      setApplications(prev => [
        { ...form, id: Date.now() },
        ...prev
      ]);
      setToast("Application added successfully!");
    }

    closeModal();
  };

  const deleteApplication = (id) => {
    if (!window.confirm("Delete this job application?")) return;
    setApplications(prev => prev.filter(app => app.id !== id));
    setSelected(null);
    setToast("Application deleted.");
  };

  const updateStatus = (id, status) => {
    setApplications(prev =>
      prev.map(app => app.id === id ? { ...app, status } : app)
    );
    setSelected(prev => prev?.id === id ? { ...prev, status } : prev);
    setToast("Application status updated.");
  };

  const upcomingInterviews = applications
    .filter(a => a.interviewDate && a.interviewDate >= new Date().toISOString().slice(0, 10))
    .sort((a, b) => a.interviewDate.localeCompare(b.interviewDate))
    .slice(0, 4);

  const navItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Applications", icon: "▤" },
    { name: "Pipeline", icon: "▥" }
  ];

  const statusClass = status => status.toLowerCase();

  const initials = name =>
    name.split(" ").map(word => word[0]).join("").slice(0, 2).toUpperCase();

  const formatDate = date => {
    if (!date) return "Not scheduled";
    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  const ApplicationCard = ({ app }) => (
    <article className="application-card">
      <div className="app-card-top">
        <div className="company-avatar">{initials(app.company)}</div>
        <button className="icon-button" onClick={() => setSelected(app)} title="View details">•••</button>
      </div>
      <h3>{app.role}</h3>
      <p className="company-name">{app.company}</p>
      <div className="app-meta">
        <span>⌖ {app.location || "Not specified"}</span>
        <span>◷ {app.type}</span>
      </div>
      <div className="app-card-bottom">
        <span className={`status-badge ${statusClass(app.status)}`}>
          {app.status}
        </span>
        <span className="date-text">{formatDate(app.date)}</span>
      </div>
    </article>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>
          <span>JobTrack<span className="brand-dot">.</span></span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button
              key={item.name}
              className={`nav-link ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
              {item.name === "Applications" && (
                <span className="nav-count">{applications.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-tip">
          <div className="tip-icon">✦</div>
          <h4>Stay organized!</h4>
          <p>Small steps every day bring you closer to your next opportunity.</p>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">JD</div>
          <div>
            <strong>Job Seeker</strong>
            <small>Personal workspace</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / {activePage}</div>
            <h1>{activePage === "Dashboard" ? "Dashboard" : activePage}</h1>
          </div>
          <div className="topbar-actions">
            <span className="today-label">
              {new Date().toLocaleDateString("en-US", {
                weekday: "short", month: "short", day: "numeric"
              })}
            </span>
            <button className="primary-button" onClick={openNewForm}>
              <span>＋</span> Add application
            </button>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="eyebrow">YOUR CAREER JOURNEY</span>
                <h2>Keep moving forward. <span>You've got this!</span></h2>
                <p>Stay on top of your job search and turn opportunities into offers.</p>
              </div>
              <div className="banner-decoration">✦</div>
            </section>

            <section className="stats-grid">
              <StatCard label="Total applications" value={stats.total} icon="▤" color="purple" detail="All tracked opportunities" />
              <StatCard label="Applied" value={stats.applied} icon="↗" color="blue" detail="Waiting for a response" />
              <StatCard label="Interviews" value={stats.interviews} icon="◷" color="orange" detail="Interview stage" />
              <StatCard label="Offers received" value={stats.offers} icon="★" color="green" detail="Great progress!" />
            </section>

            <section className="dashboard-grid">
              <div className="panel">
                <div className="panel-header">
                  <div>
                    <h2>Recent applications</h2>
                    <p>Your latest job applications</p>
                  </div>
                  <button className="text-button" onClick={() => setActivePage("Applications")}>
                    View all →
                  </button>
                </div>
                <ApplicationTable
                  applications={applications.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)}
                  onSelect={setSelected}
                  formatDate={formatDate}
                  statusClass={statusClass}
                />
              </div>

              <div className="panel interview-panel">
                <div className="panel-header">
                  <div>
                    <h2>Upcoming interviews</h2>
                    <p>Don't miss an opportunity</p>
                  </div>
                  <span className="calendar-icon">▦</span>
                </div>
                {upcomingInterviews.length ? (
                  <div className="interview-list">
                    {upcomingInterviews.map(app => (
                      <div className="interview-item" key={app.id}>
                        <div className="interview-date">
                          <strong>{new Date(app.interviewDate + "T00:00:00").getDate()}</strong>
                          <small>{new Date(app.interviewDate + "T00:00:00").toLocaleDateString("en-US", { month: "short" })}</small>
                        </div>
                        <div className="interview-info">
                          <strong>{app.role}</strong>
                          <span>{app.company}</span>
                        </div>
                        <button className="icon-button" onClick={() => setSelected(app)}>→</button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-small">
                    <span>◷</span>
                    <p>No upcoming interviews yet.</p>
                  </div>
                )}
              </div>
            </section>

            <section className="panel pipeline-summary">
              <div className="panel-header">
                <div>
                  <h2>Application overview</h2>
                  <p>See where your applications stand</p>
                </div>
                <button className="text-button" onClick={() => setActivePage("Pipeline")}>
                  Open pipeline →
                </button>
              </div>
              <div className="overview-bars">
                {STATUSES.map((status, index) => {
                  const count = applications.filter(a => a.status === status).length;
                  const percent = applications.length ? count / applications.length * 100 : 0;
                  return (
                    <div className="overview-row" key={status}>
                      <div className="overview-label">
                        <span className={`legend-dot ${statusClass(status)}`}></span>
                        <span>{status}</span>
                        <strong>{count}</strong>
                      </div>
                      <div className="progress-track">
                        <div className={`progress-fill fill-${index}`} style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activePage === "Applications" && (
          <section className="panel applications-panel">
            <div className="panel-header">
              <div>
                <h2>All applications</h2>
                <p>Manage and track all your job opportunities.</p>
              </div>
              <span className="total-label">{filtered.length} results</span>
            </div>
            <div className="filters">
              <div className="search-box">
                <span>⌕</span>
                <input
                  placeholder="Search company, role, location..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                <option value="All">All statuses</option>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
              <select value={filterType} onChange={e => setFilterType(e.target.value)}>
                <option value="All">All job types</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
                <option>Freelance</option>
              </select>
              <button className="secondary-button" onClick={() => {
                setSearch("");
                setFilterStatus("All");
                setFilterType("All");
              }}>Reset</button>
            </div>
            <ApplicationTable
              applications={filtered}
              onSelect={setSelected}
              formatDate={formatDate}
              statusClass={statusClass}
              showSalary
            />
            {!filtered.length && <EmptyState text="No applications found. Try changing your filters or add a new application." />}
          </section>
        )}

        {activePage === "Pipeline" && (
          <section className="pipeline-board">
            <div className="pipeline-intro">
              <div>
                <h2>Your application pipeline</h2>
                <p>Track every opportunity from application to offer.</p>
              </div>
              <span className="total-label">{applications.length} applications</span>
            </div>
            <div className="kanban-grid">
              {STATUSES.map(status => {
                const items = applications.filter(a => a.status === status);
                return (
                  <div className="kanban-column" key={status}>
                    <div className="kanban-heading">
                      <div>
                        <span className={`legend-dot ${statusClass(status)}`}></span>
                        <strong>{status}</strong>
                      </div>
                      <span className="kanban-count">{items.length}</span>
                    </div>
                    <div className="kanban-cards">
                      {items.map(app => (
                        <div key={app.id} onClick={() => setSelected(app)}>
                          <ApplicationCard app={app} />
                        </div>
                      ))}
                      {!items.length && <div className="kanban-empty">No applications</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={e => {
          if (e.target === e.currentTarget) closeModal();
        }}>
          <div className="modal">
            <div className="modal-header">
              <div>
                <span className="eyebrow">JOB TRACKER</span>
                <h2>{editingId !== null ? "Edit application" : "Add new application"}</h2>
              </div>
              <button className="close-button" onClick={closeModal}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <FormField label="Company name *">
                  <input required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="e.g. Google" />
                </FormField>
                <FormField label="Job title *">
                  <input required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. Frontend Developer" />
                </FormField>
                <FormField label="Location">
                  <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Remote, London" />
                </FormField>
                <FormField label="Salary">
                  <input value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} placeholder="e.g. $60,000 - $80,000" />
                </FormField>
                <FormField label="Job type">
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                    <option>Freelance</option>
                  </select>
                </FormField>
                <FormField label="Application status">
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </FormField>
                <FormField label="Application date">
                  <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                </FormField>
                <FormField label="Interview date">
                  <input type="date" value={form.interviewDate} onChange={e => setForm({ ...form, interviewDate: e.target.value })} />
                </FormField>
                <FormField label="Contact email">
                  <input type="email" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="recruiter@example.com" />
                </FormField>
              </div>
              <FormField label="Notes">
                <textarea rows="4" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Add interview notes, follow-up reminders, or other details..." />
              </FormField>
              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={closeModal}>Cancel</button>
                <button type="submit" className="primary-button">
                  {editingId !== null ? "Save changes" : "Add application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onMouseDown={e => {
          if (e.target === e.currentTarget) setSelected(null);
        }}>
          <div className="modal detail-modal">
            <div className="modal-header">
              <div className="detail-company">
                <div className="company-avatar large">{initials(selected.company)}</div>
                <div>
                  <span className="eyebrow">APPLICATION DETAILS</span>
                  <h2>{selected.role}</h2>
                  <p>{selected.company}</p>
                </div>
              </div>
              <button className="close-button" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="detail-status-row">
              <span className={`status-badge ${statusClass(selected.status)}`}>{selected.status}</span>
              <span className="date-text">Applied {formatDate(selected.date)}</span>
            </div>
            <div className="detail-grid">
              <Detail label="Location" value={selected.location} />
              <Detail label="Salary" value={selected.salary} />
              <Detail label="Job type" value={selected.type} />
              <Detail label="Interview date" value={formatDate(selected.interviewDate)} />
              <Detail label="Contact" value={selected.contact} />
            </div>
            <div className="notes-box">
              <strong>Notes</strong>
              <p>{selected.notes || "No notes added yet."}</p>
            </div>
            <FormField label="Update application status">
              <select value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </FormField>
            <div className="modal-actions detail-actions">
              <button className="danger-button" onClick={() => deleteApplication(selected.id)}>Delete</button>
              <div>
                <button className="secondary-button" onClick={() => setSelected(null)}>Close</button>
                <button className="primary-button" onClick={() => openEditForm(selected)}>Edit application</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast-message">✓ {toast}</div>}
    </div>
  );
}

function StatCard({ label, value, icon, color, detail }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-content">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function ApplicationTable({ applications, onSelect, formatDate, statusClass, showSalary }) {
  if (!applications.length) {
    return <EmptyState text="No applications yet. Add your first opportunity to get started." />;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>COMPANY / ROLE</th>
            <th>LOCATION</th>
            {showSalary && <th>SALARY</th>}
            <th>DATE APPLIED</th>
            <th>STATUS</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id}>
              <td>
                <div className="table-company">
                  <div className="company-avatar">
                    {app.company.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <strong>{app.company}</strong>
                    <small>{app.role}</small>
                  </div>
                </div>
              </td>
              <td>{app.location || "—"}</td>
              {showSalary && <td>{app.salary || "—"}</td>}
              <td>{formatDate(app.date)}</td>
              <td><span className={`status-badge ${statusClass(app.status)}`}>{app.status}</span></td>
              <td>
                <button className="row-action" onClick={() => onSelect(app)}>View →</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function Detail({ label, value }) {
  return (
    <div className="detail-item">
      <span>{label}</span>
      <strong>{value || "Not provided"}</strong>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="empty-state">
      <div>▤</div>
      <p>{text}</p>
    </div>
  );
}

export default App;
