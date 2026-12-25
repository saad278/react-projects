
import React, { useState, useEffect, useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from "recharts";
import "./style.css";

const initialWorkouts = [
  { id: 1, name: "Morning Running", type: "Running", duration: 35, calories: 320, date: "2026-12-13", distance: 4.5 },
  { id: 2, name: "Strength Training", type: "Strength", duration: 50, calories: 280, date: "2026-12-12", distance: 0 },
  { id: 3, name: "Cycling Session", type: "Cycling", duration: 45, calories: 350, date: "2026-12-11", distance: 12 },
  { id: 4, name: "Yoga Session", type: "Yoga", duration: 30, calories: 120, date: "2026-12-10", distance: 0 },
  { id: 5, name: "Evening Running", type: "Running", duration: 25, calories: 230, date: "2026-12-09", distance: 3.2 }
];

const initialActivity = [
  { day: "Mon", steps: 6200, calories: 380 },
  { day: "Tue", steps: 8500, calories: 490 },
  { day: "Wed", steps: 7100, calories: 420 },
  { day: "Thu", steps: 10200, calories: 610 },
  { day: "Fri", steps: 9200, calories: 550 },
  { day: "Sat", steps: 11500, calories: 720 },
  { day: "Sun", steps: 7800, calories: 460 }
];

const today = new Date().toISOString().slice(0, 10);

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState("Dashboard");

  const [workouts, setWorkouts] = useState(
    () => loadData("fitness_workouts", initialWorkouts)
  );

  const [activity, setActivity] = useState(
    () => loadData("fitness_activity", initialActivity)
  );

  const [water, setWater] = useState(
    () => loadData("fitness_water", { date: today, amount: 4 })
  );

  const [sleep, setSleep] = useState(
    () => loadData("fitness_sleep", 7.5)
  );

  const [steps, setSteps] = useState(
    () => loadData("fitness_steps", { date: today, amount: 7840 })
  );

  const [goals, setGoals] = useState(
    () => loadData("fitness_goals", {
      steps: 10000,
      calories: 600,
      workouts: 5,
      water: 8
    })
  );

  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("fitness_workouts", JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem("fitness_activity", JSON.stringify(activity));
  }, [activity]);

  useEffect(() => {
    localStorage.setItem("fitness_water", JSON.stringify(water));
  }, [water]);

  useEffect(() => {
    localStorage.setItem("fitness_sleep", JSON.stringify(sleep));
  }, [sleep]);

  useEffect(() => {
    localStorage.setItem("fitness_steps", JSON.stringify(steps));
  }, [steps]);

  useEffect(() => {
    localStorage.setItem("fitness_goals", JSON.stringify(goals));
  }, [goals]);

  // Reset daily trackers when the calendar date changes.
  useEffect(() => {
    if (water.date !== today) setWater({ date: today, amount: 0 });
    if (steps.date !== today) setSteps({ date: today, amount: 0 });
  }, []);

  const todayWorkouts = workouts.filter(w => w.date === today);

  const todayCalories = todayWorkouts.reduce(
    (sum, w) => sum + Number(w.calories), 0
  );

  const totalDuration = todayWorkouts.reduce(
    (sum, w) => sum + Number(w.duration), 0
  );

  const weeklyWorkouts = useMemo(() => {
    return workouts.filter(w => {
      const d = new Date(w.date + "T12:00:00");
      const now = new Date();
      const start = new Date(now);
      start.setDate(now.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      return d >= start && d <= now;
    });
  }, [workouts]);

  const weeklyCalories = weeklyWorkouts.reduce(
    (sum, w) => sum + Number(w.calories), 0
  );

  const weeklyDuration = weeklyWorkouts.reduce(
    (sum, w) => sum + Number(w.duration), 0
  );

  const filteredWorkouts = workouts.filter(w => {
    const matchesSearch = w.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || w.type === filter;
    return matchesSearch && matchesFilter;
  });

  function saveWorkout(form) {
    if (form.id) {
      setWorkouts(old => old.map(w => w.id === form.id ? form : w));
    } else {
      setWorkouts(old => [{ ...form, id: Date.now() }, ...old]);
    }
    setModal(null);
  }

  function deleteWorkout(id) {
    if (window.confirm("Delete this workout?")) {
      setWorkouts(old => old.filter(w => w.id !== id));
    }
  }

  function addWater() {
    setWater(old => ({
      date: today,
      amount: Math.min(20, old.amount + 1)
    }));
  }

  function removeWater() {
    setWater(old => ({
      date: today,
      amount: Math.max(0, old.amount - 1)
    }));
  }

  const navigation = [
    { name: "Dashboard", icon: "▦" },
    { name: "Workouts", icon: "🏋" },
    { name: "Activity", icon: "◷" },
    { name: "Goals", icon: "◎" }
  ];

  return (
    <div className="app">

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FitTrack</span>
        </div>

        <p className="nav-title">WORKSPACE</p>

        {navigation.map(item => (
          <button key={item.name}
            className={`nav-item ${page === item.name ? "active" : ""}`}
            onClick={() => {
              setPage(item.name);
              setSidebarOpen(false);
            }}>
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}

        <div className="sidebar-profile">
          <div className="avatar">JD</div>
          <div>
            <strong>John Doe</strong>
            <small>Personal Account</small>
          </div>
        </div>
      </aside>

      <main className="main">

        <header className="topbar">
          <button className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>

          <div>
            <h2>{page}</h2>
            <small>Your personal fitness workspace</small>
          </div>

          <div className="topbar-right">
            <span className="today-label">
              {new Date().toLocaleDateString()}
            </span>
            <button className="primary-btn"
              onClick={() => setModal({ type: "workout" })}>
              + Log Workout
            </button>
          </div>
        </header>

        {page === "Dashboard" && (
          <>
            <section className="welcome">
              <div>
                <h1>Good morning, John! 👋</h1>
                <p>Keep moving! Every step brings you closer to your goals.</p>
              </div>
              <div className="motivation">Your progress matters!</div>
            </section>

            <section className="stats-grid">
              <Stat title="Steps Today"
                value={steps.amount.toLocaleString()}
                icon="👟" color="purple"
                extra={`${Math.round(steps.amount / goals.steps * 100)}% of goal`} />

              <Stat title="Calories Burned"
                value={`${todayCalories} kcal`}
                icon="🔥" color="orange"
                extra="From logged workouts" />

              <Stat title="Workout Time"
                value={`${totalDuration} min`}
                icon="⏱" color="blue"
                extra="Today's activity" />

              <Stat title="Weekly Calories"
                value={weeklyCalories.toLocaleString()}
                icon="⚡" color="green"
                extra="Last 7 days" />
            </section>

            <section className="chart-grid">
              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Weekly Activity</h3>
                    <p>Your daily step count</p>
                  </div>
                  <span className="chart-tag">7 Days</span>
                </div>

                <div className="chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activity}>
                      <defs>
                        <linearGradient id="stepGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7868e9" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#7868e9" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eceef4" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="steps"
                        stroke="#7868e9" strokeWidth={3}
                        fill="url(#stepGradient)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Daily Goals</h3>
                    <p>Your progress today</p>
                  </div>
                </div>

                <GoalProgress label="Steps"
                  current={steps.amount} target={goals.steps}
                  unit="steps" color="#7968e9" />

                <GoalProgress label="Calories"
                  current={todayCalories} target={goals.calories}
                  unit="kcal" color="#f59e0b" />

                <GoalProgress label="Water"
                  current={water.amount} target={goals.water}
                  unit="glasses" color="#3299e8" />
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Workouts</h3>
                    <p>Your latest training sessions</p>
                  </div>
                  <button className="text-btn"
                    onClick={() => setPage("Workouts")}>
                    View All →
                  </button>
                </div>

                <WorkoutTable
                  workouts={[...workouts].sort((a, b) =>
                    b.date.localeCompare(a.date)
                  ).slice(0, 4)}
                  onEdit={w => setModal({ type: "workout", workout: w })}
                  onDelete={deleteWorkout}
                />
              </div>

              <div className="panel water-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Water Intake 💧</h3>
                    <p>Stay hydrated throughout the day</p>
                  </div>
                </div>

                <div className="water-number">
                  {water.amount}
                  <small> / {goals.water} glasses</small>
                </div>

                <div className="water-glasses">
                  {Array.from({ length: goals.water }, (_, i) => (
                    <span key={i}
                      className={i < water.amount ? "filled" : ""}>●</span>
                  ))}
                </div>

                <div className="water-actions">
                  <button className="secondary-btn"
                    onClick={removeWater}>−</button>
                  <button className="primary-btn"
                    onClick={addWater}>+ Add Glass</button>
                </div>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Sleep Tracking</h3>
                  <p>Record your previous night's sleep</p>
                </div>
                <button className="secondary-btn"
                  onClick={() => {
                    const value = prompt("Enter sleep duration in hours:", sleep);
                    if (value !== null && Number.isFinite(Number(value)) &&
                        Number(value) >= 0 && Number(value) <= 24) {
                      setSleep(Number(value));
                    }
                  }}>
                  Update Sleep
                </button>
              </div>
              <div className="sleep-info">
                <span>🌙</span>
                <strong>{sleep} hours</strong>
                <small>Last recorded sleep duration</small>
              </div>
            </section>
          </>
        )}

        {page === "Workouts" && (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Workout History</h3>
                <p>Manage your training sessions</p>
              </div>
              <button className="primary-btn"
                onClick={() => setModal({ type: "workout" })}>
                + Add Workout
              </button>
            </div>

            <div className="toolbar">
              <input placeholder="Search workouts..."
                value={search}
                onChange={e => setSearch(e.target.value)} />
              <select value={filter}
                onChange={e => setFilter(e.target.value)}>
                <option>All</option>
                <option>Running</option>
                <option>Strength</option>
                <option>Cycling</option>
                <option>Yoga</option>
                <option>Swimming</option>
                <option>Walking</option>
              </select>
            </div>

            <WorkoutTable
              workouts={filteredWorkouts}
              onEdit={w => setModal({ type: "workout", workout: w })}
              onDelete={deleteWorkout}
            />
          </section>
        )}

        {page === "Activity" && (
          <>
            <section className="stats-grid">
              <Stat title="Weekly Workouts" value={weeklyWorkouts.length}
                icon="🏋" color="purple" />
              <Stat title="Weekly Calories" value={weeklyCalories}
                icon="🔥" color="orange" />
              <Stat title="Training Minutes" value={weeklyDuration}
                icon="⏱" color="blue" />
              <Stat title="Total Distance"
                value={`${weeklyWorkouts.reduce((s, w) => s + Number(w.distance), 0).toFixed(1)} km`}
                icon="🏃" color="green" />
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Calories Burned</h3>
                  <p>Weekly workout calorie distribution</p>
                </div>
              </div>

              <div className="chart large-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activity}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="calories" fill="#7868e9" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Weekly Steps</h3>
                  <p>Daily step count</p>
                </div>
              </div>
              <div className="chart large-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activity}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="steps"
                      stroke="#20ad78" fill="#20ad7820" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>
          </>
        )}

        {page === "Goals" && (
          <Goals
            goals={goals}
            setGoals={setGoals}
            steps={steps}
            water={water}
            calories={todayCalories}
            workouts={todayWorkouts.length}
          />
        )}

        <footer>© 2026 FitTrack. Stay healthy, stay active.</footer>
      </main>

      {modal && (
        <div className="modal-backdrop"
          onClick={() => setModal(null)}>
          <div className="modal"
            onClick={e => e.stopPropagation()}>
            <WorkoutForm
              workout={modal.workout}
              onSave={saveWorkout}
              onCancel={() => setModal(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ title, value, icon, color, extra }) {
  return (
    <div className="stat-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        <small>{extra}</small>
      </div>
      <div className={`stat-icon ${color}`}>{icon}</div>
    </div>
  );
}

function GoalProgress({ label, current, target, unit, color }) {
  const percentage = target > 0
    ? Math.min(100, current / target * 100) : 0;

  return (
    <div className="goal-progress">
      <div className="goal-label">
        <strong>{label}</strong>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="progress-track">
        <div style={{ width: `${percentage}%`, background: color }} />
      </div>
      <small>{current.toLocaleString()} / {target.toLocaleString()} {unit}</small>
    </div>
  );
}

function WorkoutTable({ workouts, onEdit, onDelete }) {
  if (!workouts.length) {
    return <p className="empty">No workouts found. Start tracking your activity!</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>WORKOUT</th>
            <th>TYPE</th>
            <th>DATE</th>
            <th>DURATION</th>
            <th>CALORIES</th>
            <th>DISTANCE</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {workouts.map(w => (
            <tr key={w.id}>
              <td><strong>{w.name}</strong></td>
              <td><span className="type-tag">{w.type}</span></td>
              <td>{w.date}</td>
              <td>{w.duration} min</td>
              <td>{w.calories} kcal</td>
              <td>{w.distance} km</td>
              <td>
                <div className="actions">
                  <button onClick={() => onEdit(w)}>✎</button>
                  <button className="delete"
                    onClick={() => onDelete(w.id)}>×</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function WorkoutForm({ workout, onSave, onCancel }) {
  const [form, setForm] = useState({
    id: workout?.id || null,
    name: workout?.name || "",
    type: workout?.type || "Running",
    date: workout?.date || today,
    duration: workout?.duration ?? "",
    calories: workout?.calories ?? "",
    distance: workout?.distance ?? 0
  });

  const update = (key, value) =>
    setForm(old => ({ ...old, [key]: value }));

  return (
    <form onSubmit={e => {
      e.preventDefault();
      onSave({
        ...form,
        duration: Number(form.duration),
        calories: Number(form.calories),
        distance: Number(form.distance)
      });
    }}>
      <h3>{workout ? "Edit Workout" : "Log New Workout"}</h3>
      <p className="form-subtitle">Record your exercise session.</p>

      <label>Workout Name</label>
      <input required maxLength="100"
        value={form.name}
        onChange={e => update("name", e.target.value)}
        placeholder="Morning running" />

      <label>Workout Type</label>
      <select value={form.type}
        onChange={e => update("type", e.target.value)}>
        <option>Running</option>
        <option>Strength</option>
        <option>Cycling</option>
        <option>Yoga</option>
        <option>Swimming</option>
        <option>Walking</option>
      </select>

      <label>Date</label>
      <input type="date" required
        value={form.date}
        onChange={e => update("date", e.target.value)} />

      <div className="form-row">
        <div>
          <label>Duration (minutes)</label>
          <input type="number" min="1" required
            value={form.duration}
            onChange={e => update("duration", e.target.value)} />
        </div>
        <div>
          <label>Calories Burned</label>
          <input type="number" min="0" required
            value={form.calories}
            onChange={e => update("calories", e.target.value)} />
        </div>
      </div>

      <label>Distance (km)</label>
      <input type="number" min="0" step="0.1"
        value={form.distance}
        onChange={e => update("distance", e.target.value)} />

      <div className="form-actions">
        <button type="button" className="secondary-btn"
          onClick={onCancel}>Cancel</button>
        <button className="primary-btn">Save Workout</button>
      </div>
    </form>
  );
}

function Goals({ goals, setGoals, steps, water, calories, workouts }) {
  const [form, setForm] = useState(goals);

  function update(key, value) {
    setForm(old => ({ ...old, [key]: value }));
  }

  function save(e) {
    e.preventDefault();
    setGoals({
      steps: Math.max(1, Number(form.steps)),
      calories: Math.max(1, Number(form.calories)),
      workouts: Math.max(1, Number(form.workouts)),
      water: Math.max(1, Number(form.water))
    });
  }

  const metrics = [
    { name: "Daily Steps", current: steps.amount, target: goals.steps, unit: "steps" },
    { name: "Daily Calories", current: calories, target: goals.calories, unit: "kcal" },
    { name: "Daily Workouts", current: workouts, target: goals.workouts, unit: "sessions" },
    { name: "Daily Water", current: water.amount, target: goals.water, unit: "glasses" }
  ];

  return (
    <>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Fitness Goals</h3>
            <p>Customize your daily fitness targets</p>
          </div>
        </div>

        <form onSubmit={save}>
          <div className="goal-settings-grid">
            {[
              ["steps", "Daily Steps"],
              ["calories", "Calories (kcal)"],
              ["workouts", "Workout Sessions"],
              ["water", "Water Glasses"]
            ].map(([key, label]) => (
              <div key={key}>
                <label>{label}</label>
                <input type="number" min="1"
                  value={form[key]}
                  onChange={e => update(key, e.target.value)} />
              </div>
            ))}
          </div>

          <button className="primary-btn save-goals">Save Goals</button>
        </form>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Goal Progress</h3>
            <p>Today's achievements</p>
          </div>
        </div>

        {metrics.map(m => (
          <GoalProgress key={m.name}
            label={m.name}
            current={m.current}
            target={m.target}
            unit={m.unit}
            color="#7968e9"
          />
        ))}
      </section>
    </>
  );
}
