
import React, { useState, useEffect } from "react";

const initialTasks = [
  {
    id: 1,
    title: "Design the homepage",
    description: "Create a modern responsive homepage design.",
    category: "Design",
    priority: "High",
    status: "Todo",
    dueDate: "2026-12-12"
  },
  {
    id: 2,
    title: "Build React application",
    description: "Develop the main application components.",
    category: "Development",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-15"
  },
  {
    id: 3,
    title: "Write project documentation",
    description: "Document the project features and setup.",
    category: "Work",
    priority: "Medium",
    status: "Todo",
    dueDate: "2026-12-18"
  },
  {
    id: 4,
    title: "Test application",
    description: "Test the application on different devices.",
    category: "Development",
    priority: "Medium",
    status: "Review",
    dueDate: "2026-12-20"
  },
  {
    id: 5,
    title: "Create wireframes",
    description: "Complete the initial UI wireframes.",
    category: "Design",
    priority: "Low",
    status: "Done",
    dueDate: "2026-12-05"
  }
];

const columns = [
  { id: "Todo", title: "To Do", color: "gray" },
  { id: "In Progress", title: "In Progress", color: "blue" },
  { id: "Review", title: "Review", color: "orange" },
  { id: "Done", title: "Done", color: "green" }
];

const emptyForm = {
  title: "",
  description: "",
  category: "Work",
  priority: "Medium",
  status: "Todo",
  dueDate: ""
};

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("taskflow-tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completed = tasks.filter(t => t.status === "Done").length;
  const inProgress = tasks.filter(t => t.status === "In Progress").length;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdue = tasks.filter(t => {
    if (!t.dueDate || t.status === "Done") return false;
    const due = new Date(t.dueDate + "T00:00:00");
    return due < today;
  }).length;

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      `${task.title} ${task.description} ${task.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  }).sort((a, b) => {
    if (sortBy === "oldest") return a.id - b.id;
    if (sortBy === "dueDate") {
      return (a.dueDate || "9999-12-31").localeCompare(
        b.dueDate || "9999-12-31"
      );
    }
    if (sortBy === "priority") {
      const levels = { High: 3, Medium: 2, Low: 1 };
      return levels[b.priority] - levels[a.priority];
    }
    return b.id - a.id;
  });

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  }

  function openEdit(task) {
    setEditingId(task.id);
    setForm({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
    });
    setShowModal(true);
  }

  function saveTask(e) {
    e.preventDefault();

    if (editingId !== null) {
      setTasks(old =>
        old.map(t =>
          t.id === editingId ? { ...form, id: editingId } : t
        )
      );
    } else {
      setTasks(old => [
        ...old,
        { ...form, id: Date.now() }
      ]);
    }

    setShowModal(false);
  }

  function deleteTask(id) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(old => old.filter(t => t.id !== id));
    }
  }

  function changeStatus(id, status) {
    setTasks(old =>
      old.map(t => t.id === id ? { ...t, status } : t)
    );
  }

  const navigation = [
    { name: "Dashboard", icon: "▦" },
    { name: "My Tasks", icon: "☑" },
    { name: "Kanban Board", icon: "▤" }
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✓</span>
          TaskFlow
        </div>

        <p className="menu-label">WORKSPACE</p>

        {navigation.map(item => (
          <button
            key={item.name}
            className={`nav-item ${page === item.name ? "active" : ""}`}
            onClick={() => setPage(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Administrator</strong>
              <small>My workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>{page}</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <button className="primary" onClick={openAdd}>
            + New Task
          </button>
        </header>

        {page === "Dashboard" && (
          <>
            <section className="stats">
              <StatCard title="Total Tasks" value={tasks.length} icon="▤" color="purple" />
              <StatCard title="Completed" value={completed} icon="✓" color="green" />
              <StatCard title="In Progress" value={inProgress} icon="◷" color="blue" />
              <StatCard title="Overdue" value={overdue} icon="!" color="red" />
            </section>

            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2>Recent Tasks</h2>
                  <p>Your latest activities</p>
                </div>
                <button className="text-button" onClick={() => setPage("My Tasks")}>
                  View all →
                </button>
              </div>

              <TaskList
                tasks={[...tasks].sort((a, b) => b.id - a.id).slice(0, 5)}
                onEdit={openEdit}
                onDelete={deleteTask}
                onStatus={changeStatus}
              />
            </section>

            <section className="panel progress-panel">
              <div className="panel-header">
                <div>
                  <h2>Overall Progress</h2>
                  <p>Track your productivity</p>
                </div>
                <strong>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</strong>
              </div>
              <div className="progress-bar">
                <div style={{
                  width: `${tasks.length ? completed / tasks.length * 100 : 0}%`
                }} />
              </div>
              <p className="muted">
                {completed} out of {tasks.length} tasks completed
              </p>
            </section>
          </>
        )}

        {(page === "My Tasks" || page === "Kanban Board") && (
          <section className="panel">
            <div className="panel-header">
              <div>
                <h2>{page === "My Tasks" ? "All Tasks" : "Task Board"}</h2>
                <p>Manage and organize your work</p>
              </div>
            </div>

            <div className="filters">
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {columns.map(c => <option key={c.id}>{c.id}</option>)}
              </select>

              <select
                value={priorityFilter}
                onChange={e => setPriorityFilter(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
              </select>
            </div>

            {page === "My Tasks" ? (
              <TaskList
                tasks={filteredTasks}
                onEdit={openEdit}
                onDelete={deleteTask}
                onStatus={changeStatus}
              />
            ) : (
              <div className="kanban">
                {columns.map(column => {
                  const columnTasks = filteredTasks.filter(
                    t => t.status === column.id
                  );

                  return (
                    <div className="kanban-column" key={column.id}>
                      <div className="column-heading">
                        <span className={`dot ${column.color}`} />
                        <strong>{column.title}</strong>
                        <span className="count">{columnTasks.length}</span>
                      </div>

                      {columnTasks.map(task => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          onEdit={openEdit}
                          onDelete={deleteTask}
                          onStatus={changeStatus}
                        />
                      ))}

                      {!columnTasks.length && (
                        <p className="empty">No tasks here</p>
                      )}

                      <button className="add-column-task" onClick={() => {
                        setForm({ ...emptyForm, status: column.id });
                        setEditingId(null);
                        setShowModal(true);
                      }}>
                        + Add task
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      {showModal && (
        <div className="modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setShowModal(false);
        }}>
          <form className="modal" onSubmit={saveTask}>
            <div className="modal-header">
              <h2>{editingId !== null ? "Edit Task" : "Create New Task"}</h2>
              <button type="button" className="close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>

            <label>Task Title</label>
            <input
              required
              placeholder="Enter task title"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
            />

            <label>Description</label>
            <textarea
              rows="3"
              placeholder="Describe your task..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />

            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              <option>Work</option>
              <option>Personal</option>
              <option>Study</option>
              <option>Design</option>
              <option>Development</option>
              <option>Marketing</option>
            </select>

            <div className="form-grid">
              <div>
                <label>Priority</label>
                <select
                  value={form.priority}
                  onChange={e => setForm({ ...form, priority: e.target.value })}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div>
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value })}
                >
                  {columns.map(c => <option key={c.id}>{c.id}</option>)}
                </select>
              </div>
            </div>

            <label>Due Date</label>
            <input
              type="date"
              value={form.dueDate}
              onChange={e => setForm({ ...form, dueDate: e.target.value })}
            />

            <div className="modal-actions">
              <button type="button" className="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button type="submit" className="primary">
                {editingId !== null ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

function TaskList({ tasks, onEdit, onDelete, onStatus }) {
  if (!tasks.length) return <p className="empty">No tasks found.</p>;

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatus={onStatus}
        />
      ))}
    </div>
  );
}

function TaskCard({ task, onEdit, onDelete, onStatus }) {
  return (
    <article className="task-card">
      <div className="task-content">
        <div className="task-title">
          <h3>{task.title}</h3>
          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>

        <p className="task-description">{task.description}</p>

        <div className="task-meta">
          <span>▤ {task.category}</span>
          <span>◷ {task.dueDate || "No deadline"}</span>
        </div>
      </div>

      <div className="task-controls">
        <select
          aria-label={`Status of ${task.title}`}
          value={task.status}
          onChange={e => onStatus(task.id, e.target.value)}
        >
          {columns.map(c => <option key={c.id}>{c.id}</option>)}
        </select>

        <button onClick={() => onEdit(task)}>Edit</button>
        <button className="delete" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
