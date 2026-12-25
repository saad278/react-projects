
import React, { useMemo, useState } from "react";
import {
  Shield, LayoutDashboard, Bell, Network, Server,
  AlertTriangle, Activity, Search, Menu, X,
  ChevronDown, ArrowUpRight, ArrowDownRight,
  CheckCircle, Clock, Eye, Filter, Download,
  ShieldAlert, Zap, Globe, Monitor, Database,
  Lock, MoreHorizontal, RefreshCw, Check,
  CircleDot, SearchCheck
} from "lucide-react";

import {
  initialAlerts,
  assets,
  initialIncidents,
  activityLogs,
  trafficData
} from "./data/mockData";

import "./App.css";

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "alerts", label: "Security Alerts", icon: Bell },
  { id: "incidents", label: "Incidents", icon: AlertTriangle },
  { id: "network", label: "Network Monitor", icon: Network },
  { id: "assets", label: "Assets", icon: Server },
  { id: "activity", label: "Activity Logs", icon: Activity }
];

const severityClass = (value) => value.toLowerCase();
const statusClass = (value) => value.toLowerCase().replace(" ", "-");

function Sidebar({ page, setPage, mobileOpen, setMobileOpen, alertCount }) {
  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="logo">
          <div className="logo-icon"><Shield size={23} /></div>
          <div>
            <h2>Sentinel<span>X</span></h2>
            <small>SECURITY CENTER</small>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={19} />
          </button>
        </div>

        <div className="nav-label">MONITORING</div>

        <nav>
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-link ${page === id ? "selected" : ""}`}
              onClick={() => {
                setPage(id);
                setMobileOpen(false);
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
              {id === "alerts" && alertCount > 0 && (
                <span className="nav-count">{alertCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="protection-card">
            <div className="protection-icon"><ShieldCheckIcon /></div>
            <strong>System Protected</strong>
            <p>Demo security environment is active.</p>
            <div className="protection-progress">
              <span />
            </div>
            <small>98.7% Security Score</small>
          </div>

          <div className="sidebar-user">
            <div className="user-avatar">AM</div>
            <div>
              <strong>Alex Morgan</strong>
              <small>Security Analyst</small>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>
    </>
  );
}

function ShieldCheckIcon() {
  return <CheckCircle size={22} />;
}

function Header({ page, setMobileOpen, search, setSearch }) {
  const current = navigation.find(item => item.id === page);

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button" onClick={() => setMobileOpen(true)}>
          <Menu size={21} />
        </button>
        <div>
          <div className="breadcrumb">Security Center / <span>{current.label}</span></div>
          <h1>{current.label}</h1>
        </div>
      </div>

      <div className="header-actions">
        <div className="global-search">
          <Search size={16} />
          <input
            placeholder="Search alerts, assets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <kbd>⌘ K</kbd>
        </div>

        <div className="connection-status">
          <span />
          Monitoring Online
        </div>

        <button className="header-icon" title="Notifications">
          <Bell size={19} />
          <i />
        </button>

        <div className="header-avatar">AM</div>
      </div>
    </header>
  );
}

function StatCard({ title, value, change, icon: Icon, color, trend, note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${color}`}><Icon size={20} /></div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-bottom">
        <span className={trend === "up" ? "trend-up" : "trend-down"}>
          {trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
        <span>{note}</span>
      </div>
    </div>
  );
}

function TrafficChart() {
  const max = 100;
  const chartWidth = 700;
  const chartHeight = 220;

  const getPoints = (key) =>
    trafficData.map((item, index) => {
      const x = (index / (trafficData.length - 1)) * chartWidth;
      const y = chartHeight - (item[key] / max) * chartHeight;
      return `${x},${y}`;
    }).join(" ");

  return (
    <div className="chart-container">
      <div className="chart-legend">
        <span><i className="legend-blue" /> Incoming traffic</span>
        <span><i className="legend-purple" /> Outgoing traffic</span>
      </div>

      <div className="chart-svg-wrap">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`} preserveAspectRatio="none">
          {[0, 25, 50, 75, 100].map(value => {
            const y = chartHeight - (value / max) * chartHeight;
            return (
              <g key={value}>
                <line x1="0" y1={y} x2={chartWidth} y2={y} className="chart-grid" />
                <text x="0" y={y - 5} className="chart-label">{value}</text>
              </g>
            );
          })}

          <polyline
            points={getPoints("incoming")}
            className="chart-line incoming-line"
          />
          <polyline
            points={getPoints("outgoing")}
            className="chart-line outgoing-line"
          />
        </svg>
      </div>

      <div className="chart-times">
        {trafficData.map(item => <span key={item.time}>{item.time}</span>)}
      </div>
      <div className="chart-unit">Traffic volume · Illustrative units</div>
    </div>
  );
}

function DonutChart({ alerts }) {
  const counts = {
    Critical: alerts.filter(a => a.severity === "Critical").length,
    High: alerts.filter(a => a.severity === "High").length,
    Medium: alerts.filter(a => a.severity === "Medium").length,
    Low: alerts.filter(a => a.severity === "Low").length
  };

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="donut-layout">
      <div className="donut">
        <div className="donut-center">
          <strong>{total}</strong>
          <span>Alerts</span>
        </div>
      </div>
      <div className="donut-legend">
        {Object.entries(counts).map(([name, count]) => (
          <div key={name}>
            <span className={`legend-dot ${severityClass(name)}`} />
            <span>{name}</span>
            <strong>{count}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlertsTable({ alerts, onUpdate, compact = false }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>ALERT</th>
            <th>SOURCE IP</th>
            <th>SEVERITY</th>
            <th>TIME</th>
            <th>STATUS</th>
            {!compact && <th>ACTION</th>}
          </tr>
        </thead>
        <tbody>
          {alerts.length === 0 ? (
            <tr>
              <td colSpan={compact ? 5 : 6} className="empty-table">
                No alerts match your search.
              </td>
            </tr>
          ) : alerts.map(alert => (
            <tr key={alert.id}>
              <td>
                <div className="alert-title">
                  <span className={`severity-indicator ${severityClass(alert.severity)}`} />
                  <div>
                    <strong>{alert.title}</strong>
                    <small>{alert.id} · {alert.category}</small>
                  </div>
                </div>
              </td>
              <td className="ip-cell">{alert.source}</td>
              <td><span className={`badge ${severityClass(alert.severity)}`}>{alert.severity}</span></td>
              <td className="time-cell">{alert.time}</td>
              <td><span className={`status-badge ${statusClass(alert.status)}`}>{alert.status}</span></td>
              {!compact && (
                <td>
                  <select
                    className="action-select"
                    value={alert.status}
                    onChange={e => onUpdate(alert.id, e.target.value)}
                    aria-label={`Update ${alert.id} status`}
                  >
                    <option>Open</option>
                    <option>Investigating</option>
                    <option>Resolved</option>
                  </select>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Overview({ alerts, setPage, onUpdate }) {
  const openCount = alerts.filter(a => a.status !== "Resolved").length;

  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Security Overview</h2>
          <p>Monitor your security environment and identify potential threats.</p>
        </div>
        <span className="updated-label"><RefreshCw size={13} /> Demo data</span>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Security Score"
          value="98.7%"
          change="+2.4%"
          trend="up"
          note="vs. previous period"
          icon={ShieldCheckIcon}
          color="green"
        />
        <StatCard
          title="Total Security Events"
          value="1,284"
          change="+12.8%"
          trend="up"
          note="vs. previous period"
          icon={Activity}
          color="blue"
        />
        <StatCard
          title="Open Incidents"
          value={openCount}
          change="Requires attention"
          trend="up"
          note="unresolved alerts"
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Protected Assets"
          value="48"
          change="95.8%"
          trend="up"
          note="protection coverage"
          icon={Server}
          color="purple"
        />
      </div>

      <div className="overview-grid">
        <section className="card traffic-card">
          <div className="card-heading">
            <div>
              <h3>Network Traffic Analysis</h3>
              <p>Illustrative incoming and outgoing traffic</p>
            </div>
            <span className="period-label">24 HOURS <ChevronDown size={13} /></span>
          </div>
          <TrafficChart />
        </section>

        <section className="card severity-card">
          <div className="card-heading">
            <div>
              <h3>Threat Distribution</h3>
              <p>Alerts by severity</p>
            </div>
            <MoreHorizontal size={19} />
          </div>
          <DonutChart alerts={alerts} />
        </section>
      </div>

      <section className="card recent-alerts">
        <div className="card-heading">
          <div>
            <h3>Recent Security Alerts</h3>
            <p>Latest detected security events</p>
          </div>
          <button className="text-button" onClick={() => setPage("alerts")}>
            View all alerts <ArrowUpRight size={15} />
          </button>
        </div>
        <AlertsTable alerts={alerts.slice(0, 5)} onUpdate={onUpdate} compact />
      </section>

      <div className="bottom-grid">
        <section className="card">
          <div className="card-heading">
            <div>
              <h3>Asset Health</h3>
              <p>Infrastructure protection status</p>
            </div>
            <Server size={19} />
          </div>
          {assets.slice(0, 4).map(asset => (
            <div className="asset-health" key={asset.id}>
              <div className="asset-mini-icon"><Monitor size={17} /></div>
              <div className="asset-mini-info">
                <strong>{asset.name}</strong>
                <small>{asset.ip}</small>
              </div>
              <span className={`status-badge ${statusClass(asset.status)}`}>
                {asset.status}
              </span>
            </div>
          ))}
        </section>

        <section className="card">
          <div className="card-heading">
            <div>
              <h3>Security Insights</h3>
              <p>Monitoring summary</p>
            </div>
            <Zap size={19} />
          </div>
          <div className="insight">
            <div className="insight-icon red"><ShieldAlert size={18} /></div>
            <div>
              <strong>Critical alerts detected</strong>
              <p>{alerts.filter(a => a.severity === "Critical" && a.status !== "Resolved").length} unresolved critical alerts require investigation.</p>
            </div>
          </div>
          <div className="insight">
            <div className="insight-icon green"><Lock size={18} /></div>
            <div>
              <strong>Protection active</strong>
              <p>Security monitoring is enabled in this demonstration.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function AlertsPage({ alerts, onUpdate, search }) {
  const [filter, setFilter] = useState("All");

  const filtered = alerts.filter(alert => {
    const matchesFilter = filter === "All" || alert.severity === filter;
    const query = search.toLowerCase();

    const matchesSearch = [
      alert.title, alert.id, alert.source,
      alert.target, alert.category, alert.status
    ].some(value => value.toLowerCase().includes(query));

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Security Alerts</h2>
          <p>Review, investigate and update detected security alerts.</p>
        </div>
        <button className="secondary-button" onClick={() => window.print()}>
          <Download size={15} /> Export / Print
        </button>
      </div>

      <section className="card">
        <div className="toolbar">
          <div className="filter-tabs">
            {["All", "Critical", "High", "Medium", "Low"].map(value => (
              <button
                key={value}
                className={filter === value ? "filter-active" : ""}
                onClick={() => setFilter(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <span className="results-count">{filtered.length} alerts</span>
        </div>

        <AlertsTable alerts={filtered} onUpdate={onUpdate} />
      </section>
    </>
  );
}

function AssetsPage({ search }) {
  const filtered = assets.filter(asset =>
    [asset.name, asset.ip, asset.type, asset.os, asset.status]
      .some(value => value.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Asset Inventory</h2>
          <p>Monitor the health and protection status of connected assets.</p>
        </div>
        <span className="updated-label"><Server size={14} /> {assets.length} Demo Assets</span>
      </div>

      <div className="asset-stats">
        <div className="card"><small>Total Assets</small><strong>{assets.length}</strong></div>
        <div className="card"><small>Protected</small><strong className="green-text">{assets.filter(a => a.status === "Protected").length}</strong></div>
        <div className="card"><small>At Risk</small><strong className="red-text">{assets.filter(a => a.status === "At Risk").length}</strong></div>
      </div>

      <section className="card">
        <div className="card-heading">
          <div><h3>Registered Assets</h3><p>Infrastructure and endpoint inventory</p></div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>ASSET</th><th>IP ADDRESS</th><th>TYPE</th><th>OPERATING SYSTEM</th><th>STATUS</th><th>RISK</th></tr>
            </thead>
            <tbody>
              {filtered.map(asset => (
                <tr key={asset.id}>
                  <td><strong>{asset.name}</strong><small className="table-sub">{asset.id}</small></td>
                  <td className="ip-cell">{asset.ip}</td>
                  <td>{asset.type}</td>
                  <td>{asset.os}</td>
                  <td><span className={`status-badge ${statusClass(asset.status)}`}>{asset.status}</span></td>
                  <td><span className={`badge ${severityClass(asset.risk)}`}>{asset.risk}</span></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" className="empty-table">No matching assets.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function IncidentsPage({ incidents, setIncidents, search }) {
  const updateIncident = (id, status) => {
    setIncidents(prev => prev.map(item => item.id === id ? { ...item, status } : item));
  };

  const filtered = incidents.filter(item =>
    [item.id, item.title, item.assigned, item.status, item.severity]
      .some(value => value.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <div className="page-intro">
        <div><h2>Incident Management</h2><p>Investigate and track security incidents.</p></div>
        <span className="updated-label"><AlertTriangle size={14} /> {incidents.length} Incidents</span>
      </div>

      <section className="card">
        <div className="card-heading">
          <div><h3>Incident Register</h3><p>Incident response workflow</p></div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>INCIDENT</th><th>SEVERITY</th><th>ASSIGNED TO</th><th>RELATED ALERTS</th><th>TIME</th><th>STATUS</th></tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td><strong>{item.title}</strong><small className="table-sub">{item.id}</small></td>
                  <td><span className={`badge ${severityClass(item.severity)}`}>{item.severity}</span></td>
                  <td>{item.assigned}</td>
                  <td>{item.alerts}</td>
                  <td>{item.time}</td>
                  <td>
                    <select
                      className="action-select"
                      value={item.status}
                      onChange={e => updateIncident(item.id, e.target.value)}
                    >
                      <option>Open</option>
                      <option>Investigating</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" className="empty-table">No matching incidents.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function NetworkPage() {
  return (
    <>
      <div className="page-intro">
        <div><h2>Network Monitoring</h2><p>Illustrative network traffic and connection statistics.</p></div>
        <span className="updated-label"><Globe size={14} /> Simulation</span>
      </div>

      <div className="stats-grid">
        <StatCard title="Incoming Traffic" value="2.48 GB" change="+8.2%" trend="up" note="demo comparison" icon={ArrowDownRight} color="blue" />
        <StatCard title="Outgoing Traffic" value="1.16 GB" change="-3.1%" trend="down" note="demo comparison" icon={ArrowUpRight} color="purple" />
        <StatCard title="Active Connections" value="1,042" change="+5.4%" trend="up" note="demo comparison" icon={Network} color="green" />
        <StatCard title="Suspicious Connections" value="18" change="Needs review" trend="up" note="simulated connections" icon={AlertTriangle} color="red" />
      </div>

      <section className="card">
        <div className="card-heading"><div><h3>Traffic Overview</h3><p>Incoming vs outgoing network traffic</p></div></div>
        <TrafficChart />
      </section>

      <section className="card">
        <div className="card-heading"><div><h3>Network Monitoring Status</h3><p>Demo monitoring components</p></div></div>
        {[
          ["Firewall", "Operational"],
          ["Network Intrusion Detection", "Operational"],
          ["DNS Monitoring", "Operational"],
          ["Traffic Analyzer", "Operational"]
        ].map(([name, status]) => (
          <div className="asset-health" key={name}>
            <div className="asset-mini-icon"><Network size={17} /></div>
            <div className="asset-mini-info"><strong>{name}</strong><small>Monitoring component</small></div>
            <span className="status-badge protected">{status}</span>
          </div>
        ))}
      </section>
    </>
  );
}

function ActivityPage({ search }) {
  const filtered = activityLogs.filter(log =>
    [log.action, log.details, log.user, log.time]
      .some(value => value.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <div className="page-intro">
        <div><h2>Activity Logs</h2><p>Review recent actions in the demonstration environment.</p></div>
        <span className="updated-label"><Clock size={14} /> Audit Trail</span>
      </div>

      <section className="card">
        <div className="card-heading"><div><h3>System Activity</h3><p>Recorded security events and user actions</p></div></div>
        <div className="activity-list">
          {filtered.map(log => (
            <div className="activity-item" key={log.id}>
              <div className="activity-dot"><CircleDot size={17} /></div>
              <div className="activity-content">
                <strong>{log.action}</strong>
                <p>{log.details}</p>
                <small>{log.user}</small>
              </div>
              <time>{log.time}</time>
            </div>
          ))}
          {filtered.length === 0 && <div className="empty-table">No matching activity.</div>}
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState("overview");
  const [alerts, setAlerts] = useState(initialAlerts);
  const [incidents, setIncidents] = useState(initialIncidents);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const unresolvedCount = useMemo(
    () => alerts.filter(a => a.status !== "Resolved").length,
    [alerts]
  );

  const updateAlert = (id, status) => {
    setAlerts(prev => prev.map(alert =>
      alert.id === id ? { ...alert, status } : alert
    ));
  };

  const pageContent = {
    overview: <Overview alerts={alerts} setPage={setPage} onUpdate={updateAlert} />,
    alerts: <AlertsPage alerts={alerts} onUpdate={updateAlert} search={search} />,
    incidents: <IncidentsPage incidents={incidents} setIncidents={setIncidents} search={search} />,
    network: <NetworkPage />,
    assets: <AssetsPage search={search} />,
    activity: <ActivityPage search={search} />
  };

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        setPage={setPage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        alertCount={unresolvedCount}
      />

      <main className="main-area">
        <Header
          page={page}
          setMobileOpen={setMobileOpen}
          search={search}
          setSearch={setSearch}
        />

        <div className="dashboard-content">
          <div className="demo-notice">
            <ShieldAlert size={16} />
            <span>DEMO MODE: All events, statistics, IP addresses and monitoring statuses are simulated. No live systems are being monitored.</span>
          </div>
          {pageContent[page]}
          <footer className="app-footer">
            SentinelX Security Center · React Dashboard · Demonstration Version
          </footer>
        </div>
      </main>
    </div>
  );
}
