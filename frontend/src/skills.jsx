import { useState } from "react";
import "./skills.css";
 
const skillGroups = [
  {
    id: "ai",
    title: "AI Tools",
    description: "AI-assisted development and productivity",
    icon: "sparkles",
    skills: [
      {
        name: "ChatGPT",
        logoUrl: "https://cdn.simpleicons.org/openai"
      },
      {
        name: "Claude",
        logoUrl: "https://cdn.simpleicons.org/anthropic"
      },
      {
        name: "GitHub Copilot",
        logoUrl: "https://cdn.simpleicons.org/githubcopilot"
      }
    ]
  },
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core programming languages",
    icon: "code",
    skills: [
      {
        name: "Python",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
      },
      {
        name: "C",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg"
      },
      {
        name: "C++",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg"
      },
      {
        name: "Java",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
      }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Web development and user interfaces",
    icon: "browser",
    skills: [
      {
        name: "HTML5",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
      },
      {
        name: "CSS3",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
      },
      {
        name: "JavaScript",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
      },
      {
        name: "React",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
      }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Backend frameworks and APIs",
    icon: "server",
    skills: [
      {
        name: "Django",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg"
      },
      {
        name: "Django REST Framework",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/djangorest/djangorest-original.svg"
      }
    ]
  },
  {
    id: "database",
    title: "Database",
    description: "Database technologies",
    icon: "database",
    skills: [
      {
        name: "PostgreSQL",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg"
      },
      {
        name: "MySQL",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg"
      }
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Development and collaboration tools",
    icon: "wrench",
    skills: [
      {
        name: "Git",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
      },
      {
        name: "GitHub",
        logoUrl: "https://cdn.simpleicons.org/github"
      },
      {
        name: "VS Code",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg"
      }
    ]
  },
  {
    id: "iot",
    title: "Embedded Systems & IoT",
    description: "Hardware and connected systems",
    icon: "chip",
    skills: [
      {
        name: "ESP32",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/embeddedc/embeddedc-original.svg"
      },
      {
        name: "Arduino",
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg"
      }
    ]
  }
];
 
const CATEGORY_ICONS = {
  sparkles: (
    <>
      <path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  browser: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="6.5" rx="2" />
      <rect x="3" y="13.5" width="18" height="6.5" rx="2" />
      <path d="M7 7.25h.01M7 16.75h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />
    </>
  )
};
 
function CategoryIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {CATEGORY_ICONS[name]}
    </svg>
  );
}
 
function SkillLogo({ skill }) {
  const [imageFailed, setImageFailed] = useState(false);
 
  return (
    <span className="expand-skill-logo">
      {!imageFailed ? (
        <img
          src={skill.logoUrl}
          alt={`${skill.name} logo`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="skill-logo-fallback">
          {skill.name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </span>
  );
}
 
export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(null);
 
  const toggleGroup = (id) => {
    setActiveGroup((current) => (current === id ? null : id));
  };
 
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <span className="skills-eyebrow">MY TECHNICAL EXPERTISE</span>
 
          <h2>
            Skills &amp; <span>Technologies</span>
          </h2>
 
          <p>
            Technologies and tools I use to create, develop and bring ideas to
            life.
          </p>
        </div>
 
        <div className="skills-list">
          {skillGroups.map((group) => {
            const isOpen = activeGroup === group.id;
            const count = group.skills.length;
 
            return (
              <article
                className={`skill-category ${isOpen ? "open" : ""}`}
                key={group.id}
              >
                <button
                  type="button"
                  className="skill-category-header"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  aria-controls={`skills-panel-${group.id}`}
                >
                  <span className="skill-category-info">
                    <span className="skill-category-icon">
                      <CategoryIcon name={group.icon} />
                    </span>
 
                    <span className="skill-category-title">
                      <h3>{group.title}</h3>
                      <span className="skill-category-desc">
                        {group.description}
                      </span>
                      <span className="skill-category-count">
                        {count} {count === 1 ? "skill" : "skills"}
                      </span>
                    </span>
                  </span>
 
                  <span className="skill-category-meta">
                    <span className="skill-category-arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </span>
                </button>
 
                <div
                  className="skill-category-content"
                  id={`skills-panel-${group.id}`}
                  role="region"
                  aria-hidden={!isOpen}
                >
                  <div className="skill-category-content-inner">
                    <div className="skill-items">
                      {group.skills.map((skill) => (
                        <div className="skill-item" key={skill.name}>
                          <SkillLogo skill={skill} />
                          <span className="skill-item-name">{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
 
        <p className="skills-footer-note">
          <span>
            Always Learning<span className="dot">•</span>Always Building
          </span>
        </p>
      </div>
    </section>
  );
}
 