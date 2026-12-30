import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { SiGithub, SiLinkedin } from "react-icons/si";
import {
  ArrowDown, ArrowUpRight, Award, BriefcaseBusiness, Database, Download,
  GraduationCap, Mail, MapPin, Menu, Moon, Music2,
  Clapperboard, Atom, Trophy, Sun, Zap, X, Eye, Search, ZoomIn, ZoomOut
} from "lucide-react";
import "./styles.css";

const PROFILE = {
  name: "Sam G. Brown",
  headline: "Computer Science Student | Data Science Enthusiast | Software Developer | Technology Entrepreneur",
  location: "Kigali, Rwanda",
  nationality: "Liberian",
  email: "samgbrown16@gmail.com",
  github: "https://github.com/samgbrown16-crypto",
  linkedin: "https://www.linkedin.com/in/sam-brown-56333739b/",
};

const navLinks = [
  ["Home", "home"], ["About Me", "about"], ["Skills", "skills"],
  ["Projects", "projects"], ["Education", "education"], ["Experience", "experience"],
  ["Achievements", "achievements"], ["Research Interests", "research"], ["Contact", "contact"],
];

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "brand-footer" : ""}`} href="#home" aria-label="Sam G. Brown, back to home">
      <span className="brand-monogram">SB</span>
      <span className="brand-name">SAM G. BROWN</span>
    </a>
  );
}

function Header({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
    }, { rootMargin: "-35% 0px -55% 0px" });
    navLinks.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => setOpen(false), [active]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Brand />
        <nav className={`nav-links ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

async function downloadCV() {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  const navy = [11, 23, 48];
  const gold = [200, 164, 91];
  let y = 58;

  pdf.setFillColor(...navy);
  pdf.rect(0, 0, 595, 118, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(25);
  pdf.text("SAM G. BROWN", 45, 62);
  pdf.setTextColor(...gold);
  pdf.setFontSize(10);
  pdf.text("COMPUTER SCIENCE STUDENT | DATA SCIENCE ENTHUSIAST", 45, 88);

  const section = (title) => {
    y += 28;
    pdf.setTextColor(...gold);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.text(title.toUpperCase(), 45, y);
    pdf.setDrawColor(...gold);
    pdf.line(45, y + 7, 550, y + 7);
    y += 18;
  };
  const text = (value, size = 10, bold = false) => {
    pdf.setTextColor(25, 35, 55);
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(value, 505);
    pdf.text(lines, 45, y);
    y += lines.length * (size * 1.35);
  };

  y = 145;
  section("Profile");
  text("Liberian Computer Science student specializing in Data Science at Kigali Independent University (ULK), Rwanda. Interested in software development, artificial intelligence, machine learning and technology-driven innovation.");
  section("Education");
  text("Kigali Independent University (ULK), Kigali, Rwanda", 10, true);
  text("Computer Science - Data Science focus | Third Year | Expected graduation: 2028");
  y += 8;
  text("BWI, Kakata, Liberia", 10, true);
  text("Diploma in Electricity | February 2021 | Honor Roll");
  section("Technical Skills");
  text("JavaScript, React, HTML, CSS");
  text("Supabase, Database fundamentals");
  text("GitHub, Vercel, Visual Studio Code");
  text("Computer troubleshooting, software installation and configuration, basic networking");
  text("Learning interests: Python, Data Analysis, Machine Learning, Artificial Intelligence");
  section("Projects");
  text("DEYAH APP - Founder / Product Developer", 10, true);
  text("Digital social and dating platform; development areas included authentication, profiles, messaging, database integration, application development and product planning. React, Supabase and Vercel.");
  y += 6;
  text("TRINOVA LABS - Founder / Project Lead", 10, true);
  text("Technology initiative developing school-management solutions for early-learning institutions, including educational technology and digital transformation.");
  y += 6;
  text("LIBERIA MARITIME TRADE & PUBLIC HEALTH ANALYSIS - Data Science Project", 10, true);
  text("Analyzed daily port activity (2019-2026) and WHO health/nutrition datasets using Python, pandas and matplotlib. Highlighted Monrovia (imports) vs. Buchanan (exports) specialization and a 2027 linear-trend forecast.");
  section("Leadership Experience");
  text("Founded and developed Deyah App, led TriNova Labs, and completed practical work in software development, product planning, database integration and technology entrepreneurship.");
  section("Research Interests");
  text("Artificial Intelligence, Machine Learning, Data Science, Data Analytics, Software Engineering, Responsible AI, Technology for African Development");
  section("Contact");
  text("Location: Kigali, Rwanda");
  text("Nationality: Liberian");
  text("GitHub: https://github.com/samgbrown16-crypto");
  text("LinkedIn: https://www.linkedin.com/in/sam-brown-56333739b/");
  text("Email: samgbrown16@gmail.com");

  pdf.save("Sam-G-Brown-CV.pdf");
}

function Home() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span />LIBERIAN STUDENT · RWANDA</div>
          <h1>Hello, I'm <em>Sam G. Brown.</em></h1>
          <p className="hero-lead">Building technology, exploring data, and developing solutions for real-world challenges.</p>
          <p className="hero-intro">I am a Liberian Computer Science student specializing in Data Science at Kigali Independent University, Rwanda. I am passionate about software development, artificial intelligence, data science and technology-driven innovation.</p>
          <div className="hero-buttons">
            <a className="btn btn-gold" href="#projects">Explore My Projects <ArrowUpRight size={17} /></a>
            <button className="btn btn-ghost" onClick={downloadCV}><Download size={17} /> Download My CV</button>
            <a className="text-link" href="#contact">Contact Me <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="portrait-placeholder" role="img" aria-label="Professional photograph placeholder for Sam G. Brown">
          <div className="portrait-frame"><span>SGB</span></div>
          <div className="portrait-caption">PROFESSIONAL PHOTOGRAPH<br /><strong>PLACEHOLDER</strong></div>
        </div>
      </div>
      <a className="hero-down" href="#about" aria-label="Scroll to About Me"><ArrowDown size={17} /> DISCOVER</a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container split-section">
        <div>
          <SectionHeading eyebrow="ABOUT ME" title={<>Background, direction and <em>purpose.</em></>} />
        </div>
        <div className="prose">
          <p>I am a Liberian student building my academic and professional foundation in Rwanda. My studies in Computer Science at Kigali Independent University are focused on data science, while my practical interests include software engineering and the responsible use of artificial intelligence and machine learning.</p>
          <p>Through projects such as Deyah App and TriNova Labs, I have gained experience in product planning, application development, database integration and technology entrepreneurship. I am motivated by the opportunity to turn ideas into useful digital solutions and to apply technology to challenges affecting African communities.</p>
          <div className="about-facts"><span><strong>Nationality</strong> Liberian</span><span><strong>Location</strong> Kigali, Rwanda</span><span><strong>Focus</strong> Data Science</span></div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    ["Programming & Web", ["JavaScript", "React", "HTML", "CSS"]],
    ["Backend & Database", ["Supabase", "Database fundamentals"]],
    ["Development Tools", ["GitHub", "Vercel", "Visual Studio Code"]],
    ["IT Skills", ["Computer troubleshooting", "Software installation and configuration", "Basic networking"]],
    ["Research & Learning", ["Python", "Data Analysis", "Machine Learning", "Artificial Intelligence"]],
  ];
  return (
    <section id="skills" className="section-pad surface-alt">
      <div className="container">
        <SectionHeading eyebrow="TECHNICAL SKILLS" title={<>Tools for building, learning and <em>solving.</em></>} />
        <div className="skills-grid">
          {groups.map(([title, items]) => (
            <article className="skill-card" key={title}>
              <h3>{title}</h3>
              <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectReportModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [project, onClose]);

  if (!project || !project.report) return null;
  const { summary, highlights, auditRows, image } = project.report;

  return (
    <div
      className="certificate-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-report-title"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="certificate-modal-shell" style={{ maxWidth: "860px", maxHeight: "90vh", overflowY: "auto" }}>
        <div className="certificate-modal-header">
          <div>
            <span>IN-SITE DATA REPORT</span>
            <h2 id="project-report-title">{project.name}</h2>
          </div>
          <div className="certificate-modal-actions">
            <button
              className="certificate-modal-close"
              type="button"
              onClick={onClose}
              aria-label="Close project report"
            >
              <X />
            </button>
          </div>
        </div>

        <div style={{ padding: "1.5rem", display: "grid", gap: "1.25rem" }}>
          <p style={{ margin: 0, lineHeight: 1.65 }}>{summary}</p>

          {image && (
            <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(200,164,91,0.28)" }}>
              <img src={image} alt={`${project.name} chart`} style={{ width: "100%", display: "block" }} />
            </div>
          )}

          <div>
            <h3 style={{ marginBottom: "0.5rem" }}>Key Findings</h3>
            <ul style={{ margin: 0, paddingLeft: "1.25rem", lineHeight: 1.7 }}>
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {auditRows && (
            <div style={{ overflowX: "auto" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>Dataset Audit Summary</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
                <thead>
                  <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(200,164,91,0.4)" }}>
                    <th style={{ padding: "0.5rem" }}>Dataset</th>
                    <th style={{ padding: "0.5rem" }}>Rows</th>
                    <th style={{ padding: "0.5rem" }}>Columns</th>
                    <th style={{ padding: "0.5rem" }}>Missing Cells</th>
                    <th style={{ padding: "0.5rem" }}>Duplicates</th>
                  </tr>
                </thead>
                <tbody>
                  {auditRows.map((row) => (
                    <tr key={row.dataset} style={{ borderBottom: "1px solid rgba(148,163,184,0.2)" }}>
                      <td style={{ padding: "0.5rem" }}><code>{row.dataset}</code></td>
                      <td style={{ padding: "0.5rem" }}>{row.rows}</td>
                      <td style={{ padding: "0.5rem" }}>{row.columns}</td>
                      <td style={{ padding: "0.5rem" }}>{row.missing}</td>
                      <td style={{ padding: "0.5rem" }}>{row.duplicates}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", paddingTop: "0.5rem" }}>
            <a className="btn btn-gold" href={project.url} target="_blank" rel="noreferrer">
              View Code &amp; Data on GitHub <ArrowUpRight size={16} />
            </a>
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Close Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [activeReport, setActiveReport] = useState(null);
  const projects = [
    {
      name: "LIBERIA MARITIME TRADE & PUBLIC HEALTH ANALYSIS",
      role: "Data Science Project",
      url: "https://github.com/samgbrown16-crypto/liberia-portfolio",
      image: "/images/port_trade_comparison.png",
      description:
        "End-to-end data science portfolio project analyzing Liberia's daily port activity (2019-2026) alongside World Health Organization (WHO) public health and nutrition indicators.",
      areas: [
        "Port specialization (Monrovia imports vs. Buchanan exports)",
        "Annual port calls growth (341 in 2019 to 561 in 2026)",
        "2027 linear-trend forecast (+33.15 calls/year)",
        "WHO TB incidence vs. treatment coverage (2000-2025)",
        "Automated data visualization & summary exports",
      ],
      tech: ["Python", "pandas", "matplotlib", "Data Analysis"],
      mark: "LP",
      report: {
        summary:
          "An end-to-end Python data analysis project examining Liberia's daily port activity (2019–2026) alongside World Health Organization (WHO) tuberculosis, nutrition, and general public health indicators.",
        image: "/images/port_trade_comparison.png",
        highlights: [
          "Annual port calls grew from 341 in 2019 to 561 in 2026.",
          "2027 linear-trend forecast projects continued growth (+33.15 calls/year).",
          "Clear port specialization: Monrovia leads in imports while Buchanan leads in exports.",
          "WHO tuberculosis analysis tracks incidence versus treatment coverage (2000–2025).",
          "Automated pandas data-quality audit executed across all 4 raw CSV datasets.",
        ],
        auditRows: [
          { dataset: "port_activity", rows: "5,832", columns: 29, missing: "0", duplicates: "0" },
          { dataset: "tb_indicators", rows: "265", columns: 17, missing: "1,051", duplicates: "0" },
          { dataset: "nutrition_gho", rows: "6,066", columns: 17, missing: "516", duplicates: "59" },
          { dataset: "who_general", rows: "22,747", columns: 17, missing: "25,531", duplicates: "422" },
        ],
      },
    },
    {
      name: "DEYAH APP", role: "Founder / Product Developer", url: "https://deyah.app",
      description: "Deyah is a digital social and dating platform that I founded and worked on developing.",
      areas: ["User authentication", "User profiles", "Messaging", "Database integration", "Application development", "Product planning"],
      tech: ["React", "Supabase", "Vercel"], mark: "DY",
    },
    {
      name: "TRINOVA LABS", role: "Founder / Project Lead", url: "https://trinova-labs.vercel.app",
      description: "TriNova Labs is a technology initiative focused on developing school-management solutions for early-learning institutions.",
      areas: ["Educational technology", "School-management software", "Product development", "Digital transformation", "Technology entrepreneurship"],
      tech: ["Product development", "Educational technology"], mark: "TL",
    },
  ];
  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <SectionHeading eyebrow="PROJECTS & ENTREPRENEURSHIP" title={<>Selected work and <em>initiatives.</em></>} />
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-visual">
                {project.image ? (
                  <img src={project.image} alt={`${project.name} chart`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <>
                    <span>{project.mark}</span>
                    <small>PROJECT SCREENSHOT PLACEHOLDER</small>
                  </>
                )}
              </div>
              <div className="project-content">
                <div className="project-meta"><span>{project.role}</span><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><ArrowUpRight /></a></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul>{project.areas.map((area) => <li key={area}>{area}</li>)}</ul>
                <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
                  {project.report && (
                    <button
                      type="button"
                      className="under-link"
                      onClick={() => setActiveReport(project)}
                      style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit" }}
                    >
                      View Report <Eye size={15} />
                    </button>
                  )}
                  <a className="under-link" href={project.url} target="_blank" rel="noreferrer">
                    {project.report ? "View on GitHub" : "Visit project"} <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ProjectReportModal project={activeReport} onClose={() => setActiveReport(null)} />
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section-pad surface-alt">
      <div className="container">
        <SectionHeading eyebrow="EDUCATION" title={<>Academic foundation and <em>learning.</em></>} />
        <div className="timeline">
          <article><div className="timeline-icon"><GraduationCap /></div><div><span className="timeline-date">CURRENT · EXPECTED 2028</span><h3>Kigali Independent University (ULK)</h3><p className="timeline-place">Kigali, Rwanda</p><p>Computer Science — Data Science focus.<br />Current level: Third Year.</p></div></article>
          <article><div className="timeline-icon"><Award /></div><div><span className="timeline-date">FEBRUARY 2021</span><h3>BWI, Kakata</h3><p className="timeline-place">Liberia</p><p>Diploma in Electricity.<br />Achievement: Honor Roll.</p></div></article>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    ["Deyah App", "Founder / Product Developer", "Contributed to authentication, profiles, messaging, database integration, application development and product planning."],
    ["TriNova Labs", "Founder / Project Lead", "Led a technology initiative focused on school-management solutions for early-learning institutions."],
    ["Software Development", "Practical experience", "Built web application skills through React, Supabase, database fundamentals and Vercel deployment."],
    ["Technology Entrepreneurship", "Product and project leadership", "Applied product planning and digital transformation thinking while developing practical technology initiatives."],
  ];
  return (
    <section id="experience" className="section-pad">
      <div className="container">
        <SectionHeading eyebrow="EXPERIENCE & LEADERSHIP" title={<>Project experience, not <em>formal employment.</em></>} />
        <div className="experience-grid">
          {items.map(([title, role, text]) => (
            <article className="experience-card" key={title}><BriefcaseBusiness /><span>{role}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificateViewer({ certificate, onClose }) {
  const [zoom, setZoom] = useState(100);
  useEffect(() => {
    if (!certificate) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [certificate, onClose]);
  if (!certificate) return null;
  return (
    <div className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="certificate-modal-shell">
        <div className="certificate-modal-header">
          <div><span>CERTIFICATE PREVIEW</span><h2 id="certificate-modal-title">{certificate.title}</h2></div>
          <div className="certificate-modal-actions">
            <button type="button" onClick={() => setZoom((value) => Math.max(70, value - 10))} aria-label="Zoom out"><ZoomOut /></button>
            <span>{zoom}%</span>
            <button type="button" onClick={() => setZoom((value) => Math.min(180, value + 10))} aria-label="Zoom in"><ZoomIn /></button>
            <button className="certificate-modal-close" type="button" onClick={onClose} aria-label="Close certificate preview"><X /></button>
          </div>
        </div>
        <div className="certificate-modal-body">
          <iframe
            src={`${certificate.file}#toolbar=0&navpanes=0&scrollbar=0`}
            title={certificate.title}
            style={{ transform: `scale(${zoom / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}

function Achievements() {
  const certificates = [
    { title: "AI for Business Professionals", organization: "HP LIFE | HP Foundation", date: "July 8, 2026", category: "Artificial Intelligence", file: "/certificates/ai-for-business-professionals.pdf", description: "Focused on AI in business, standalone and integrated AI tools, effective prompting, ethical use and supporting professional growth." },
    { title: "Introduction to Human Resource Management in Humanitarian Contexts", organization: "Save the Children", date: "October 7, 2026", category: "Humanitarian & International Development", file: "/certificates/human-resource-management-humanitarian-contexts.pdf", description: "Training on human resource management principles and practice within humanitarian contexts." },
    { title: "Project Management Essentials Certificate", organization: "Cornerstone OnDemand Foundation", date: "November 20, 2026", category: "Project Management & Leadership", file: "/certificates/project-management-essentials.pdf", description: "Course completion covering essential foundations and practices in project management." },
    { title: "Customer Relationship Management", organization: "HP LIFE | HP Foundation", date: "July 14, 2026", category: "Project Management & Leadership", file: "/certificates/customer-relationship-management.pdf", description: "Developed skills for understanding existing customers, customer buying habits and customer relationship management strategy." },
    { title: "Data Analytics Essentials", organization: "Cisco Networking Academy", date: "August 6, 2026", category: "Data Science & Analytics", file: "/certificates/cisco-data-analytics-essentials.pdf", description: "Covered the data analytics process, data acquisition, data transformation, analysis, statistical techniques, SQL, Tableau and project portfolio presentation." },
    { title: "Effective Leadership", organization: "HP LIFE | HP Foundation", date: "July 29, 2026", category: "Project Management & Leadership", file: "/certificates/effective-leadership.pdf", description: "Covered leadership approaches, leveraging leadership strategies and the role of ethics in effective leadership." },
    { title: "Environmental, Social and Governance (ESG) Standards and Practices for Islamic Financial Institutions", organization: "UNDP", date: "October 7, 2026", category: "Sustainability & Environment", file: "/certificates/undp-esg-islamic-financial-institutions.pdf", description: "Advanced training on ESG standards and practices within Islamic financial institutions." },
    { title: "Introduction to Cybersecurity Awareness", organization: "HP LIFE | HP Foundation", date: "July 29, 2026", category: "Technology & Cybersecurity", file: "/certificates/introduction-to-cybersecurity-awareness.pdf", description: "Introduced common cybersecurity threats and basic methods for protecting online data and information." },
    { title: "Introduction to Monitoring and Evaluation", organization: "International Rescue Committee (IRC)", date: "October 8, 2026", category: "Monitoring & Evaluation", file: "/certificates/introduction-to-monitoring-and-evaluation.pdf", description: "Short course completion in the foundations of monitoring and evaluation." },
    { title: "Leadership Essentials Certificate", organization: "Cornerstone OnDemand Foundation", date: "October 9, 2026", category: "Project Management & Leadership", file: "/certificates/leadership-essentials.pdf", description: "Course completion covering essential leadership knowledge and professional leadership practices." },
    { title: "Basic and Advanced Solar Photovoltaic Systems", organization: "Mercy Corps, Booker Washington Institute and Light Up Liberia", date: "2026", category: "Electrical Engineering & Renewable Energy", file: "/certificates/mercy-corps-solar-photovoltaic-systems.pdf", description: "Certificate of achievement for successful completion and passing grade in basic and advanced solar photovoltaic systems training." },
    { title: "The Art of Sales: Fundamentals of Selling", organization: "HP LIFE | HP Foundation", date: "July 9, 2026", category: "Project Management & Leadership", file: "/certificates/art-of-sales-fundamentals-of-selling.pdf", description: "Covered sales fundamentals, understanding potential customers' buying habits and creating an elevator speech." },
    { title: "Use of the IPCC Inventory Software", organization: "ICAT | Initiative for Climate Action Transparency", date: "October 7, 2026", category: "Sustainability & Environment", file: "/certificates/icat-ipcc-inventory-software.pdf", description: "Completed ICAT e-learning on using the IPCC Inventory Software." },
    { title: "Nature-based Performance Bonds: The Next Vista of Nature and Climate Financing", organization: "UNDP", date: "October 8, 2026", category: "Sustainability & Environment", file: "/certificates/undp-nature-performance-bonds.pdf", description: "Completed training on nature-based performance bonds and nature and climate financing." },
  ];
  const categories = ["All", "Data Science & Analytics", "Artificial Intelligence", "Technology & Cybersecurity", "Project Management & Leadership", "Monitoring & Evaluation", "Humanitarian & International Development", "Sustainability & Environment", "Electrical Engineering & Renewable Energy"];
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const visibleCertificates = certificates.filter((certificate) => {
    const matchesCategory = category === "All" || certificate.category === category;
    const searchable = `${certificate.title} ${certificate.organization} ${certificate.description} ${certificate.category}`.toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  });
  const awards = [
    { title: "Global Logic and Reasoning Competition 2026", detail: "Qualification Round Participation · September 21, 2026", organization: "Global Logic and Reasoning Competition", file: "/certificates/global-logic-reasoning-competition-2026.pdf" },
    { title: "Best Coach Award", detail: "Strategic Impact Committee, Liberia", organization: "Strategic Impact Committee", file: "/certificates/best-coach-award-2021.pdf" },
    { title: "Honor Roll Certificate", detail: "BWI, Kakata · Diploma in Electricity · February 2021", organization: "Booker Washington Institute", file: "/certificates/bwi-diploma-in-electricity.pdf" },
  ];
  return (
    <section id="achievements" className="section-pad navy-band">
      <div className="container">
        <SectionHeading eyebrow="CERTIFICATIONS & ACHIEVEMENTS" title={<>Certifications & <em>Professional Development</em></>} />
        <p className="certifications-intro">A collection of professional certifications and training programs reflecting my continuous learning in data science, artificial intelligence, technology, leadership, project management and sustainable development.</p>
        <div className="certificate-controls">
          <div className="certificate-search"><Search /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search certificates" aria-label="Search certificates" /></div>
          <div className="certificate-filters" aria-label="Certificate categories">
            {categories.map((item) => <button type="button" key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="certificate-grid">
          {visibleCertificates.map((certificate) => (
            <article className="certificate-card" key={certificate.title}>
              <div className="certificate-card-top"><span>{certificate.category}</span><Eye /></div>
              <h3>{certificate.title}</h3>
              <p className="certificate-organization">{certificate.organization}</p>
              <time>{certificate.date}</time>
              <p className="certificate-description">{certificate.description}</p>
              <button type="button" className="certificate-view-button" onClick={() => setSelected(certificate)}>View Certificate <ArrowUpRight /></button>
            </article>
          ))}
        </div>
        {visibleCertificates.length === 0 && <p className="certificate-empty">No certificates match your search.</p>}
        <div className="awards-divider"><span>Awards & Achievements</span></div>
        <div className="award-grid">
          {awards.map((award) => (
            <article className="award-card" key={award.title}>
              <Trophy />
              <span>{award.organization}</span>
              <h3>{award.title}</h3>
              <p>{award.detail}</p>
              {award.file && <button type="button" className="certificate-view-button" onClick={() => setSelected({ title: award.title, file: award.file })}>View Supporting Document <ArrowUpRight /></button>}
            </article>
          ))}
        </div>
        <CertificateViewer certificate={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}

function Research() {
  const interests = ["Artificial Intelligence", "Machine Learning", "Data Science", "Data Analytics", "Software Engineering", "Responsible AI", "Technology for African Development"];
  return (
    <section id="research" className="section-pad surface-alt">
      <div className="container research-layout">
        <div><SectionHeading eyebrow="RESEARCH INTERESTS" title={<>Areas of curiosity and <em>future study.</em></>} /><p className="research-intro">I am interested in understanding how intelligent systems, reliable software and well-managed data can support responsible innovation across education, public services and African development.</p></div>
        <div className="interest-list">{interests.map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3></article>)}</div>
      </div>
    </section>
  );
}

function PersonalInterests() {
  const interests = [
    { label: "Music", icon: <Music2 /> },
    { label: "Football", icon: <Trophy /> },
    { label: "Movies", icon: <Clapperboard /> },
    { label: "Science & Technology", icon: <Atom /> },
    { label: "Electrical Systems & Electricity", icon: <Zap /> },
    { label: "Data Science & Innovation", icon: <Database /> },
  ];
  return (
    <section id="personal-interests" className="section-pad">
      <div className="container personal-interests-layout">
        <div>
          <SectionHeading
            eyebrow="INTERESTS"
            title={<>Interests & <em>Personal Interests</em></>}
          />
          <p className="personal-interests-copy">
            I enjoy listening to music, watching football, and exploring movies. I have a strong interest in science and technology, especially understanding how things work and applying scientific knowledge to real-world problems. I particularly enjoy working on science-related projects, including <strong>electrical systems, electricity, data science, and technology innovation</strong>. I'm always curious, eager to learn, and interested in exploring new ideas that connect science and technology.
          </p>
        </div>
        <div className="personal-interest-grid">
          {interests.map(({ label, icon }) => (
            <article className="personal-interest-card" key={label}>
              <div className="personal-interest-icon">{icon}</div>
              <h3>{label}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const senderEmail = form.get("email");
    const subject = encodeURIComponent(form.get("subject"));
    const message = encodeURIComponent(`From: ${name} <${senderEmail}>\n\n${form.get("message")}`);
    setStatus("Opening your email application...");
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${message}`;
  }
  return (
    <section id="contact" className="section-pad">
      <div className="container contact-grid">
        <div className="contact-info">
          <SectionHeading eyebrow="CONTACT" title={<>Start a <em>conversation.</em></>} />
          <p>For internships, research opportunities, scholarships, professional collaboration or project conversations.</p>
          <div className="contact-details">
            <a href={`mailto:${PROFILE.email}`}><Mail /><span><small>Email</small>{PROFILE.email}</span></a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><SiGithub /><span><small>GitHub</small>samgbrown16-crypto</span></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><SiLinkedin /><span><small>LinkedIn</small>Sam Brown</span></a>
            <div><MapPin /><span><small>Location</small>{PROFILE.location}</span></div>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Your name<input name="name" required placeholder="Full name" /></label>
          <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Subject<input name="subject" required placeholder="Opportunity or enquiry" /></label>
          <label>Message<textarea name="message" required rows="5" placeholder="Write your message..." /></label>
          <button className="btn btn-dark" type="submit">Send Message <ArrowUpRight size={16} /></button>
          {status && <p className="form-status" role="status">{status}</p>}
          <p className="form-note">Submitting opens your email application with the completed message. No form data is stored on this website.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div><Brand footer /><p>Computer Science student, software developer and technology entrepreneur based in Kigali, Rwanda.</p></div>
        <div className="footer-links">{navLinks.slice(0, 5).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <div className="footer-links">{navLinks.slice(5).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <div className="footer-social"><a href={PROFILE.github} target="_blank" rel="noreferrer"><SiGithub size={18} /> GitHub</a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><SiLinkedin size={18} /> LinkedIn</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Sam G. Brown</span><span>Kigali, Rwanda · Liberia</span></div>
    </footer>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  return <><Header theme={theme} setTheme={setTheme} /><main><Home /><About /><Skills /><Projects /><Education /><Experience /><Achievements /><Research /><PersonalInterests /><Contact /></main><Footer /></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);


