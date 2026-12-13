import { useState, useEffect, useRef } from "react";

const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    group: "Programming",
    items: ["TypeScript", "Java", "C++", "C#", "SQL", "JavaScript", "Python"],
  },
  {
    group: "Tools and Platforms",
    items: ["Unity", "Git", "Plaid", "Convex", "React", "Node.js"],
  },
];

const EXPERIENCE = [
  {
    title: "Deal Analyst",
    company: "Dilawri Group of Companies",
    location: "Mississauga, ON",
    dates: "Apr 2026 - Jul 2026",
    bullets: [
      "Reconciled over 150 transactions a month in CDK and One-Eighty. Worked across teams to resolve pricing discrepancies, missing documents and posting errors",
    ],
  },
  {
    title: "VR Developer Intern",
    company: "Besound Studios",
    location: "Toronto, ON",
    dates: "Jan 2025 - Apr 2025",
    bullets: [
      "Built event-driven interactions, animation state machines and scene transitions in C# for a Unity VR training platform",
      "Prototyped and tested simulations with other teams, debugging interactions and analyzing performance",
      "Documented the application architecture for other developers",
    ],
  },
  {
    title: "Data Management Analyst Intern",
    company: "Transdev Canada",
    location: "Brampton, ON",
    dates: "Jan 2024 - May 2024",
    bullets: [
      "Used VLOOKUP and PivotTables in Excel to check IBM Maximo asset records and flag discrepancies in reporting",
    ],
  },
];

type Project = {
  title: string;
  description: string;
  tags: string[];
  demo?: string;
  github?: string;
  image?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Personal Finance AI Manager",
    description:
      "Sync transactions with Plaid, categorize spending with AI and track savings goals. Offline storage keeps transactions available without a connection.",
    tags: ["React", "TypeScript", "Convex", "Plaid"],
    demo: "https://personal-finance-agent-sz7v.onrender.com/",
    github: "https://github.com/roypushpak/personal-finance-agent",
    image: "/finance.png",
  },
  {
    title: "Insurance Quote Agents",
    description:
      "Describe your insurance needs aloud. Four Playwright agents use the resulting risk profile to gather comparable quotes from simulated carriers.",
    tags: ["JavaScript", "Node.js", "Playwright", "Web Speech API"],
    demo: "https://roypushpak.github.io/insurance-quote-agents/",
    github: "https://github.com/roypushpak/insurance-quote-agents",
    image: "/quotes.png",
  },
  {
    title: "Movie Management System",
    description:
      "Responsive movie management system with Gemini AI integration and OMDb API.",
    tags: ["PHP", "JavaScript", "SQL"],
    demo: "https://movie-app-grof.onrender.com/",
    github: "https://github.com/roypushpak/movie-management-system",
  },
  {
    title: "Reminder App",
    description:
      "A responsive web app for managing reminders, with PostgreSQL storage.",
    tags: ["PHP", "PostgreSQL", "JavaScript"],
    demo: "https://reminders-app-nuw8.onrender.com/",
    github: "https://github.com/roypushpak/reminders-app",
  },
  {
    title: "Chat Application",
    description:
      "TCP client-server chat app with desktop GUIs, multi-client support, and ACK-based echo responses.",
    tags: ["Python", "TCP Sockets", "Tkinter"],
    github: "https://github.com/roypushpak/ChatApplication",
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Computer Science (Honours)",
    school: "Algoma University",
    location: "Brampton, ON",
    dates: "2023 - 2025",
    note: "GPA: 3.9/4.0",
  },
  {
    degree: "Bachelor of Commerce in Accounting",
    school: "University of Toronto",
    location: "Mississauga, ON",
    dates: "2019 - 2023",
  },
];

const COURSEWORK = [
  "Data Structures",
  "Analysis of Algorithms",
  "Database Management Systems",
  "Web Development",
  "Software Engineering",
  "Operating Systems",
  "Computer Networks",
];

const LINKS = {
  email: "mailto:roypushpak3@gmail.com",
  github: "https://github.com/roypushpak",
  linkedin: "https://linkedin.com/in/pushpak-roy-882954160",
  resume: "/Pushpak Roy's Resume.pdf",
};

function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function MailIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M7 17L17 7M9 7h8v8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const paths = {
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  down: "M12 4v16m-7-7 7 7 7-7",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M5 19 19 5",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Header() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV.map(({ id }) => document.getElementById(id)!);
    const header = document.querySelector("header")!;
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= 120)
        .pop();
      // The last sections can share a scroll position on tall screens.
      if (atEnd) {
        const target = sections.find(
          (section) => "#" + section.id === window.location.hash,
        );
        const headerHeight = header.offsetHeight;
        setActive(
          target && target.getBoundingClientRect().top >= headerHeight - 2
            ? target.id
            : "contact",
        );
      } else {
        setActive(current?.id ?? "about");
      }
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#about"
          aria-label="Pushpak Roy home"
          onClick={() => setOpen(false)}
        >
          <img src="/mark.svg" width="44" height="30" alt="" />
        </a>
        <a
          className="resume"
          href={LINKS.resume}
          download="Pushpak_Roy_Resume.pdf"
        >
          Resume <Icon name="download" />
        </a>
        <button
          className="toggle"
          ref={toggle}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={LINKS.github} aria-label="GitHub">
        <GitHubIcon />
      </a>
      <a href={LINKS.linkedin} aria-label="LinkedIn">
        <LinkedInIcon />
      </a>
      <a href={LINKS.email} aria-label="Email">
        <MailIcon />
      </a>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Projects() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="projects" className="wrap block-section">
      <div className="section-title">
        <h2>{expanded ? "All Projects" : "Featured Projects"}</h2>
        <button
          aria-expanded={expanded}
          aria-controls="project-list"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show featured" : "View all projects"}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={expanded ? "M5 12h14" : "M4 12h16m-7-7 7 7-7 7"} />
          </svg>
        </button>
      </div>
      <div id="project-list">
        {PROJECTS.filter((project) => expanded || project.image).map(
          (project) => (
            <article
              key={project.title}
              className={project.image ? "featured" : ""}
            >
              {project.image && (
                <img src={project.image} width="300" height="110" alt="" />
              )}
              <div className="details">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Tags items={project.tags} />
                <div className="links">
                  {project.demo && (
                    <a
                      className="demo"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <ArrowIcon />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon /> Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <section id="about">
          <div className="wrap intro">
            <div className="location">
              <Icon name="pin" /> Mississauga, ON
            </div>
            <h1>
              Pushpak Roy<span>.</span>
            </h1>
            <p className="role">Software Developer</p>
            <p className="bio">
              I build full-stack apps and AI tools for personal finance. My
              background spans computer science, accounting, and VR development
              with Unity.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View Projects <Icon name="down" />
              </a>
              <Socials />
            </div>
          </div>
        </section>
        <Projects />
        <section id="experience" className="wrap block-section">
          <h2>Experience</h2>
          {EXPERIENCE.map((job) => (
            <div key={job.company} className="entry">
              <div>
                <h3>{job.title}</h3>
                <p className="organization">{job.company}</p>
                <p className="meta">
                  {job.location} · {job.dates}
                </p>
              </div>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}.</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section id="skills" className="wrap block-section">
          <h2>Skills</h2>
          {SKILLS.map((group) => (
            <div key={group.group} className="entry">
              <h3>{group.group}</h3>
              <Tags items={group.items} />
            </div>
          ))}
        </section>
        <section id="education" className="wrap block-section">
          <h2>Education</h2>
          {EDUCATION.map((edu) => (
            <div key={edu.school} className="entry">
              <div>
                <h3>{edu.school}</h3>
                <p className="meta">
                  {edu.location} · {edu.dates}
                </p>
              </div>
              <div>
                <h3>{edu.degree}</h3>
                {edu.note && <p className="organization">{edu.note}</p>}
              </div>
            </div>
          ))}
          <div className="entry">
            <h3>Coursework</h3>
            <Tags items={COURSEWORK} />
          </div>
        </section>
        <section id="contact" className="wrap block-section">
          <h2>Get in touch</h2>
          <p>Have a project or an opportunity in mind? Send me an email.</p>
          <div className="actions">
            <a className="primary" href={LINKS.email}>
              <MailIcon /> roypushpak3@gmail.com
            </a>
            <Socials />
          </div>
        </section>
      </main>
      <footer className="wrap">
        &copy; {new Date().getFullYear()} Pushpak Roy
        <a href="#about">Back to top ↑</a>
      </footer>
    </>
  );
}
