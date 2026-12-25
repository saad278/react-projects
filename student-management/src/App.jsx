
import React, { useState, useEffect } from "react";

const initialStudents = [
  { id: 1, name: "Olivia Smith", email: "olivia@example.com", course: "Computer Science", year: "Year 2", grade: 92, status: "Active" },
  { id: 2, name: "James Wilson", email: "james@example.com", course: "Business", year: "Year 1", grade: 85, status: "Active" },
  { id: 3, name: "Sophia Brown", email: "sophia@example.com", course: "Engineering", year: "Year 3", grade: 89, status: "Active" },
  { id: 4, name: "William Davis", email: "william@example.com", course: "Mathematics", year: "Year 2", grade: 76, status: "Inactive" },
  { id: 5, name: "Emma Johnson", email: "emma@example.com", course: "Computer Science", year: "Year 1", grade: 95, status: "Active" }
];

const menu = [
  ["dashboard", "Dashboard", "▦"],
  ["students", "Students", "♙"],
  ["courses", "Courses", "▤"],
  ["attendance", "Attendance", "◷"],
  ["grades", "Grades", "★"],
  ["reports", "Reports", "▥"]
];

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "", email: "", course: "Computer Science",
    year: "Year 1", grade: 0, status: "Active"
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const active = students.filter(s => s.status === "Active").length;
  const average = students.length
    ? (students.reduce((sum, s) => sum + Number(s.grade), 0) / students.length).toFixed(1)
    : "0.0";

  const filtered = students.filter(s => {
    const matchesSearch =
      `${s.name} ${s.email} ${s.course}`.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || s.status === filter;
    return matchesSearch && matchesFilter;
  });

  function openAdd() {
    setEditing(null);
    setForm({
      name: "", email: "", course: "Computer Science",
      year: "Year 1", grade: 0, status: "Active"
    });
    setModal(true);
  }

  function openEdit(student) {
    setEditing(student.id);
    setForm({ ...student });
    setModal(true);
  }

  function saveStudent(e) {
    e.preventDefault();

    if (editing) {
      setStudents(old =>
        old.map(s => s.id === editing ? { ...form, id: editing } : s)
      );
    } else {
      setStudents(old => [
        ...old,
        { ...form, id: Date.now() }
      ]);
    }

    setModal(false);
  }

  function deleteStudent(id) {
    if (window.confirm("Delete this student permanently?")) {
      setStudents(old => old.filter(s => s.id !== id));
    }
  }

  const titles = {
    dashboard: "Dashboard",
    students: "Student Management",
    courses: "Courses",
    attendance: "Attendance",
    grades: "Grades",
    reports: "Reports"
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">E</span>
          <span>EduManage</span>
        </div>

        <p className="menu-label">MAIN MENU</p>

        {menu.map(([id, name, icon]) => (
          <button
            key={id}
            className={`nav-item ${page === id ? "selected" : ""}`}
            onClick={() => setPage(id)}
          >
            <span>{icon}</span> {name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Administrator</strong>
              <small>Admin account</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h2>{titles[page]}</h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>
          <div className="top-actions">
            <span className="notification">♧</span>
            <span className="avatar">AD</span>
          </div>
        </header>

        {page === "dashboard" && (
          <>
            <section className="stats">
              <Stat title="Total Students" value={students.length} icon="♙" color="purple" />
              <Stat title="Active Students" value={active} icon="✓" color="green" />
              <Stat title="Courses" value={new Set(students.map(s => s.course)).size} icon="▤" color="orange" />
              <Stat title="Average Grade" value={`${average}%`} icon="★" color="blue" />
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Students</h3>
                  <p>Overview of registered students</p>
                </div>
                <button className="primary" onClick={openAdd}>+ Add Student</button>
              </div>
              <StudentList
                students={students.slice(-5).reverse()}
                onEdit={openEdit}
                onDelete={deleteStudent}
              />
            </section>
          </>
        )}

        {page === "students" && (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>All Students</h3>
                <p>Manage your student records</p>
              </div>
              <button className="primary" onClick={openAdd}>+ Add Student</button>
            </div>

            <div className="filters">
              <input
                placeholder="Search students..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option>All</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <StudentList
              students={filtered}
              onEdit={openEdit}
              onDelete={deleteStudent}
            />
            <p className="result-count">
              Showing {filtered.length} of {students.length} students
            </p>
          </section>
        )}

        {page === "courses" && (
          <section className="panel">
            <h3>Courses</h3>
            <div className="course-grid">
              {[...new Set(students.map(s => s.course))].map(course => (
                <div className="course-card" key={course}>
                  <span className="course-icon">▤</span>
                  <h3>{course}</h3>
                  <p>{students.filter(s => s.course === course).length} students enrolled</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "attendance" && (
          <section className="panel">
            <h3>Attendance Management</h3>
            <p className="muted">Record daily student attendance.</p>
            {students.map(s => (
              <div className="attendance-row" key={s.id}>
                <strong>{s.name}</strong>
                <select
                  aria-label={`Attendance for ${s.name}`}
                  onChange={e => {
                    const key = `attendance-${s.id}`;
                    localStorage.setItem(key, e.target.value);
                  }}
                  defaultValue={localStorage.getItem(`attendance-${s.id}`) || "Present"}
                >
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                </select>
              </div>
            ))}
          </section>
        )}

        {page === "grades" && (
          <section className="panel">
            <h3>Student Grades</h3>
            <p className="muted">View and update academic performance.</p>
            {students.map(s => (
              <div className="grade-row" key={s.id}>
                <strong>{s.name}</strong>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={s.grade}
                  onChange={e => {
                    const grade = Math.max(0, Math.min(100, Number(e.target.value)));
                    setStudents(old => old.map(x =>
                      x.id === s.id ? { ...x, grade } : x
                    ));
                  }}
                />
                <span>{s.grade >= 90 ? "A" : s.grade >= 80 ? "B" : s.grade >= 70 ? "C" : "D"}</span>
              </div>
            ))}
          </section>
        )}

        {page === "reports" && (
          <section className="panel">
            <h3>Student Reports</h3>
            <div className="report-stats">
              <div><small>Total students</small><h2>{students.length}</h2></div>
              <div><small>Active students</small><h2>{active}</h2></div>
              <div><small>Average grade</small><h2>{average}%</h2></div>
            </div>
            <button className="primary" onClick={() => {
              const rows = [
                ["Name", "Email", "Course", "Year", "Grade", "Status"],
                ...students.map(s => [s.name, s.email, s.course, s.year, s.grade, s.status])
              ];
              const csv = rows.map(r => r.map(v =>
                `"${String(v).replace(/"/g, '""')}"`
              ).join(",")).join("\n");
              const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
              const a = document.createElement("a");
              a.href = url;
              a.download = "student-report.csv";
              a.click();
              URL.revokeObjectURL(url);
            }}>
              ↓ Export CSV Report
            </button>
          </section>
        )}
      </main>

      {modal && (
        <div className="modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setModal(false);
        }}>
          <form className="modal" onSubmit={saveStudent}>
            <div className="modal-header">
              <h2>{editing ? "Edit Student" : "Add New Student"}</h2>
              <button type="button" className="close" onClick={() => setModal(false)}>×</button>
            </div>

            <label>Full Name</label>
            <input
              required
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              placeholder="Enter student name"
            />

            <label>Email Address</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              placeholder="student@example.com"
            />

            <label>Course</label>
            <select value={form.course} onChange={e => setForm({...form, course: e.target.value})}>
              <option>Computer Science</option>
              <option>Business</option>
              <option>Engineering</option>
              <option>Mathematics</option>
              <option>Medicine</option>
            </select>

            <label>Academic Year</label>
            <select value={form.year} onChange={e => setForm({...form, year: e.target.value})}>
              <option>Year 1</option>
              <option>Year 2</option>
              <option>Year 3</option>
              <option>Year 4</option>
            </select>

            <label>Grade (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={form.grade}
              onChange={e => setForm({...form, grade: Math.max(0, Math.min(100, Number(e.target.value)))})}
            />

            <label>Status</label>
            <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div className="modal-actions">
              <button type="button" className="secondary" onClick={() => setModal(false)}>Cancel</button>
              <button className="primary" type="submit">{editing ? "Save Changes" : "Add Student"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function Stat({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

function StudentList({ students, onEdit, onDelete }) {
  if (!students.length) return <p className="empty">No students found.</p>;

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Year</th>
            <th>Grade</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>
                <strong>{s.name}</strong>
                <small className="email">{s.email}</small>
              </td>
              <td>{s.course}</td>
              <td>{s.year}</td>
              <td>{s.grade}%</td>
              <td>
                <span className={`status ${s.status.toLowerCase()}`}>
                  {s.status}
                </span>
              </td>
              <td className="actions">
                <button onClick={() => onEdit(s)}>Edit</button>
                <button className="delete" onClick={() => onDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
