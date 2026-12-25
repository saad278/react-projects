
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard, Users, Building2, CalendarCheck,
  CalendarDays, Wallet, BriefcaseBusiness, Search,
  Bell, Plus, Menu, X, MoreHorizontal, TrendingUp,
  TrendingDown, Clock, CheckCircle, XCircle,
  Edit, Trash2, Eye, Download, Filter, ChevronDown,
  DollarSign, UserPlus, LogOut, Settings, UserRound,
  Mail, Phone, MapPin, FileText, Check, AlertCircle
} from "lucide-react";
import "./App.css";

const initialEmployees = [
  { id: 1, name: "Sarah Johnson", email: "sarah@company.com", phone: "+1 555 0101", role: "HR Manager", department: "Human Resources", salary: 6500, status: "Active", date: "2023-02-12", location: "New York" },
  { id: 2, name: "Michael Chen", email: "michael@company.com", phone: "+1 555 0102", role: "Frontend Developer", department: "Engineering", salary: 5800, status: "Active", date: "2023-04-20", location: "Chicago" },
  { id: 3, name: "Emily Davis", email: "emily@company.com", phone: "+1 555 0103", role: "UI/UX Designer", department: "Design", salary: 5200, status: "Active", date: "2023-06-15", location: "Boston" },
  { id: 4, name: "James Wilson", email: "james@company.com", phone: "+1 555 0104", role: "Accountant", department: "Finance", salary: 4800, status: "On Leave", date: "2022-11-08", location: "Seattle" },
  { id: 5, name: "Olivia Martinez", email: "olivia@company.com", phone: "+1 555 0105", role: "Marketing Specialist", department: "Marketing", salary: 4500, status: "Active", date: "2024-01-10", location: "Austin" },
  { id: 6, name: "Daniel Brown", email: "daniel@company.com", phone: "+1 555 0106", role: "Backend Developer", department: "Engineering", salary: 6100, status: "Inactive", date: "2022-08-17", location: "Denver" },
  { id: 7, name: "Sophia Taylor", email: "sophia@company.com", phone: "+1 555 0107", role: "Recruiter", department: "Human Resources", salary: 4300, status: "Active", date: "2023-09-05", location: "New York" },
  { id: 8, name: "Noah Anderson", email: "noah@company.com", phone: "+1 555 0108", role: "Product Manager", department: "Product", salary: 7200, status: "Active", date: "2021-05-19", location: "San Francisco" }
];

const initialLeaves = [
  { id: 1, employee: "James Wilson", type: "Annual Leave", from: "2026-12-15", to: "2026-12-19", days: 5, status: "Pending" },
  { id: 2, employee: "Emily Davis", type: "Sick Leave", from: "2026-12-10", to: "2026-12-11", days: 2, status: "Approved" },
  { id: 3, employee: "Michael Chen", type: "Personal Leave", from: "2026-12-20", to: "2026-12-20", days: 1, status: "Pending" },
  { id: 4, employee: "Sarah Johnson", type: "Annual Leave", from: "2026-12-05", to: "2026-12-08", days: 4, status: "Rejected" }
];

const initialJobs = [
  { id: 1, title: "Senior React Developer", department: "Engineering", applicants: 24, type: "Full-time", status: "Open" },
  { id: 2, title: "Marketing Manager", department: "Marketing", applicants: 18, type: "Full-time", status: "Open" },
  { id: 3, title: "Product Designer", department: "Design", applicants: 12, type: "Remote", status: "Open" },
  { id: 4, title: "HR Assistant", department: "Human Resources", applicants: 9, type: "Full-time", status: "Closed" }
];

const initialAttendance = [
  { id: 1, employee: "Sarah Johnson", department: "Human Resources", checkIn: "08:45 AM", checkOut: "05:10 PM", status: "Present" },
  { id: 2, employee: "Michael Chen", department: "Engineering", checkIn: "09:05 AM", checkOut: "05:30 PM", status: "Late" },
  { id: 3, employee: "Emily Davis", department: "Design", checkIn: "08:30 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 4, employee: "James Wilson", department: "Finance", checkIn: "-", checkOut: "-", status: "Absent" },
  { id: 5, employee: "Olivia Martinez", department: "Marketing", checkIn: "08:50 AM", checkOut: "05:15 PM", status: "Present" }
];

const departments = [
  { name: "Engineering", color: "#7567e8", employees: 2 },
  { name: "Human Resources", color: "#e8a34c", employees: 2 },
  { name: "Design", color: "#e47ba3", employees: 1 },
  { name: "Finance", color: "#4da99c", employees: 1 },
  { name: "Marketing", color: "#5c9ce6", employees: 1 },
  { name: "Product", color: "#9a7bd4", employees: 1 }
];

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState("Dashboard");
  const [employees, setEmployees] = useState(() =>
    loadData("ph_employees", initialEmployees)
  );
  const [leaves, setLeaves] = useState(() =>
    loadData("ph_leaves", initialLeaves)
  );
  const [jobs, setJobs] = useState(() =>
    loadData("ph_jobs", initialJobs)
  );
  const [attendance, setAttendance] = useState(() =>
    loadData("ph_attendance", initialAttendance)
  );

  const [search, setSearch] = useState("");
  const [modal, setModal] = useState("");
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("ph_employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("ph_leaves", JSON.stringify(leaves));
  }, [leaves]);

  useEffect(() => {
    localStorage.setItem("ph_jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem("ph_attendance", JSON.stringify(attendance));
  }, [attendance]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  };

  const menu = [
    { section: "MAIN MENU", items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Employees", icon: Users },
      { name: "Departments", icon: Building2 },
      { name: "Attendance", icon: CalendarCheck },
      { name: "Leave Management", icon: CalendarDays }
    ]},
    { section: "MANAGEMENT", items: [
      { name: "Payroll", icon: Wallet },
      { name: "Recruitment", icon: BriefcaseBusiness }
    ]}
  ];

  const activeEmployees = employees.filter(e => e.status === "Active").length;
  const pendingLeaves = leaves.filter(l => l.status === "Pending").length;
  const totalSalary = employees
    .filter(e => e.status !== "Inactive")
    .reduce((sum, e) => sum + Number(e.salary), 0);

  const filteredEmployees = employees.filter(e =>
    [e.name, e.email, e.role, e.department]
      .join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const openModal = (type, item = null) => {
    setSelected(item);
    setModal(type);
  };

  const closeModal = () => {
    setModal("");
    setSelected(null);
  };

  const saveEmployee = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const employee = {
      id: selected?.id || Date.now(),
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      role: form.get("role"),
      department: form.get("department"),
      salary: Number(form.get("salary")),
      status: form.get("status"),
      date: form.get("date"),
      location: form.get("location")
    };

    setEmployees(old =>
      selected
        ? old.map(x => x.id === selected.id ? employee : x)
        : [employee, ...old]
    );

    notify(selected ? "Employee updated successfully" : "Employee added successfully");
    closeModal();
  };

  const deleteEmployee = (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    setEmployees(old => old.filter(e => e.id !== id));
    notify("Employee deleted successfully");
  };

  const updateLeave = (id, status) => {
    setLeaves(old => old.map(l => l.id === id ? { ...l, status } : l));
    notify(`Leave request ${status.toLowerCase()}`);
  };

  const saveLeave = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const from = form.get("from");
    const to = form.get("to");
    const days = Math.max(1, Math.round(
      (new Date(to) - new Date(from)) / 86400000
    ) + 1);

    setLeaves(old => [{
      id: Date.now(),
      employee: form.get("employee"),
      type: form.get("type"),
      from,
      to,
      days,
      status: "Pending"
    }, ...old]);

    notify("Leave request submitted");
    closeModal();
  };

  const saveJob = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    setJobs(old => [{
      id: Date.now(),
      title: form.get("title"),
      department: form.get("department"),
      applicants: 0,
      type: form.get("type"),
      status: "Open"
    }, ...old]);
    notify("Job vacancy created");
    closeModal();
  };

  const markAttendance = (employee, status) => {
    setAttendance(old => {
      const exists = old.find(a => a.employee === employee);
      if (exists) {
        return old.map(a => a.employee === employee ? { ...a, status } : a);
      }
      const person = employees.find(e => e.name === employee);
      return [{
        id: Date.now(),
        employee,
        department: person?.department || "-",
        checkIn: status === "Absent" ? "-" : "09:00 AM",
        checkOut: "-",
        status
      }, ...old];
    });
    notify(`${employee}: marked ${status}`);
  };

  const exportEmployees = () => {
    const headers = ["Name", "Email", "Phone", "Role", "Department", "Salary", "Status"];
    const rows = employees.map(e =>
      [e.name, e.email, e.phone, e.role, e.department, e.salary, e.status]
        .map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
    URL.revokeObjectURL(url);
    notify("Employee data exported");
  };

  const money = value => "$" + Number(value).toLocaleString();

  const initials = name =>
    name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();

  const avatarColors = ["purple", "orange", "pink", "blue", "green"];

  const Avatar = ({ name, size = "" }) => (
    <div className={`avatar ${size} ${avatarColors[name.length % 5]}`}>
      {initials(name)}
    </div>
  );

  const Status = ({ value }) => (
    <span className={`status ${value.toLowerCase().replace(" ", "-")}`}>
      <span className="status-dot"></span>{value}
    </span>
  );

  const StatCard = ({ title, value, change, icon: Icon, color, down }) => (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${color}`}><Icon size={20}/></div>
      </div>
      <h2>{value}</h2>
      <div className="stat-bottom">
        <span className={down ? "negative" : "positive"}>
          {down ? <TrendingDown size={14}/> : <TrendingUp size={14}/>}
          {change}
        </span>
        <span>vs last month</span>
      </div>
    </div>
  );

  const Heading = ({ title, subtitle, action }) => (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );

  const EmployeeTable = ({ data }) => (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>EMPLOYEE</th>
            <th>DEPARTMENT</th>
            <th>POSITION</th>
            <th>JOIN DATE</th>
            <th>SALARY</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map(emp => (
            <tr key={emp.id}>
              <td>
                <div className="person-cell">
                  <Avatar name={emp.name}/>
                  <div><strong>{emp.name}</strong><small>{emp.email}</small></div>
                </div>
              </td>
              <td>{emp.department}</td>
              <td>{emp.role}</td>
              <td>{emp.date}</td>
              <td className="salary">{money(emp.salary)}</td>
              <td><Status value={emp.status}/></td>
              <td>
                <div className="actions">
                  <button title="View" onClick={() => openModal("viewEmployee", emp)}><Eye size={16}/></button>
                  <button title="Edit" onClick={() => openModal("employee", emp)}><Edit size={16}/></button>
                  <button title="Delete" onClick={() => deleteEmployee(emp.id)}><Trash2 size={16}/></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && <div className="empty">No employees found.</div>}
    </div>
  );

  const Dashboard = () => (
    <>
      <Heading
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening with your team."
        action={<button className="primary-btn" onClick={() => openModal("employee")}><Plus size={17}/> Add Employee</button>}
      />

      <div className="stats-grid">
        <StatCard title="Total Employees" value={employees.length} change="+12.5%" icon={Users} color="purple-bg"/>
        <StatCard title="Active Employees" value={activeEmployees} change="+8.2%" icon={UserPlus} color="green-bg"/>
        <StatCard title="Pending Leaves" value={pendingLeaves} change="Needs review" icon={CalendarDays} color="orange-bg"/>
        <StatCard title="Monthly Payroll" value={money(totalSalary)} change="+4.3%" icon={Wallet} color="blue-bg"/>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div><h3>Employee Overview</h3><p>Workforce distribution by department</p></div>
            <button className="text-btn" onClick={() => setPage("Departments")}>View all</button>
          </div>
          <div className="department-chart">
            {departments.map(d => {
              const count = employees.filter(e => e.department === d.name).length;
              const percent = employees.length ? count / employees.length * 100 : 0;
              return (
                <div className="chart-row" key={d.name}>
                  <div className="chart-label"><span><i style={{background:d.color}}></i>{d.name}</span><strong>{count}</strong></div>
                  <div className="progress"><div style={{width:`${percent}%`,background:d.color}}></div></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading"><div><h3>Today's Attendance</h3><p>Daily attendance summary</p></div><Clock size={19}/></div>
          <div className="attendance-summary">
            {[
              ["Present", attendance.filter(a => a.status === "Present").length, "green"],
              ["Late", attendance.filter(a => a.status === "Late").length, "orange"],
              ["Absent", attendance.filter(a => a.status === "Absent").length, "red"]
            ].map(([name, count, color]) => (
              <div className="attendance-item" key={name}>
                <div><span className={`legend ${color}`}></span>{name}</div><strong>{count}</strong>
              </div>
            ))}
          </div>
          <button className="outline-btn full-btn" onClick={() => setPage("Attendance")}>View attendance <span>→</span></button>
        </div>
      </div>

      <div className="panel recent-panel">
        <div className="panel-heading">
          <div><h3>Recent Employees</h3><p>Recently added team members</p></div>
          <button className="text-btn" onClick={() => setPage("Employees")}>View all employees →</button>
        </div>
        <EmployeeTable data={[...employees].slice(0, 5)}/>
      </div>

      <div className="dashboard-grid bottom-grid">
        <div className="panel">
          <div className="panel-heading"><div><h3>Recent Leave Requests</h3><p>Latest employee requests</p></div><button className="text-btn" onClick={() => setPage("Leave Management")}>View all</button></div>
          {leaves.slice(0, 3).map(l => (
            <div className="leave-mini" key={l.id}>
              <Avatar name={l.employee}/>
              <div className="leave-person"><strong>{l.employee}</strong><small>{l.type} · {l.days} days</small></div>
              <Status value={l.status}/>
            </div>
          ))}
        </div>
        <div className="panel">
          <div className="panel-heading"><div><h3>Open Positions</h3><p>Current recruitment activity</p></div><button className="text-btn" onClick={() => setPage("Recruitment")}>View all</button></div>
          {jobs.filter(j => j.status === "Open").slice(0, 3).map(j => (
            <div className="job-mini" key={j.id}>
              <div className="job-icon"><BriefcaseBusiness size={18}/></div>
              <div><strong>{j.title}</strong><small>{j.department} · {j.applicants} applicants</small></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  const Employees = () => (
    <>
      <Heading title="Employees" subtitle="Manage your workforce and employee information."
        action={<button className="primary-btn" onClick={() => openModal("employee")}><Plus size={17}/> Add Employee</button>}
      />
      <div className="panel">
        <div className="toolbar">
          <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employees..."/></div>
          <button className="outline-btn" onClick={exportEmployees}><Download size={16}/> Export CSV</button>
        </div>
        <EmployeeTable data={filteredEmployees}/>
        <div className="table-footer">Showing {filteredEmployees.length} of {employees.length} employees</div>
      </div>
    </>
  );

  const Departments = () => (
    <>
      <Heading title="Departments" subtitle="View and manage your company departments."/>
      <div className="department-grid">
        {departments.map(d => {
          const members = employees.filter(e => e.department === d.name);
          return (
            <div className="department-card" key={d.name}>
              <div className="department-icon" style={{background:d.color+"20",color:d.color}}><Building2 size={23}/></div>
              <h3>{d.name}</h3>
              <p>{members.length} employees</p>
              <div className="member-stack">
                {members.slice(0, 4).map(m => <Avatar key={m.id} name={m.name}/>)}
                {members.length === 0 && <small>No employees assigned</small>}
              </div>
              <button className="text-btn" onClick={() => {setSearch(d.name);setPage("Employees");}}>View employees →</button>
            </div>
          );
        })}
      </div>
    </>
  );

  const Attendance = () => (
    <>
      <Heading title="Attendance" subtitle="Monitor employee attendance and working hours."/>
      <div className="stats-grid">
        <StatCard title="Present Today" value={attendance.filter(a => a.status === "Present").length} change="On schedule" icon={CheckCircle} color="green-bg"/>
        <StatCard title="Late Arrivals" value={attendance.filter(a => a.status === "Late").length} change="Needs attention" icon={Clock} color="orange-bg"/>
        <StatCard title="Absent Today" value={attendance.filter(a => a.status === "Absent").length} change="Today" icon={XCircle} color="pink-bg"/>
        <StatCard title="Total Employees" value={employees.length} change="All records" icon={Users} color="blue-bg"/>
      </div>
      <div className="panel">
        <div className="panel-heading"><div><h3>Daily Attendance Records</h3><p>Update attendance status for your employees</p></div><span className="date-label">{new Date().toLocaleDateString()}</span></div>
        <div className="table-wrap"><table>
          <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>CHECK IN</th><th>CHECK OUT</th><th>STATUS</th><th>UPDATE STATUS</th></tr></thead>
          <tbody>{employees.map(emp => {
            const record = attendance.find(a => a.employee === emp.name);
            return <tr key={emp.id}>
              <td><div className="person-cell"><Avatar name={emp.name}/><strong>{emp.name}</strong></div></td>
              <td>{emp.department}</td><td>{record?.checkIn || "-"}</td><td>{record?.checkOut || "-"}</td>
              <td><Status value={record?.status || "Absent"}/></td>
              <td><select className="small-select" value={record?.status || "Absent"} onChange={e => markAttendance(emp.name,e.target.value)}>
                <option>Present</option><option>Late</option><option>Absent</option>
              </select></td>
            </tr>;
          })}</tbody>
        </table></div>
      </div>
    </>
  );

  const LeaveManagement = () => (
    <>
      <Heading title="Leave Management" subtitle="Review and manage employee leave requests."
        action={<button className="primary-btn" onClick={() => openModal("leave")}><Plus size={17}/> New Request</button>}
      />
      <div className="stats-grid">
        <StatCard title="Total Requests" value={leaves.length} change="All requests" icon={FileText} color="purple-bg"/>
        <StatCard title="Pending" value={pendingLeaves} change="Awaiting approval" icon={Clock} color="orange-bg"/>
        <StatCard title="Approved" value={leaves.filter(l => l.status === "Approved").length} change="Accepted" icon={CheckCircle} color="green-bg"/>
        <StatCard title="Rejected" value={leaves.filter(l => l.status === "Rejected").length} change="Declined" icon={XCircle} color="pink-bg"/>
      </div>
      <div className="panel">
        <div className="panel-heading"><div><h3>Leave Requests</h3><p>Employee leave applications and approval status</p></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>EMPLOYEE</th><th>LEAVE TYPE</th><th>FROM</th><th>TO</th><th>DAYS</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
          <tbody>{leaves.map(l => <tr key={l.id}>
            <td><div className="person-cell"><Avatar name={l.employee}/><strong>{l.employee}</strong></div></td>
            <td>{l.type}</td><td>{l.from}</td><td>{l.to}</td><td>{l.days}</td><td><Status value={l.status}/></td>
            <td><div className="actions">
              {l.status === "Pending" ? <>
                <button title="Approve" className="approve" onClick={() => updateLeave(l.id,"Approved")}><Check size={16}/></button>
                <button title="Reject" className="reject" onClick={() => updateLeave(l.id,"Rejected")}><X size={16}/></button>
              </> : <button title="Delete" onClick={() => setLeaves(old => old.filter(x => x.id !== l.id))}><Trash2 size={16}/></button>}
            </div></td>
          </tr>)}</tbody>
        </table></div>
        {leaves.length === 0 && <div className="empty">No leave requests yet.</div>}
      </div>
    </>
  );

  const Payroll = () => (
    <>
      <Heading title="Payroll" subtitle="Manage employee salaries and payroll information."
        action={<button className="outline-btn" onClick={exportEmployees}><Download size={16}/> Export payroll</button>}
      />
      <div className="stats-grid">
        <StatCard title="Monthly Payroll" value={money(totalSalary)} change="Current active workforce" icon={Wallet} color="purple-bg"/>
        <StatCard title="Average Salary" value={money(employees.length ? totalSalary / employees.filter(e => e.status !== "Inactive").length : 0)} change="Per employee" icon={DollarSign} color="green-bg"/>
        <StatCard title="Employees Paid" value={activeEmployees} change="Active employees" icon={Users} color="blue-bg"/>
        <StatCard title="Inactive Staff" value={employees.filter(e => e.status === "Inactive").length} change="Excluded from payroll" icon={AlertCircle} color="orange-bg"/>
      </div>
      <div className="panel">
        <div className="panel-heading"><div><h3>Salary Overview</h3><p>Employee compensation records</p></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>POSITION</th><th>MONTHLY SALARY</th><th>ANNUAL SALARY</th><th>STATUS</th></tr></thead>
          <tbody>{employees.map(e => <tr key={e.id}>
            <td><div className="person-cell"><Avatar name={e.name}/><strong>{e.name}</strong></div></td>
            <td>{e.department}</td><td>{e.role}</td>
            <td className="salary">{money(e.salary)}</td><td>{money(e.salary * 12)}</td>
            <td><Status value={e.status}/></td>
          </tr>)}</tbody>
        </table></div>
        <div className="payroll-total"><span>Total monthly payroll</span><strong>{money(totalSalary)}</strong></div>
      </div>
      <p className="notice"><AlertCircle size={16}/> Payroll figures are illustrative salary records, not actual payment transactions.</p>
    </>
  );

  const Recruitment = () => (
    <>
      <Heading title="Recruitment" subtitle="Manage job vacancies and track applicants."
        action={<button className="primary-btn" onClick={() => openModal("job")}><Plus size={17}/> Create Job</button>}
      />
      <div className="stats-grid">
        <StatCard title="Open Positions" value={jobs.filter(j => j.status === "Open").length} change="Active vacancies" icon={BriefcaseBusiness} color="purple-bg"/>
        <StatCard title="Total Applicants" value={jobs.reduce((s,j) => s + Number(j.applicants),0)} change="Across all jobs" icon={Users} color="blue-bg"/>
        <StatCard title="Closed Positions" value={jobs.filter(j => j.status === "Closed").length} change="No longer accepting" icon={CheckCircle} color="green-bg"/>
        <StatCard title="Departments Hiring" value={new Set(jobs.filter(j => j.status === "Open").map(j => j.department)).size} change="Active departments" icon={Building2} color="orange-bg"/>
      </div>
      <div className="panel">
        <div className="panel-heading"><div><h3>Job Vacancies</h3><p>All current and previous job openings</p></div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>JOB TITLE</th><th>DEPARTMENT</th><th>EMPLOYMENT TYPE</th><th>APPLICANTS</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
          <tbody>{jobs.map(j => <tr key={j.id}>
            <td><strong>{j.title}</strong></td><td>{j.department}</td><td>{j.type}</td>
            <td>{j.applicants}</td><td><Status value={j.status}/></td>
            <td><div className="actions"><button title="Toggle job status" onClick={() => setJobs(old => old.map(x => x.id === j.id ? {...x,status:x.status === "Open" ? "Closed" : "Open"} : x))}><Edit size={16}/></button><button title="Delete job" onClick={() => setJobs(old => old.filter(x => x.id !== j.id))}><Trash2 size={16}/></button></div></td>
          </tr>)}</tbody>
        </table></div>
      </div>
    </>
  );

  const renderPage = () => {
    switch (page) {
      case "Dashboard": return <Dashboard/>;
      case "Employees": return <Employees/>;
      case "Departments": return <Departments/>;
      case "Attendance": return <Attendance/>;
      case "Leave Management": return <LeaveManagement/>;
      case "Payroll": return <Payroll/>;
      case "Recruitment": return <Recruitment/>;
      default: return <Dashboard/>;
    }
  };

  return (
    <div className="app-shell">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Users size={22}/></div>
          <span>people<span className="brand-accent">hub</span></span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X/></button>
        </div>

        <div className="company-switch">
          <div className="company-logo">AC</div>
          <div><strong>Acme Corporation</strong><small>Enterprise plan</small></div>
          <ChevronDown size={16}/>
        </div>

        <nav>
          {menu.map(group => (
            <div className="nav-group" key={group.section}>
              <div className="nav-label">{group.section}</div>
              {group.items.map(item => {
                const Icon = item.icon;
                return <button key={item.name} className={`nav-item ${page === item.name ? "active" : ""}`} onClick={() => {setPage(item.name);setSearch("");setSidebarOpen(false);}}>
                  <Icon size={19}/><span>{item.name}</span>
                  {item.name === "Leave Management" && pendingLeaves > 0 && <span className="nav-count">{pendingLeaves}</span>}
                </button>;
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => notify("Settings are not configured in this demo")}><Settings size={19}/>Settings</button>
          <div className="sidebar-profile">
            <Avatar name="Alex Morgan"/>
            <div><strong>Alex Morgan</strong><small>Administrator</small></div>
            <button onClick={() => notify("Demo session is active")}><LogOut size={17}/></button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(true)}><Menu/></button>
            <div className="breadcrumb">Pages <span>/</span> <strong>{page}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="global-search"><Search size={17}/><input placeholder="Search..." value={search} onChange={e => {setSearch(e.target.value);setPage("Employees");}}/></div>
            <button className="icon-btn notification-btn" onClick={() => notify(`${pendingLeaves} leave requests awaiting review`)}><Bell size={19}/>{pendingLeaves > 0 && <i/>}</button>
            <div className="top-profile"><Avatar name="Alex Morgan"/><div><strong>Alex Morgan</strong><small>Admin</small></div><ChevronDown size={15}/></div>
          </div>
        </header>

        <div className="content-area">{renderPage()}</div>
        <footer className="footer"><span>© 2026 PeopleHub HRMS</span><span>Human Resources Management System</span></footer>
      </main>

      {modal && <div className="modal-backdrop" onClick={closeModal}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <div><h2>
              {modal === "employee" ? (selected ? "Edit Employee" : "Add New Employee") :
               modal === "leave" ? "New Leave Request" :
               modal === "job" ? "Create Job Vacancy" : "Employee Details"}
            </h2><p>Enter the information below.</p></div>
            <button className="icon-btn" onClick={closeModal}><X size={19}/></button>
          </div>

          {modal === "employee" && <form onSubmit={saveEmployee}>
            <div className="form-grid">
              <label>Full Name<input name="name" required defaultValue={selected?.name} placeholder="Enter full name"/></label>
              <label>Email Address<input name="email" type="email" required defaultValue={selected?.email} placeholder="name@company.com"/></label>
              <label>Phone Number<input name="phone" defaultValue={selected?.phone} placeholder="+1 555 0000"/></label>
              <label>Job Position<input name="role" required defaultValue={selected?.role} placeholder="Job title"/></label>
              <label>Department<select name="department" defaultValue={selected?.department || "Engineering"}>{departments.map(d => <option key={d.name}>{d.name}</option>)}</select></label>
              <label>Monthly Salary<input name="salary" type="number" min="0" required defaultValue={selected?.salary} placeholder="5000"/></label>
              <label>Joining Date<input name="date" type="date" required defaultValue={selected?.date || new Date().toISOString().slice(0,10)}/></label>
              <label>Location<input name="location" defaultValue={selected?.location} placeholder="City"/></label>
              <label>Status<select name="status" defaultValue={selected?.status || "Active"}><option>Active</option><option>On Leave</option><option>Inactive</option></select></label>
            </div>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn" type="submit">{selected ? "Save Changes" : "Add Employee"}</button></div>
          </form>}

          {modal === "leave" && <form onSubmit={saveLeave}>
            <div className="form-grid">
              <label>Employee<select name="employee" required>{employees.map(e => <option key={e.id}>{e.name}</option>)}</select></label>
              <label>Leave Type<select name="type"><option>Annual Leave</option><option>Sick Leave</option><option>Personal Leave</option><option>Unpaid Leave</option><option>Maternity Leave</option></select></label>
              <label>Start Date<input type="date" name="from" required defaultValue={new Date().toISOString().slice(0,10)}/></label>
              <label>End Date<input type="date" name="to" required defaultValue={new Date().toISOString().slice(0,10)}/></label>
            </div>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn">Submit Request</button></div>
          </form>}

          {modal === "job" && <form onSubmit={saveJob}>
            <div className="form-grid">
              <label>Job Title<input name="title" required placeholder="e.g. Software Engineer"/></label>
              <label>Department<select name="department">{departments.map(d => <option key={d.name}>{d.name}</option>)}</select></label>
              <label>Employment Type<select name="type"><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Remote</option><option>Internship</option></select></label>
            </div>
            <div className="modal-actions"><button type="button" className="outline-btn" onClick={closeModal}>Cancel</button><button className="primary-btn">Create Vacancy</button></div>
          </form>}

          {modal === "viewEmployee" && selected && <div className="employee-detail">
            <div className="detail-avatar"><Avatar name={selected.name} size="large"/></div>
            <h3>{selected.name}</h3><p>{selected.role}</p>
            <Status value={selected.status}/>
            <div className="detail-list">
              <div><Mail size={17}/><span>{selected.email}</span></div>
              <div><Phone size={17}/><span>{selected.phone}</span></div>
              <div><Building2 size={17}/><span>{selected.department}</span></div>
              <div><MapPin size={17}/><span>{selected.location}</span></div>
              <div><CalendarDays size={17}/><span>Joined {selected.date}</span></div>
              <div><Wallet size={17}/><span>{money(selected.salary)} / month</span></div>
            </div>
            <div className="modal-actions"><button className="outline-btn" onClick={closeModal}>Close</button><button className="primary-btn" onClick={() => openModal("employee",selected)}><Edit size={16}/> Edit Employee</button></div>
          </div>}
        </div>
      </div>}

      {toast && <div className="toast"><CheckCircle size={18}/>{toast}</div>}
    </div>
  );
}

export default App;
