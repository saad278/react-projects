
import React, { useMemo, useState } from "react";

const initialCourses = [
  {
    id: 1, title: "Complete React Development",
    category: "Development", instructor: "Sarah Johnson",
    level: "Intermediate", duration: "18 hours",
    icon: "⚛️", color: "purple", students: 124,
    lessons: ["React Introduction", "Components and JSX", "Props and State", "React Hooks", "React Router"],
    description: "Learn React and build modern web applications."
  },
  {
    id: 2, title: "UI/UX Design Masterclass",
    category: "Design", instructor: "Michael Smith",
    level: "Beginner", duration: "12 hours",
    icon: "🎨", color: "pink", students: 89,
    lessons: ["Design Principles", "Color Theory", "Typography", "Wireframing", "Prototyping"],
    description: "Master user interface and user experience design."
  },
  {
    id: 3, title: "Python Programming",
    category: "Development", instructor: "David Wilson",
    level: "Beginner", duration: "20 hours",
    icon: "🐍", color: "yellow", students: 210,
    lessons: ["Python Basics", "Variables", "Conditions", "Functions", "OOP"],
    description: "Learn Python through practical programming exercises."
  },
  {
    id: 4, title: "Digital Marketing",
    category: "Marketing", instructor: "Emily Brown",
    level: "Advanced", duration: "10 hours",
    icon: "📈", color: "green", students: 76,
    lessons: ["Marketing Basics", "SEO", "Social Media", "Content Marketing"],
    description: "Build your digital marketing skills."
  },
  {
    id: 5, title: "Data Science Fundamentals",
    category: "Data Science", instructor: "James Miller",
    level: "Advanced", duration: "24 hours",
    icon: "📊", color: "blue", students: 156,
    lessons: ["Introduction", "Data Analysis", "Statistics", "Visualization", "Machine Learning"],
    description: "Explore data science and machine learning."
  },
  {
    id: 6, title: "Business Management",
    category: "Business", instructor: "Anna Davis",
    level: "Beginner", duration: "14 hours",
    icon: "💼", color: "orange", students: 63,
    lessons: ["Business Basics", "Leadership", "Team Management", "Planning"],
    description: "Learn how to manage a successful business."
  }
];

const initialStudents = [
  { id: 1, name: "John Doe", email: "john@example.com", course: "React Development", status: "Active" },
  { id: 2, name: "Emma Wilson", email: "emma@example.com", course: "UI/UX Design", status: "Active" },
  { id: 3, name: "Alex Brown", email: "alex@example.com", course: "Python Programming", status: "Active" },
  { id: 4, name: "Sophia Miller", email: "sophia@example.com", course: "Digital Marketing", status: "Inactive" },
  { id: 5, name: "Daniel Smith", email: "daniel@example.com", course: "React Development", status: "Active" }
];

const initialInstructors = [
  { id: 1, name: "Sarah Johnson", specialty: "Web Development", courses: 4, students: 124, avatar: "SJ" },
  { id: 2, name: "Michael Smith", specialty: "UI/UX Design", courses: 3, students: 89, avatar: "MS" },
  { id: 3, name: "David Wilson", specialty: "Programming", courses: 5, students: 210, avatar: "DW" },
  { id: 4, name: "Emily Brown", specialty: "Digital Marketing", courses: 2, students: 76, avatar: "EB" }
];

const initialAssignments = [
  { id: 1, title: "React Components Project", course: "React Development", due: "2026-12-18", status: "Pending" },
  { id: 2, title: "UI Design Challenge", course: "UI/UX Design", due: "2026-12-22", status: "Submitted" },
  { id: 3, title: "Python Programming Quiz", course: "Python Programming", due: "2026-12-25", status: "Pending" }
];

const quizQuestions = [
  {
    question: "What is React?",
    options: ["A database", "A JavaScript library", "A programming language", "An operating system"],
    answer: 1
  },
  {
    question: "Which hook manages state in React?",
    options: ["useEffect", "useState", "useRouter", "useFetch"],
    answer: 1
  },
  {
    question: "What does JSX stand for?",
    options: ["Java Syntax Extension", "JavaScript XML", "JSON XML", "JavaScript Extra"],
    answer: 1
  }
];

const navigation = [
  { group: "MAIN MENU", items: [
    ["Dashboard", "⌂"],
    ["Courses", "▦"],
    ["My Learning", "▤"],
    ["Lessons", "▶"],
    ["Quizzes", "☑"]
  ]},
  { group: "MANAGEMENT", items: [
    ["Assignments", "✎"],
    ["Students", "♙"],
    ["Instructors", "♧"],
    ["Certificates", "🏆"]
  ]},
  { group: "SYSTEM", items: [
    ["Settings", "⚙"]
  ]}
];

function App() {
  const [page, setPage] = useState("Dashboard");
  const [courses, setCourses] = useState(initialCourses);
  const [students, setStudents] = useState(initialStudents);
  const [instructors] = useState(initialInstructors);
  const [assignments, setAssignments] = useState(initialAssignments);
  const [enrolled, setEnrolled] = useState([1, 2, 3]);
  const [progress, setProgress] = useState({});
  const [selectedCourse, setSelectedCourse] = useState(1);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [modal, setModal] = useState("");
  const [toast, setToast] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);

  const enrolledCourses = courses.filter(c => enrolled.includes(c.id));

  const getProgress = id => {
    const course = courses.find(c => c.id === id);
    if (!course) return 0;
    return Math.round(((progress[id] || []).length / course.lessons.length) * 100);
  };

  const averageProgress = enrolledCourses.length
    ? Math.round(enrolledCourses.reduce((s, c) => s + getProgress(c.id), 0) / enrolledCourses.length)
    : 0;

  const totalCompleted = Object.values(progress).reduce((s, p) => s + p.length, 0);

  const filteredCourses = useMemo(() => courses.filter(c =>
    (category === "All" || c.category === category) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  ), [courses, category, search]);

  const notify = message => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const openCourse = id => {
    setSelectedCourse(id);
    setLessonIndex(0);
    setPage("Lessons");
  };

  const enroll = id => {
    if (enrolled.includes(id)) return notify("Already enrolled!");
    setEnrolled(p => [...p, id]);
    notify("Successfully enrolled!");
  };

  const completeLesson = () => {
    const course = courses.find(c => c.id === selectedCourse);
    if (!course) return;
    if ((progress[selectedCourse] || []).includes(lessonIndex)) return notify("Lesson already completed!");

    setProgress(p => ({
      ...p,
      [selectedCourse]: [...(p[selectedCourse] || []), lessonIndex]
    }));
    notify("Lesson completed!");
  };

  const saveCourse = e => {
    e.preventDefault();

    const newCourse = {
      id: editingId || Date.now(),
      title: form.title,
      category: form.category || "Development",
      instructor: form.instructor || "New Instructor",
      level: form.level || "Beginner",
      duration: form.duration || "5 hours",
      icon: form.icon || "📚",
      color: "purple",
      students: 0,
      description: form.description || "New learning course.",
      lessons: form.lessons ? form.lessons.split(",").map(s => s.trim()).filter(Boolean) : ["Introduction", "Lesson 2", "Final Project"]
    };

    setCourses(p => editingId
      ? p.map(c => c.id === editingId ? { ...c, ...newCourse } : c)
      : [...p, newCourse]
    );

    setModal("");
    setForm({});
    setEditingId(null);
    notify(editingId ? "Course updated!" : "Course created!");
  };

  const deleteCourse = id => {
    if (!window.confirm("Delete this course?")) return;
    setCourses(p => p.filter(c => c.id !== id));
    setEnrolled(p => p.filter(i => i !== id));
    notify("Course deleted!");
  };

  const saveStudent = e => {
    e.preventDefault();
    const record = {
      id: editingId || Date.now(),
      name: form.name,
      email: form.email,
      course: form.course || "Not enrolled",
      status: form.status || "Active"
    };

    setStudents(p => editingId
      ? p.map(s => s.id === editingId ? record : s)
      : [...p, record]
    );

    setModal("");
    setForm({});
    setEditingId(null);
    notify("Student saved!");
  };

  const submitAssignment = id => {
    setAssignments(p => p.map(a =>
      a.id === id ? { ...a, status: "Submitted" } : a
    ));
    notify("Assignment submitted!");
  };

  const currentCourse = courses.find(c => c.id === selectedCourse);

  const startEdit = (record, type) => {
    setEditingId(record.id);
    setForm({ ...record });
    setModal(type);
  };

  const startCreate = type => {
    setEditingId(null);
    setForm({});
    setModal(type);
  };

  const card = (course, enrolledCard = false) => (
    <article className="course-card" key={course.id}>
      <div className={`course-art ${course.color}`}>
        <span>{course.icon}</span>
        <small>{course.category}</small>
      </div>
      <div className="course-body">
        <div className="course-meta">
          <span>⭐ 4.9</span>
          <span>◷ {course.duration}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="instructor-line">
          <span className="mini-avatar">{course.instructor.charAt(0)}</span>
          {course.instructor}
        </div>
        {enrolledCard ? (
          <>
            <div className="progress-label">
              <span>Progress</span><strong>{getProgress(course.id)}%</strong>
            </div>
            <div className="progress-track">
              <div style={{ width: `${getProgress(course.id)}%` }} />
            </div>
            <button className="primary-btn full" onClick={() => openCourse(course.id)}>
              Continue Learning →
            </button>
          </>
        ) : (
          <div className="course-actions">
            <button className="primary-btn" onClick={() => enroll(course.id)}>
              {enrolled.includes(course.id) ? "Enrolled ✓" : "Enroll Now"}
            </button>
            <button className="icon-btn" title="Edit course" onClick={() => startEdit(course, "course")}>✎</button>
            <button className="icon-btn danger" title="Delete course" onClick={() => deleteCourse(course.id)}>⌫</button>
          </div>
        )}
      </div>
    </article>
  );

  const table = (headers, rows) => (
    <div className="table-container">
      <table>
        <thead><tr>{headers.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand"><span>✦</span> Edu<span>Flow</span></div>
        <div className="user-role">LEARNING PLATFORM</div>

        {navigation.map(group => (
          <div className="nav-group" key={group.group}>
            <small>{group.group}</small>
            {group.items.map(([name, icon]) => (
              <button key={name}
                className={`nav-link ${page === name ? "active" : ""}`}
                onClick={() => setPage(name)}>
                <span>{icon}</span>{name}
              </button>
            ))}
          </div>
        ))}

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-avatar">JD</div>
            <div><strong>John Doe</strong><small>Administrator</small></div>
            <span>•••</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <small>Workspace / {page}</small>
            <h2>{page}</h2>
          </div>
          <div className="top-actions">
            <span className="today">📅 December 2026</span>
            <button className="icon-btn" onClick={() => notify("No new notifications.")}>♧</button>
            <div className="user-avatar">JD</div>
          </div>
        </header>

        {page === "Dashboard" && (
          <>
            <section className="hero">
              <div>
                <span>WELCOME TO EDUFLOW</span>
                <h1>Manage learning.<br />Inspire growth. 🚀</h1>
                <p>Manage your educational platform from one central dashboard.</p>
                <button className="light-btn" onClick={() => setPage("Courses")}>Explore Courses →</button>
              </div>
              <div className="hero-icon">🎓</div>
            </section>

            <div className="stats">
              {[
                ["Total Courses", courses.length, "📚", "purple"],
                ["Total Students", students.length, "♙", "green"],
                ["Instructors", instructors.length, "👨‍🏫", "orange"],
                ["Avg. Progress", averageProgress + "%", "📈", "blue"]
              ].map(([label, value, icon, color]) => (
                <div className="stat-card" key={label}>
                  <div className={`stat-icon ${color}`}>{icon}</div>
                  <span>{label}</span><strong>{value}</strong>
                  <small>Platform overview</small>
                </div>
              ))}
            </div>

            <section className="section">
              <div className="section-heading">
                <div><h3>Popular Courses</h3><p>Explore the available learning programs.</p></div>
                <button className="text-btn" onClick={() => setPage("Courses")}>View All →</button>
              </div>
              <div className="course-grid">{courses.slice(0, 3).map(c => card(c))}</div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div><h3>My Learning Progress</h3><p>Your enrolled course performance.</p></div>
                <button className="text-btn" onClick={() => setPage("My Learning")}>View All →</button>
              </div>
              <div className="course-grid">{enrolledCourses.slice(0, 3).map(c => card(c, true))}</div>
            </section>
          </>
        )}

        {page === "Courses" && (
          <section className="section">
            <div className="section-heading">
              <div><h3>Course Management</h3><p>Create, edit, delete, and explore courses.</p></div>
              <button className="primary-btn" onClick={() => startCreate("course")}>+ Add Course</button>
            </div>

            <div className="filters">
              <input placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} />
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {["All", "Development", "Design", "Marketing", "Data Science", "Business"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="course-grid">
              {filteredCourses.map(c => card(c))}
            </div>
            {!filteredCourses.length && <div className="empty">No courses found.</div>}
          </section>
        )}

        {page === "My Learning" && (
          <section className="section">
            <div className="section-heading">
              <div><h3>My Enrolled Courses</h3><p>Continue your learning journey.</p></div>
              <span>{enrolledCourses.length} courses</span>
            </div>
            <div className="course-grid">
              {enrolledCourses.map(c => card(c, true))}
            </div>
            {!enrolledCourses.length && <div className="empty">No enrolled courses yet.</div>}
          </section>
        )}

        {page === "Lessons" && (
          <section className="section">
            {currentCourse ? (
              <>
                <button className="text-btn" onClick={() => setPage("My Learning")}>← Back to courses</button>
                <div className="lesson-layout">
                  <div>
                    <div className="video-box">
                      <span>{currentCourse.icon}</span>
                      <button onClick={() => notify("Demo player: connect a video source to enable playback.")}>▶</button>
                      <small>LESSON VIDEO PREVIEW</small>
                    </div>
                    <div className="lesson-info">
                      <h2>{currentCourse.lessons[lessonIndex]}</h2>
                      <p>{currentCourse.description}</p>
                      <div className="lesson-buttons">
                        <button className="secondary-btn" disabled={lessonIndex === 0} onClick={() => setLessonIndex(i => i - 1)}>← Previous</button>
                        <button className="primary-btn" onClick={completeLesson}>✓ Complete Lesson</button>
                        <button className="secondary-btn" disabled={lessonIndex === currentCourse.lessons.length - 1} onClick={() => setLessonIndex(i => i + 1)}>Next →</button>
                      </div>
                    </div>
                  </div>
                  <div className="curriculum">
                    <h3>Course Curriculum</h3>
                    <p>{getProgress(currentCourse.id)}% completed</p>
                    <div className="progress-track"><div style={{ width: `${getProgress(currentCourse.id)}%` }} /></div>
                    {currentCourse.lessons.map((lesson, i) => (
                      <button key={i} className={`lesson-link ${lessonIndex === i ? "selected" : ""}`} onClick={() => setLessonIndex(i)}>
                        <span>{(progress[currentCourse.id] || []).includes(i) ? "✓" : "▶"}</span>
                        {lesson}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : <div className="empty">Course not found.</div>}
          </section>
        )}

        {page === "Quizzes" && (
          <section className="section">
            <div className="quiz-card">
              <span className="eyebrow">KNOWLEDGE CHECK</span>
              <h2>React Fundamentals Quiz</h2>
              {quizFinished ? (
                <>
                  <div className="quiz-result">
                    🎉
                    <h2>Your score: {quizQuestions.filter((q, i) => quizAnswers[i] === q.answer).length}/{quizQuestions.length}</h2>
                    <p>Quiz completed successfully.</p>
                  </div>
                  <button className="primary-btn" onClick={() => { setQuizAnswers({}); setQuizIndex(0); setQuizFinished(false); }}>Try Again</button>
                </>
              ) : (
                <>
                  <div className="progress-label"><span>Question {quizIndex + 1} of {quizQuestions.length}</span><strong>{Math.round((quizIndex + 1) / quizQuestions.length * 100)}%</strong></div>
                  <div className="progress-track"><div style={{ width: `${(quizIndex + 1) / quizQuestions.length * 100}%` }} /></div>
                  <h3>{quizQuestions[quizIndex].question}</h3>
                  <div className="quiz-options">
                    {quizQuestions[quizIndex].options.map((option, i) => (
                      <button key={option} className={quizAnswers[quizIndex] === i ? "chosen" : ""} onClick={() => setQuizAnswers(p => ({ ...p, [quizIndex]: i }))}>
                        <span>{String.fromCharCode(65 + i)}</span>{option}
                      </button>
                    ))}
                  </div>
                  <button className="primary-btn" disabled={quizAnswers[quizIndex] === undefined} onClick={() => {
                    if (quizIndex < quizQuestions.length - 1) setQuizIndex(i => i + 1);
                    else setQuizFinished(true);
                  }}>
                    {quizIndex === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question →"}
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {page === "Assignments" && (
          <section className="section">
            <div className="section-heading"><div><h3>Assignment Management</h3><p>Review and submit course assignments.</p></div></div>
            {table(["Assignment", "Course", "Due Date", "Status", "Action"], assignments.map(a => (
              <tr key={a.id}>
                <td><strong>{a.title}</strong></td><td>{a.course}</td><td>{a.due}</td>
                <td><span className={`status ${a.status.toLowerCase()}`}>{a.status}</span></td>
                <td>{a.status === "Pending" ? <button className="small-btn" onClick={() => submitAssignment(a.id)}>Submit</button> : "✓ Done"}</td>
              </tr>
            )))}
          </section>
        )}

        {page === "Students" && (
          <section className="section">
            <div className="section-heading"><div><h3>Student Management</h3><p>Manage registered students.</p></div><button className="primary-btn" onClick={() => startCreate("student")}>+ Add Student</button></div>
            {table(["Student", "Email", "Course", "Status", "Actions"], students.map(s => (
              <tr key={s.id}>
                <td><strong>{s.name}</strong></td><td>{s.email}</td><td>{s.course}</td>
                <td><span className={`status ${s.status.toLowerCase()}`}>{s.status}</span></td>
                <td>
                  <button className="icon-btn" onClick={() => startEdit(s, "student")}>✎</button>
                  <button className="icon-btn danger" onClick={() => setStudents(p => p.filter(x => x.id !== s.id))}>⌫</button>
                </td>
              </tr>
            )))}
          </section>
        )}

        {page === "Instructors" && (
          <section className="section">
            <div className="section-heading"><div><h3>Instructor Directory</h3><p>Meet your teaching team.</p></div></div>
            <div className="instructor-grid">
              {instructors.map(i => (
                <div className="instructor-card" key={i.id}>
                  <div className="instructor-avatar">{i.avatar}</div>
                  <h3>{i.name}</h3><p>{i.specialty}</p>
                  <div><strong>{i.courses}</strong> Courses <strong>{i.students}</strong> Students</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "Certificates" && (
          <section className="section">
            <div className="section-heading"><div><h3>Certificates</h3><p>Achievements earned by completing courses.</p></div></div>
            <div className="certificate-grid">
              {enrolledCourses.filter(c => getProgress(c.id) === 100).map(c => (
                <div className="certificate-card" key={c.id}>
                  🏆<h3>{c.title}</h3><p>Certificate of Completion</p>
                  <button className="primary-btn" onClick={() => notify("Connect PDF generation to download certificates.")}>View Certificate</button>
                </div>
              ))}
              {!enrolledCourses.some(c => getProgress(c.id) === 100) && <div className="empty">Complete your courses to earn certificates.</div>}
            </div>
          </section>
        )}

        {page === "Settings" && (
          <section className="section">
            <div className="settings-card">
              <h3>Platform Settings</h3>
              <p>Manage your profile and application preferences.</p>
              <label>Full Name</label><input defaultValue="John Doe" />
              <label>Email Address</label><input defaultValue="john@example.com" />
              <label>Role</label><select defaultValue="Administrator"><option>Administrator</option><option>Instructor</option><option>Student</option></select>
              <button className="primary-btn" onClick={() => notify("Demo settings saved.")}>Save Changes</button>
            </div>
          </section>
        )}
      </main>

      {modal && (
        <div className="modal-backdrop">
          <form className="modal" onSubmit={modal === "course" ? saveCourse : saveStudent}>
            <button type="button" className="modal-close" onClick={() => setModal("")}>✕</button>
            <h2>{editingId ? "Edit" : "Add"} {modal === "course" ? "Course" : "Student"}</h2>
            {modal === "course" ? (
              <>
                <label>Course Title</label>
                <input required value={form.title || ""} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Course title" />
                <label>Category</label>
                <select value={form.category || "Development"} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                  {["Development", "Design", "Marketing", "Data Science", "Business"].map(c => <option key={c}>{c}</option>)}
                </select>
                <label>Instructor</label>
                <input required value={form.instructor || ""} onChange={e => setForm(p => ({ ...p, instructor: e.target.value }))} placeholder="Instructor name" />
                <label>Level</label>
                <select value={form.level || "Beginner"} onChange={e => setForm(p => ({ ...p, level: e.target.value }))}>
                  {["Beginner", "Intermediate", "Advanced"].map(c => <option key={c}>{c}</option>)}
                </select>
                <label>Duration</label>
                <input value={form.duration || ""} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} placeholder="10 hours" />
                <label>Lessons (comma separated)</label>
                <input value={form.lessons || ""} onChange={e => setForm(p => ({ ...p, lessons: e.target.value }))} placeholder="Introduction, Lesson 2, Final Project" />
                <label>Description</label>
                <textarea value={form.description || ""} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
              </>
            ) : (
              <>
                <label>Full Name</label>
                <input required value={form.name || ""} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                <label>Email</label>
                <input required type="email" value={form.email || ""} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                <label>Course</label>
                <input value={form.course || ""} onChange={e => setForm(p => ({ ...p, course: e.target.value }))} />
                <label>Status</label>
                <select value={form.status || "Active"} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}><option>Active</option><option>Inactive</option></select>
              </>
            )}
            <button className="primary-btn full" type="submit">Save {modal === "course" ? "Course" : "Student"}</button>
          </form>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
