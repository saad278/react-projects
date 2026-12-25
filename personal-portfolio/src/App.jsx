
import { useState } from "react";
import "./App.css";

const projects = [
  {
    id: 1,
    title: "Finance Dashboard",
    category: "Web App",
    description: "A financial dashboard for tracking expenses, income, and budgets.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
    tech: ["React", "CSS", "JavaScript"],
    demo: "#",
    github: "#"
  },
  {
    id: 2,
    title: "E-commerce Website",
    category: "Website",
    description: "A responsive online store with product filtering and shopping cart.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
    tech: ["React", "CSS", "LocalStorage"],
    demo: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Task Management App",
    category: "Web App",
    description: "Organize tasks, track progress, and manage daily activities.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=900",
    tech: ["React", "JavaScript", "CSS"],
    demo: "#",
    github: "#"
  },
  {
    id: 4,
    title: "Restaurant Website",
    category: "Website",
    description: "A modern restaurant website with menu and reservation sections.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
    tech: ["React", "CSS"],
    demo: "#",
    github: "#"
  },
  {
    id: 5,
    title: "Weather Application",
    category: "Web App",
    description: "A weather interface displaying current conditions and forecasts.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=900",
    tech: ["React", "API", "CSS"],
    demo: "#",
    github: "#"
  },
  {
    id: 6,
    title: "Creative Portfolio",
    category: "Website",
    description: "A clean portfolio concept for designers and creative professionals.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900",
    tech: ["React", "CSS", "JavaScript"],
    demo: "#",
    github: "#"
  }
];

const skills = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 82 },
  { name: "Bootstrap", level: 88 },
  { name: "Git & GitHub", level: 75 }
];

const experience = [
  {
    date: "2024 — Present",
    role: "Front-End Developer",
    company: "Freelance",
    description: "Building responsive websites and interactive web applications."
  },
  {
    date: "2023 — 2024",
    role: "Junior Web Developer",
    company: "Creative Digital Studio",
    description: "Developed website interfaces and collaborated on front-end projects."
  },
  {
    date: "2022 — 2023",
    role: "Web Development Student",
    company: "Independent Learning",
    description: "Learned web fundamentals and built practical projects."
  }
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        dev<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${open ? "show" : ""}`}>
        {links.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          Let's Talk
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <span className="eyebrow">
          <span className="status-dot"></span> AVAILABLE FOR OPPORTUNITIES
        </span>

        <h1>
          Hello, I'm <span>Alex Morgan</span>
          <br />
          Front-End Developer.
        </h1>

        <p className="hero-description">
          I create beautiful, responsive, and user-friendly digital
          experiences. I turn ideas into functional websites and
          interactive applications.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View My Work ↗
          </a>
          <a href="/cv.pdf" download className="btn btn-outline">
            Download CV ↓
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance ↗</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-frame">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800"
            alt="Portrait of a developer"
          />
        </div>
        <div className="floating-card">
          <span className="floating-icon">✦</span>
          <div>
            <strong>3+ Years</strong>
            <small>Experience</small>
          </div>
        </div>
        <div className="hero-decoration">{"</>"}</div>
      </div>

      <a href="#about" className="scroll-indicator">SCROLL TO EXPLORE ↓</a>
    </section>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        label="GET TO KNOW ME"
        title={<>A little bit <span>about me.</span></>}
        description="The person behind the code."
      />

      <div className="about-grid">
        <div className="about-card about-main">
          <span className="card-number">01 / ABOUT</span>
          <h3>Passionate about building digital experiences.</h3>
          <p>
            I'm a front-end developer who enjoys transforming creative
            ideas into clean, accessible, and functional websites.
            I care about design details, performance, and writing
            maintainable code.
          </p>
          <p>
            My goal is to build digital products that look great,
            work smoothly, and make people's lives easier.
          </p>
        </div>

        <div className="about-side">
          <div className="about-card fact-card">
            <span className="fact-icon">⌘</span>
            <h3>Clean Code</h3>
            <p>Readable, reusable, and maintainable solutions.</p>
          </div>
          <div className="about-card fact-card">
            <span className="fact-icon">◈</span>
            <h3>Creative Design</h3>
            <p>Thoughtful interfaces with attention to detail.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading
        label="MY TOOLKIT"
        title={<>Skills & <span>technologies.</span></>}
        description="Technologies I use to bring ideas to life."
      />

      <div className="skills-grid">
        {skills.map(skill => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-info">
              <strong>{skill.name}</strong>
              <span>{skill.level}%</span>
            </div>
            <div className="skill-track">
              <div
                className="skill-progress"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="technology-tags">
        {["Responsive Design", "REST APIs", "Git", "Figma", "UI/UX", "Accessibility"].map(item => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Website", "Web App"];

  const filteredProjects = projects.filter(project =>
    filter === "All" || project.category === filter
  );

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading
        label="SELECTED WORK"
        title={<>Things I've <span>built.</span></>}
        description="A selection of projects that showcase my skills and creativity."
      />

      <div className="project-filters">
        {categories.map(category => (
          <button
            key={category}
            className={filter === category ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <article className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} loading="lazy" />
              <span className="project-category">{project.category}</span>
            </div>

            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map(tech => <span key={tech}>{tech}</span>)}
              </div>

              <div className="project-links">
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
                <a href={project.github} target="_blank" rel="noreferrer">
                  Source Code ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionHeading
        label="MY JOURNEY"
        title={<>Experience & <span>education.</span></>}
        description="A timeline of my professional growth."
      />

      <div className="timeline">
        {experience.map((item, index) => (
          <div className="timeline-item" key={item.role}>
            <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
            <div className="timeline-content">
              <span className="timeline-date">{item.date}</span>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <section className="section contact-section" id="contact">
      <SectionHeading
        label="GET IN TOUCH"
        title={<>Let's work <span>together.</span></>}
        description="Have a project in mind? I'd love to hear about it."
      />

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Let's create something great.</h3>
          <p>
            Whether you have a project, a question, or just want to say
            hello, feel free to send me a message.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <small>Email</small>
              <a href="mailto:hello@example.com">hello@example.com</a>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <small>Location</small>
              <strong>New York, USA</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="success-message">
              Message validated! Connect this form to an email service to receive submissions.
            </div>
          )}

          <div className="form-row">
            <label>
              Your Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </label>
            <label>
              Your Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </label>
          </div>

          <label>
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Project inquiry"
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows="5"
              required
            ></textarea>
          </label>

          <button type="submit" className="btn btn-primary">
            Send Message ↗
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">dev<span>.</span></a>
      <p>Designed & built with React.</p>
      <span>© {new Date().getFullYear()} Alex Morgan. All rights reserved.</span>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
