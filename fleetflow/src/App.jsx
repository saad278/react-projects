
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Truck, Users, Map, Wrench, Fuel,
  Bell, Search, Plus, Menu, X, MoreHorizontal,
  Gauge, CircleCheck, AlertTriangle, Clock, Pencil,
  Trash2, MapPin, CalendarDays, Activity, Settings,
  ChevronDown, ArrowUpRight, LogOut
} from "lucide-react";
import "./App.css";

const initialVehicles = [
  { id: 1, name: "Toyota Hilux", plate: "DAM-1024", type: "Pickup", year: 2023, mileage: 24500, status: "Available", driver: "Ahmad Hassan" },
  { id: 2, name: "Mercedes Sprinter", plate: "DAM-2048", type: "Van", year: 2022, mileage: 41200, status: "On Trip", driver: "Omar Khaled" },
  { id: 3, name: "Volvo FH", plate: "DAM-3096", type: "Truck", year: 2021, mileage: 87500, status: "Maintenance", driver: "Unassigned" },
  { id: 4, name: "Hyundai H100", plate: "DAM-4052", type: "Van", year: 2024, mileage: 12800, status: "Available", driver: "Mohammad Ali" },
  { id: 5, name: "Ford Ranger", plate: "DAM-5018", type: "Pickup", year: 2023, mileage: 33200, status: "On Trip", driver: "Khaled Nasser" },
  { id: 6, name: "Isuzu NPR", plate: "DAM-6081", type: "Truck", year: 2020, mileage: 96500, status: "Available", driver: "Unassigned" }
];

const initialDrivers = [
  { id: 1, name: "Ahmad Hassan", license: "DL-1024", phone: "+963 944 123 456", experience: 6, status: "Available" },
  { id: 2, name: "Omar Khaled", license: "DL-2048", phone: "+963 933 456 789", experience: 8, status: "On Trip" },
  { id: 3, name: "Mohammad Ali", license: "DL-3096", phone: "+963 988 111 222", experience: 4, status: "Available" },
  { id: 4, name: "Khaled Nasser", license: "DL-4052", phone: "+963 944 555 666", experience: 5, status: "On Trip" }
];

const initialTrips = [
  { id: 1, destination: "Damascus → Aleppo", driver: "Omar Khaled", vehicle: "Mercedes Sprinter", date: "2026-12-13", distance: 350, status: "In Progress" },
  { id: 2, destination: "Damascus → Homs", driver: "Ahmad Hassan", vehicle: "Toyota Hilux", date: "2026-12-13", distance: 160, status: "Completed" },
  { id: 3, destination: "Damascus → Latakia", driver: "Khaled Nasser", vehicle: "Ford Ranger", date: "2026-12-14", distance: 350, status: "Scheduled" }
];

const initialMaintenance = [
  { id: 1, vehicle: "Volvo FH", service: "Engine inspection", date: "2026-12-15", cost: 450, status: "Pending" },
  { id: 2, vehicle: "Toyota Hilux", service: "Oil change", date: "2026-12-20", cost: 80, status: "Scheduled" },
  { id: 3, vehicle: "Isuzu NPR", service: "Brake inspection", date: "2026-12-10", cost: 120, status: "Completed" }
];

const initialFuel = [
  { id: 1, vehicle: "Toyota Hilux", liters: 55, cost: 45, date: "2026-12-12" },
  { id: 2, vehicle: "Mercedes Sprinter", liters: 80, cost: 68, date: "2026-12-11" },
  { id: 3, vehicle: "Ford Ranger", liters: 60, cost: 50, date: "2026-12-10" }
];

const initialData = {
  vehicles: initialVehicles,
  drivers: initialDrivers,
  trips: initialTrips,
  maintenance: initialMaintenance,
  fuel: initialFuel
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "vehicles", label: "Vehicles", icon: Truck },
  { id: "drivers", label: "Drivers", icon: Users },
  { id: "trips", label: "Trips", icon: Map },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
  { id: "fuel", label: "Fuel Management", icon: Fuel }
];

const titles = {
  dashboard: "Dashboard",
  vehicles: "Vehicle Management",
  drivers: "Driver Management",
  trips: "Trip Management",
  maintenance: "Maintenance",
  fuel: "Fuel Management"
};

const fields = {
  vehicles: [
    ["name", "Vehicle name", "text"],
    ["plate", "License plate", "text"],
    ["type", "Vehicle type", "select", ["Truck", "Van", "Pickup", "Car"]],
    ["year", "Manufacturing year", "number"],
    ["mileage", "Mileage (km)", "number"],
    ["driver", "Assigned driver", "text"],
    ["status", "Status", "select", ["Available", "On Trip", "Maintenance"]]
  ],
  drivers: [
    ["name", "Full name", "text"],
    ["license", "License number", "text"],
    ["phone", "Phone number", "text"],
    ["experience", "Experience (years)", "number"],
    ["status", "Status", "select", ["Available", "On Trip", "Unavailable"]]
  ],
  trips: [
    ["destination", "Route / Destination", "text"],
    ["driver", "Driver", "text"],
    ["vehicle", "Vehicle", "text"],
    ["date", "Trip date", "date"],
    ["distance", "Distance (km)", "number"],
    ["status", "Status", "select", ["Scheduled", "In Progress", "Completed", "Cancelled"]]
  ],
  maintenance: [
    ["vehicle", "Vehicle", "text"],
    ["service", "Service description", "text"],
    ["date", "Service date", "date"],
    ["cost", "Cost ($)", "number"],
    ["status", "Status", "select", ["Pending", "Scheduled", "Completed"]]
  ],
  fuel: [
    ["vehicle", "Vehicle", "text"],
    ["liters", "Fuel quantity (liters)", "number"],
    ["cost", "Total cost ($)", "number"],
    ["date", "Transaction date", "date"]
  ]
};

const emptyForm = (section) =>
  Object.fromEntries((fields[section] || []).map(([key]) => [key, ""]));

function useFleetData() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("fleetflow-data");
      return saved ? { ...initialData, ...JSON.parse(saved) } : initialData;
    } catch {
      return initialData;
    }
  });

  useEffect(() => {
    localStorage.setItem("fleetflow-data", JSON.stringify(data));
  }, [data]);

  const saveRecord = (section, record) => {
    setData(prev => {
      const exists = prev[section].some(item => item.id === record.id);
      return {
        ...prev,
        [section]: exists
          ? prev[section].map(item => item.id === record.id ? record : item)
          : [...prev[section], { ...record, id: Date.now() }]
      };
    });
  };

  const deleteRecord = (section, id) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  return { data, saveRecord, deleteRecord };
}

function StatusBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`status-badge ${className}`}>{status}</span>;
}

function StatCard({ label, value, note, icon: Icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${color}`}><Icon size={19} /></div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function Modal({ title, section, record, onClose, onSave }) {
  const [form, setForm] = useState(() => ({
    ...emptyForm(section),
    ...(record || {})
  }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        ["year", "mileage", "experience", "distance", "cost", "liters"].includes(key)
          ? Number(value)
          : value
      ])
    );
    onSave({ ...cleaned, id: record?.id });
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <h2>{title}</h2>
            <p>Enter the information below.</p>
          </div>
          <button className="icon-button" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields[section].map(([key, label, type, options]) => (
              <label className="form-field" key={key}>
                <span>{label}</span>
                {type === "select" ? (
                  <select
                    value={form[key] ?? ""}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    required
                  >
                    <option value="">Select {label.toLowerCase()}</option>
                    {options.map(option => <option key={option}>{option}</option>)}
                  </select>
                ) : (
                  <input
                    type={type}
                    min={type === "number" ? "0" : undefined}
                    value={form[key] ?? ""}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    required
                  />
                )}
              </label>
            ))}
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-light" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Dashboard({ data, onNavigate }) {
  const { vehicles, drivers, trips, maintenance, fuel } = data;

  const activeVehicles = vehicles.filter(v => v.status === "On Trip").length;
  const availableVehicles = vehicles.filter(v => v.status === "Available").length;
  const maintenanceCount = vehicles.filter(v => v.status === "Maintenance").length;
  const fuelTotal = fuel.reduce((sum, item) => sum + Number(item.cost || 0), 0);
  const tripCount = trips.filter(t => t.status === "In Progress").length;

  const chartData = [
    { label: "Mon", value: 65 },
    { label: "Tue", value: 82 },
    { label: "Wed", value: 54 },
    { label: "Thu", value: 92 },
    { label: "Fri", value: 72 },
    { label: "Sat", value: 45 },
    { label: "Sun", value: 68 }
  ];

  return (
    <>
      <div className="welcome-row">
        <div>
          <h2>Welcome back!</h2>
          <p>Here's what's happening with your fleet today.</p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate("trips")}>
          <Plus size={17} /> Manage trips
        </button>
      </div>

      <div className="stats-grid">
        <StatCard label="Total Vehicles" value={vehicles.length} note="Registered fleet vehicles" icon={Truck} color="blue" />
        <StatCard label="Active Vehicles" value={activeVehicles} note="Currently on trips" icon={Activity} color="purple" />
        <StatCard label="Available Vehicles" value={availableVehicles} note="Ready for assignment" icon={CircleCheck} color="green" />
        <StatCard label="Maintenance Alerts" value={maintenanceCount} note="Vehicles requiring service" icon={AlertTriangle} color="orange" />
      </div>

      <div className="dashboard-grid">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Fleet Activity</h3>
              <p>Illustrative weekly vehicle utilization</p>
            </div>
            <span className="period-label">This week <ChevronDown size={14} /></span>
          </div>
          <div className="chart">
            <div className="chart-y">
              <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
            </div>
            <div className="chart-bars">
              {chartData.map(day => (
                <div className="chart-column" key={day.label}>
                  <div className="bar-track">
                    <div className="bar" style={{ height: `${day.value}%` }} />
                  </div>
                  <span>{day.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div><h3>Fleet Overview</h3><p>Vehicle status distribution</p></div>
          </div>
          <div className="overview-number">
            <strong>{vehicles.length}</strong><span>Total vehicles</span>
          </div>
          <div className="progress-list">
            {[
              ["Available", availableVehicles, "green"],
              ["On Trip", activeVehicles, "blue"],
              ["Maintenance", maintenanceCount, "orange"]
            ].map(([label, count, color]) => (
              <div className="progress-item" key={label}>
                <div className="progress-label"><span>{label}</span><b>{count}</b></div>
                <div className="progress-track">
                  <div className={`progress-fill ${color}`} style={{ width: `${vehicles.length ? count / vehicles.length * 100 : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-grid lower-grid">
        <div className="panel">
          <div className="panel-heading">
            <div><h3>Recent Trips</h3><p>Latest fleet movements</p></div>
            <button className="text-button" onClick={() => onNavigate("trips")}>View all <ArrowUpRight size={15} /></button>
          </div>
          <div className="simple-list">
            {trips.slice(0, 4).map(trip => (
              <div className="list-row" key={trip.id}>
                <div className="list-icon blue"><MapPin size={17} /></div>
                <div className="list-content">
                  <strong>{trip.destination}</strong>
                  <span>{trip.driver} · {trip.date}</span>
                </div>
                <StatusBadge status={trip.status} />
              </div>
            ))}
            {trips.length === 0 && <p className="empty-state">No trips recorded yet.</p>}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div><h3>Maintenance Schedule</h3><p>Upcoming vehicle services</p></div>
            <button className="text-button" onClick={() => onNavigate("maintenance")}>View all <ArrowUpRight size={15} /></button>
          </div>
          <div className="simple-list">
            {maintenance.filter(m => m.status !== "Completed").slice(0, 4).map(item => (
              <div className="list-row" key={item.id}>
                <div className="list-icon orange"><Wrench size={17} /></div>
                <div className="list-content">
                  <strong>{item.vehicle}</strong>
                  <span>{item.service} · {item.date}</span>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
            {maintenance.filter(m => m.status !== "Completed").length === 0 && (
              <p className="empty-state">No pending maintenance.</p>
            )}
          </div>
        </div>
      </div>

      <div className="stats-grid bottom-stats">
        <StatCard label="Total Drivers" value={drivers.length} note="Registered drivers" icon={Users} color="purple" />
        <StatCard label="Active Trips" value={tripCount} note="Currently in progress" icon={Map} color="blue" />
        <StatCard label="Fuel Expenses" value={`$${fuelTotal.toLocaleString()}`} note="Recorded transactions" icon={Fuel} color="orange" />
        <StatCard label="Service Records" value={maintenance.length} note="Maintenance entries" icon={Wrench} color="green" />
      </div>
    </>
  );
}

function DataTable({ section, data, search, onEdit, onDelete, onStatusChange }) {
  const columns = {
    vehicles: [
      ["name", "Vehicle"], ["plate", "License plate"], ["type", "Type"],
      ["year", "Year"], ["mileage", "Mileage"], ["driver", "Driver"], ["status", "Status"]
    ],
    drivers: [
      ["name", "Driver"], ["license", "License"], ["phone", "Phone"],
      ["experience", "Experience"], ["status", "Status"]
    ],
    trips: [
      ["destination", "Route"], ["driver", "Driver"], ["vehicle", "Vehicle"],
      ["date", "Date"], ["distance", "Distance"], ["status", "Status"]
    ],
    maintenance: [
      ["vehicle", "Vehicle"], ["service", "Service"], ["date", "Date"],
      ["cost", "Cost"], ["status", "Status"]
    ],
    fuel: [
      ["vehicle", "Vehicle"], ["liters", "Quantity"], ["cost", "Cost"],
      ["date", "Date"]
    ]
  };

  const filtered = data.filter(item =>
    Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns[section].map(([key, label]) => <th key={key}>{label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(item => (
            <tr key={item.id}>
              {columns[section].map(([key]) => (
                <td key={key}>
                  {key === "status" ? <StatusBadge status={item[key]} /> :
                   key === "mileage" || key === "distance" ? `${Number(item[key]).toLocaleString()} km` :
                   key === "cost" ? `$${Number(item[key]).toLocaleString()}` :
                   key === "liters" ? `${item[key]} L` :
                   key === "experience" ? `${item[key]} years` :
                   item[key]}
                </td>
              ))}
              <td>
                <div className="action-buttons">
                  {section !== "fuel" && (
                    <button title="Edit" className="action-btn" onClick={() => onEdit(item)}>
                      <Pencil size={15} />
                    </button>
                  )}
                  {section === "maintenance" && item.status !== "Completed" && (
                    <button title="Mark completed" className="action-btn complete-btn" onClick={() => onStatusChange(item)}>
                      <CircleCheck size={15} />
                    </button>
                  )}
                  <button title="Delete" className="action-btn delete-btn" onClick={() => onDelete(item.id)}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty-state table-empty">No records found.</div>}
    </div>
  );
}

export default function App() {
  const { data, saveRecord, deleteRecord } = useFleetData();
  const [active, setActive] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sectionData = data[active] || [];

  const openAdd = () => setModal({ section: active, record: null });
  const openEdit = (record) => setModal({ section: active, record });

  const handleSave = (record) => {
    saveRecord(modal.section, record);
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      deleteRecord(active, id);
    }
  };

  const handleMaintenanceComplete = (record) => {
    saveRecord("maintenance", { ...record, status: "Completed" });
  };

  const addLabels = {
    vehicles: "Add Vehicle",
    drivers: "Add Driver",
    trips: "Create Trip",
    maintenance: "Add Service",
    fuel: "Add Fuel Record"
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Truck size={22} /></div>
          <span>Fleet<span>Flow</span></span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X /></button>
        </div>

        <div className="workspace">
          <span className="workspace-avatar">FF</span>
          <div><strong>Fleet Operations</strong><small>Management workspace</small></div>
          <ChevronDown size={15} />
        </div>

        <span className="nav-caption">MAIN MENU</span>
        <nav className="nav-menu">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-link ${active === item.id ? "active" : ""}`}
                onClick={() => { setActive(item.id); setSearch(""); setSidebarOpen(false); }}
              >
                <Icon size={19} /><span>{item.label}</span>
                {item.id === "maintenance" && data.vehicles.some(v => v.status === "Maintenance") && (
                  <span className="nav-count">{data.vehicles.filter(v => v.status === "Maintenance").length}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-link"><Settings size={19} /><span>Settings</span></button>
          <div className="profile">
            <div className="profile-avatar">AD</div>
            <div><strong>Admin User</strong><small>Fleet Administrator</small></div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu /></button>
            <div className="breadcrumb">Pages <span>/</span> <strong>{titles[active]}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="header-date"><CalendarDays size={16} /> {new Date().toLocaleDateString()}</div>
            <button className="notification-btn" title="Notifications"><Bell size={19} /><i /></button>
            <div className="header-user"><span>AD</span><ChevronDown size={15} /></div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-title-row">
            <div>
              <h1>{titles[active]}</h1>
              <p>Monitor and manage your fleet operations.</p>
            </div>
            {active !== "dashboard" && (
              <button className="btn btn-primary" onClick={openAdd}>
                <Plus size={17} /> {addLabels[active]}
              </button>
            )}
          </div>

          {active === "dashboard" ? (
            <Dashboard data={data} onNavigate={setActive} />
          ) : (
            <>
              <div className="table-toolbar">
                <div className="search-box">
                  <Search size={17} />
                  <input
                    placeholder={`Search ${active}...`}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  {search && <button onClick={() => setSearch("")}><X size={15} /></button>}
                </div>
                <span className="record-count">{sectionData.length} total records</span>
              </div>

              <div className="panel data-panel">
                <DataTable
                  section={active}
                  data={sectionData}
                  search={search}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                  onStatusChange={handleMaintenanceComplete}
                />
              </div>
            </>
          )}

          <footer className="footer">
            <span>© 2026 FleetFlow. Fleet management made simple.</span>
            <span>Version 1.0.0</span>
          </footer>
        </div>
      </main>

      {modal && (
        <Modal
          title={modal.record ? `Edit ${active.slice(0, -1)}` : addLabels[modal.section]}
          section={modal.section}
          record={modal.record}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
