import { useCallback, useEffect, useRef, useState } from "react";
import { Routes, Route, Link } from "react-router";
import Privacy from "./pages/Privacy.jsx";
import { LinkedinIcon, XIcon, FacebookIcon, InstagramIcon } from "./Brand.jsx";
import { MapPin as MapPin } from "lucide-react";
import { House as House } from "lucide-react";
import { User as User } from "lucide-react";
import { FlaskConical as Flask } from "lucide-react";
import { GraduationCap as GradCap } from "lucide-react";
import { Award as Award } from "lucide-react";
import { BookOpen as BookOpen } from "lucide-react";
import { Briefcase as Briefcase } from "lucide-react";
import { Star as Star } from "lucide-react";
import { Mail as Mail } from "lucide-react";
import { FileText as FileText } from "lucide-react";
import { TestTube as TestTube } from "lucide-react";
import { Droplet as Droplet } from "lucide-react";
import { Bug as Bug } from "lucide-react";
import { Map as MapIcon } from "lucide-react";
import { TriangleAlert as Alert } from "lucide-react";
import { FileSpreadsheet as Sheet } from "lucide-react";
import { CircleCheck as CircleCheck } from "lucide-react";
import { ExternalLink as ExternalLink } from "lucide-react";
import { HousePlus as HousePlus } from "lucide-react";
import { Wind as Wind } from "lucide-react";
import { BugOff as BugOff } from "lucide-react";
import { TrendingUp as Trending } from "lucide-react";
import { Phone as Phone } from "lucide-react";
import { Eye as Eye } from "lucide-react";
import { Menu as Menu } from "lucide-react";

const Ic = ({ children }) => <i aria-hidden="true">{children}</i>;

const NAV = [
  ["home", "Home", House],
  ["about", "About", User],
  ["skills", "Skills", Flask],
  ["study", "Education", GradCap],
  ["certifications", "Certifications", Award],
  ["training", "Training", BookOpen],
  ["work", "Experience", Briefcase],
  ["reviews", "Reviews", Star],
  ["contact", "Contact", Mail],
];

const SKILLS = [
  [TestTube, "Analytical Instrumentation & Synthesis"],
  [Droplet, "Environmental Sampling & Monitoring"],
  [Bug, "Integrated Pest Management (IPM)"],
  [MapIcon, "Data Analysis & GIS Mapping"],
  [Alert, "Chemical Safety & Toxicology"],
  [Sheet, "MS Office"],
];

const TRAINING = [
  ["April 2026", "Fumigation Licence"],
  ["Sept 2024", "Exterminator Pesticide Structural Licence"],
  ["Aug 2021", "Wastewater Sampling & Analysis Training"],
  ["Oct 2020", "Analytical Techniques", "Chromatography (HPLC, GC), spectroscopy (UV-Vis, FTIR) and wet chemical analysis."],
  ["Feb 2020", "Synthesis & Characterization of Nanomaterials"],
  ["May 2019", "Environmental Impact Assessment (EIA) Project"],
  ["Jan 2019", "Data Analysis & Statistics", "Certified."],
  ["Apr 2018", "Laboratory Safety Trainer", "Certified."],
];

const KNOWLEDGE = [
  "Ontario Pesticides Act", "TSCA", "NEPA", "EIA", "RCRA", "Risk Assessment", "Waste Management",
  "Sustainability", "Project Management", "GIS & Environmental Modelling",
  "Data Collection & Quality Assurance", "Microsoft Office (Word, Excel, PowerPoint, Visio)",
];

const CERTS = [
  {
    icon: HousePlus,
    badge: "Exterminator Licence",
    title: "Structural Pest Control",
    meta: "Exterminator pesticide structural licence · Sept 2024",
    summary:
      "Authorizes the safe, legal application of pesticides in and around homes, restaurants, warehouses and other buildings. This is the foundation of my day-to-day work as a Pest Control Technician.",
    colA: ["What it covers", [
      "Residential and commercial inspections and infestation assessment",
      "Identification of insects, rodents and other structural pests",
      "Selecting and applying products in line with label and regulations",
      "Integrated Pest Management (IPM): sanitation, exclusion, monitoring, targeted treatment",
      "Safe storage, handling, transport and disposal of pesticides",
    ]],
    colB: ["How I apply it", [
      "Detailed service reports and treatment logs for every visit",
      "Clear prevention and sanitation guidance for customers",
      "Equipment calibration, servicing and correct use",
      "Protection of occupants, pets and the environment",
    ]],
  },
  {
    icon: Wind,
    badge: "Specialist Certification",
    title: "Fumigation",
    meta: "Fumigation licence · April 2026",
    summary:
      "Fumigation uses controlled gas-phase pesticides to eliminate pests that conventional treatments cannot reach: deep inside structural voids, stored commodities, timber and shipping containers. It is one of the highest-risk pest control methods, so it demands rigorous planning, monitoring and safety discipline.",
    colA: ["What it covers", [
      "Fumigant properties, modes of action and appropriate use",
      "Site assessment, treatment planning and dosage calculation",
      "Sealing and tarping, and structural and ventilation considerations",
      "Gas monitoring and detection during the exposure period",
      "Aeration and clearance testing before re-entry is permitted",
      "Warning signs, notifications and exclusion of unauthorized entry",
    ]],
    colB: ["Safety & compliance", [
      "Respiratory protection and personal protective equipment",
      "Working in teams with defined roles and emergency procedures",
      "Protecting occupants, neighbours, pets and the environment",
      "Record keeping and regulatory documentation",
      "Emergency response and incident reporting",
    ]],
    tags: ["Stored Product Pests", "Structural Fumigation", "Gas Monitoring", "Risk Assessment"],
  },
  {
    icon: BugOff,
    badge: "Specialist Certification",
    title: "Termite Management",
    meta: "Inspection, treatment and long-term protection of buildings",
    summary:
      "Termites cause hidden, progressive damage to wood framing and structural timber, often long before it is visible. This certification covers detecting activity early, treating colonies effectively and protecting a building against re-infestation.",
    colA: ["What it covers", [
      "Termite biology, species identification and colony behaviour",
      "Inspection for mud tubes, frass, damaged timber and moisture sources",
      "Liquid termiticide soil treatments around foundations",
      "Baiting and monitoring systems for colony control",
      "Localized wood treatments and structural risk analysis",
    ]],
    colB: ["Prevention & follow-up", [
      "Moisture control and removal of wood-to-soil contact",
      "Exclusion advice: drainage, ventilation and building practices",
      "Scheduled follow-up inspections to confirm results",
      "Written reports with findings, treatments and recommendations",
    ]],
    tags: ["Termite Inspection", "Termiticide Application", "Baiting Systems", "Moisture Control"],
  },
];

const DOCS = {
  wes: { title: "WES Credential Assessment", pages: ["/static/wes-1.jpg"] },
  resume: { title: "Resume – Manav Patel", pages: ["/static/resume-1.jpg", "/static/resume-2.jpg"] },
};

function Tags({ items, className = "" }) {
  return (
    <div className={`tags ${className}`}>
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

function SectionHead({ kicker, title, intro }) {
  return (
    <div className="section-head">
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function DocViewer({ docKey, onClose }) {
  const closeRef = useRef(null);
  const doc = DOCS[docKey];

  useEffect(() => {
    const prev = document.activeElement;
    document.body.classList.add("doc-open");
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u"].includes(e.key.toLowerCase())) e.preventDefault();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("doc-open");
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose]);

  const block = (e) => e.preventDefault();

  return (
    <div
      className="doc-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="docTitle"
      onContextMenu={block}
      onDragStart={block}
      onCopy={block}
      onCut={block}
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target.classList.contains("doc-scroll")) onClose();
      }}
    >
      <div className="doc-bar">
        <h2 id="docTitle">{doc.title}</h2>
        <span className="doc-note">
          <Ic><Eye /></Ic> View only
        </span>
        <button type="button" className="doc-close" ref={closeRef} onClick={onClose} aria-label="Close viewer">
          &times;
        </button>
      </div>
      <div className="doc-scroll">
        {doc.pages.map((src, i) => (
          <div className="doc-page" key={src}>
            <img src={src} alt={`${doc.title} – page ${i + 1}`} draggable={false} />
            <div className="doc-shield" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Approved reviews: add new ones here (newest first) after you receive them by email.
const APPROVED_REVIEWS = [
  // { id: 1, name: "Jane Doe", work: "Property Manager", stars: 5, text: "Great service!" },
];

const REVIEW_EMAIL = "manavpatel2800@gmail.com";

function Reviews() {
  const reviews = APPROVED_REVIEWS;
  const [name, setName] = useState("");
  const [work, setWork] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState(null);
  const busy = false;

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const all = [name, work, text].join(" ");
    if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|info|biz|shop|xyz|ru|top|site|online)\b)/i.test(all)) {
      setStatus({ ok: false, msg: "Reviews can't contain web links. Please remove the link and try again." });
      return;
    }
    const subject = `Website review from ${name.trim().slice(0, 100)}`;
    const body =
      `Name: ${name.trim().slice(0, 100)}\n` +
      `Profession: ${work.trim().slice(0, 150) || "-"}\n` +
      `Rating: ${stars ? stars + " / 5" : "-"}\n\n` +
      `${text.trim().slice(0, 2000)}`;
    window.location.href = `mailto:${REVIEW_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ ok: true, msg: "Your email app should open with your review filled in. Just press Send. Thank you!" });
  };

  const shown = hover || stars;

  return (
    <div className="card">
      <form className="review-form" onSubmit={submit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="reviewerName">Your name</label>
            <input type="text" id="reviewerName" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-field">
            <label htmlFor="reviewerWork">Your profession (optional)</label>
            <input type="text" id="reviewerWork" value={work} onChange={(e) => setWork(e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <span className="field-label" id="ratingLabel">Rating (optional)</span>
          <div className="star-rating" role="group" aria-labelledby="ratingLabel" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                className={`star${n <= shown ? " on" : ""}`}
                aria-pressed={n === stars}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onMouseEnter={() => setHover(n)}
                onClick={() => setStars(n === stars ? 0 : n)}
              >
                &#9733;
              </button>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="reviewText">Your review</label>
          <textarea id="reviewText" value={text} onChange={(e) => setText(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          Submit Review
        </button>
        <p role="status" className={`review-status${status && !status.ok ? " error" : ""}`}>
          {status?.msg}
        </p>
      </form>

      {reviews.length > 0 && (
        <div className="reviews-list">
          {reviews.map((r) => (
            <div className="review" key={r.id}>
              <div className="review-head">
                <span aria-label={`${r.stars || 0} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className={`rstar${i <= (r.stars || 0) ? " on" : ""}`} aria-hidden="true">&#9733;</span>
                  ))}
                </span>{" "}
                <strong>{r.name || "Anonymous"}</strong>
                {r.work && <span className="review-work">({r.work})</span>}
              </div>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Home() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [doc, setDoc] = useState(null);
  const closeDoc = useCallback(() => setDoc(null), []);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 140;
      let cur = 0;
      NAV.forEach(([id], i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) cur = i;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".card, .skill-card, .contact-card, .timeline-item");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const goTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const openDoc = (key) => {
    setMenuOpen(false);
    setDoc(key);
  };

  return (
    <>
      <div className={`loader${loaded ? " done" : ""}`} aria-hidden="true">
        <div className="loader-content">
          <h2 className="loader-name">Manav Patel</h2>
          <p className="loader-degree">B.Sc Chemistry</p>
          <div className="spinner" />
        </div>
      </div>

      <header className="topbar">
        <span className="topbar-name">Manav Patel</span>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="sidebar"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Ic><Menu /></Ic>
        </button>
      </header>

      <aside className={`sidebar${menuOpen ? " open" : ""}`} id="sidebar">
        <div className="sidebar-inner">
          <div className="profile">
            <img src="/static/profile.jpg" alt="Portrait of Manav Patel" className="profile-pic" />
            <p className="profile-name">Manav Patel</p>
            <p className="profile-title">B.Sc Chemistry</p>
            <p className="profile-location">
              <Ic><MapPin /></Ic> Hamilton, Ontario, Canada
            </p>
          </div>

          <nav className="sidebar-nav" aria-label="Main navigation">
            {NAV.map(([id, label, Icon], i) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link${i === active ? " active" : ""}`}
                aria-current={i === active ? "true" : undefined}
                onClick={(e) => goTo(e, id)}
              >
                <Ic><Icon /></Ic> {label}
              </a>
            ))}
          </nav>

          <button type="button" className="btn btn-light sidebar-resume" onClick={() => openDoc("resume")}>
            <Ic><FileText /></Ic> View Resume
          </button>

          <div className="sidebar-social">
            <a href="https://www.linkedin.com/in/manav-patel-b616693b5/" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href="https://x.com/manavpatel9876" target="_blank" rel="noopener" title="X (Twitter)" aria-label="X"><XIcon /></a>
            <a href="https://www.facebook.com/manav.patel.14661261/" target="_blank" rel="noopener" title="Facebook" aria-label="Facebook"><FacebookIcon /></a>
            <a href="https://www.instagram.com/im_manav2800/" target="_blank" rel="noopener" title="Instagram" aria-label="Instagram"><InstagramIcon /></a>
          </div>
        </div>
      </aside>

      <main className="main">
        <section id="home" className="hero">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">Chemistry Professional &amp; Analyst</p>
            <h1 className="hero-title">Manav Patel</h1>
            <p className="hero-subtitle">B.Sc Chemistry &nbsp;|&nbsp; Environmental Technician &nbsp;|&nbsp; Licensed Pest Control Technician</p>
            <div className="hero-badges"><span>Structural Pest Control</span><span>Fumigation</span><span>Termite Management</span><span>IPM</span></div>
            <p className="hero-lead">Developing sustainable chemical solutions through advanced molecular research. Combining B.Sc. Chemistry expertise with Environmental and Pest Control training to deliver precise, data-driven and ecologically responsible management solutions.</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary" onClick={(e) => goTo(e, "contact")}>Get In Touch</a>
              <button type="button" className="btn btn-outline" onClick={() => openDoc("resume")}>View Resume</button>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <SectionHead kicker="Profile" title="About Me" />
            <div className="card about-card">
              <p>Dedicated professional with a solid foundation in laboratory procedures and modern chemical concepts. I specialize in translating raw data into actionable insights through precise quality control and rigorous research methodologies. Beyond the benchtop, I am a collaborative problem-solver focused on optimizing chemical workflows and troubleshooting complex technical bottlenecks. I am eager to leverage my technical proficiency in a dynamic environment to drive sustainable and innovative solutions for the chemical industry.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <SectionHead kicker="Expertise" title="Professional Technical Skills" />
            <div className="skills-grid">
              {SKILLS.map(([Icon, label]) => (
                <div className="skill-card" key={label}>
                  <Ic><Icon /></Ic>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="study" className="section">
          <div className="container">
            <SectionHead kicker="Background" title="Education & Certifications" />
            <div className="study-grid">
              <article className="card study-item">
                <span className="badge">Bachelor's Degree</span>
                <h3>B.Sc Chemistry</h3>
                <p className="meta">Hemchandracharya North Gujarat University, Gujarat, India<br />Mar – Jun 2020</p>
                <p className="verified">
                  <Ic><CircleCheck /></Ic>
                  <button type="button" className="link-btn" onClick={() => openDoc("wes")}>
                    Equivalent to a Bachelor's degree in Canada, verified by WES <Ic><ExternalLink /></Ic>
                  </button>
                </p>
                <p>Comprehensive study of organic, inorganic, physical and analytical chemistry with laboratory experience in synthetic chemistry and molecular analysis.</p>
                <Tags items={["Analytical Chemistry", "Organic Synthesis", "Molecular Research"]} />
              </article>

              <article className="card study-item">
                <span className="badge">Diploma</span>
                <h3>Environmental Technician</h3>
                <p className="meta">Mohawk College, Hamilton, ON<br />Jan 2023 – April 2024</p>
                <p>Technical expertise in water, soil and air quality monitoring through advanced sampling and chemical analysis, with a focus on environmental remediation and GIS mapping to manage contaminants and ensure regulatory compliance.</p>
                <Tags items={["Water & Wastewater Management", "Soil & Air Quality Monitoring", "GIS & GPS Mapping"]} />
              </article>

              <article className="card study-item">
                <span className="badge">Professional Certification</span>
                <h3>Pest Control Technician</h3>
                <p className="meta">Ontario Government Authority</p>
                <p>Integrated Pest Management (IPM), combining biochemical pesticide knowledge with biological research to control urban and industrial pests, with emphasis on precise chemical dosing, structural risk analysis and rigorous safety protocols. Extended with specialist Fumigation and Termite Management certifications &mdash; see <a href="#certifications" onClick={(e) => goTo(e, "certifications")}>Licences &amp; Certifications</a>.</p>
                <Tags items={["Integrated Pest Management", "Structural Pest Control", "Environmental Toxicology"]} />
              </article>
            </div>
          </div>
        </section>

        <section id="certifications" className="section section-alt">
          <div className="container">
            <SectionHead
              kicker="Credentials"
              title="Licences & Certifications"
              intro="Licensed to apply pesticides in Ontario, with specialist training in structural pest control, fumigation and termite management. All work follows the Ontario Pesticides Act, label directions and strict health, safety and environmental protocols."
            />
            <div className="cert-stack">
              {CERTS.map((c) => (
                <article className="card cert-card" key={c.title}>
                  <div className="cert-head">
                    <div className="cert-icon"><c.icon aria-hidden="true" /></div>
                    <div>
                      <span className="badge">{c.badge}</span>
                      <h3>{c.title}</h3>
                      <p className="cert-meta">{c.meta}</p>
                    </div>
                  </div>
                  <p className="cert-summary">{c.summary}</p>
                  <div className="cert-cols">
                    {[c.colA, c.colB].map(([h, items]) => (
                      <div key={h}>
                        <h4>{h}</h4>
                        <ul className="check-list">
                          {items.map((li) => (
                            <li key={li}>{li}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {c.tags && <Tags items={c.tags} className="cert-tags" />}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="training" className="section">
          <div className="container">
            <SectionHead kicker="Continuous Learning" title="Training, Projects & Knowledge" />
            <div className="training-grid">
              {TRAINING.map(([date, title, note]) => (
                <div className="training-item" key={title}>
                  <span className="t-date">{date}</span>
                  <h3>{title}</h3>
                  {note && <p>{note}</p>}
                </div>
              ))}
            </div>
            <h3 className="subhead">Regulatory &amp; Technical Knowledge</h3>
            <Tags items={KNOWLEDGE} className="competency-tags" />
          </div>
        </section>

        <section id="work" className="section section-alt">
          <div className="container">
            <SectionHead kicker="Career" title="Professional Experience" />
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-dot" />
                <div className="card">
                  <p className="date">Oct 2024 – Present</p>
                  <h3>Pest Control Technician</h3>
                  <p className="company">Orkin Canada</p>
                  <ul>
                    <li>Conducted inspections of residential and commercial sites to assess pest infestations.</li>
                    <li>Identified species and selected appropriate control treatments.</li>
                    <li>Applied pesticides and managed treatments following company protocols and safety standards.</li>
                    <li>Maintained detailed service reports and treatment logs.</li>
                    <li>Provided customers with guidance on prevention and sanitation practices.</li>
                    <li>Operated and serviced pest control equipment efficiently.</li>
                    <li>Adhered strictly to health, safety and environmental regulations.</li>
                  </ul>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-dot" />
                <div className="card">
                  <p className="date">Nov 2020 – Jul 2022</p>
                  <h3>Jr. Environmental Chemist</h3>
                  <p className="company">Yash Dyes &amp; Intermediates, Vapi, India</p>
                  <ul>
                    <li>Conducted environmental assays by gathering field samples and carrying out laboratory analyses.</li>
                    <li>Logged comprehensive procedural data and analytical results.</li>
                    <li>Calibrated and validated laboratory instruments to maintain measurement integrity.</li>
                    <li>Managed hazardous substances in compliance with safety protocols.</li>
                    <li>Worked cross-functionally with engineers, scientists and technicians to meet project objectives.</li>
                  </ul>
                  <p className="promo"><Ic><Trending /></Ic> Promoted to the ETP department after outstanding performance</p>
                  <ul>
                    <li>Monitored influent wastewater for pH, COD, BOD, TSS and other parameters.</li>
                    <li>Executed preventive and corrective maintenance on ETP systems (pumps, valves, dosing equipment).</li>
                    <li>Crafted and enacted emergency response plans to address ETP malfunctions.</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="reviews" className="section">
          <div className="container narrow">
            <SectionHead kicker="Feedback" title="Visitor Reviews" />
            <Reviews />
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container narrow">
            <SectionHead kicker="Let's Connect" title="Contact" />
            <div className="contact-grid">
              <a className="contact-card" href="mailto:manavpatel2800@gmail.com">
                <Ic><Mail /></Ic>
                <span className="contact-label">Email</span>
                <span className="contact-value">manavpatel2800@gmail.com</span>
              </a>
              <a className="contact-card" href="tel:+13658832800">
                <Ic><Phone /></Ic>
                <span className="contact-label">Phone</span>
                <span className="contact-value">(365) 883-2800</span>
              </a>
              <a className="contact-card" href="https://www.linkedin.com/in/manav-patel-b616693b5/" target="_blank" rel="noopener">
                <Ic><LinkedinIcon /></Ic>
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">Connect with me</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p className="footer-line">
            <span>&copy; 2026 Manav Patel (B.Sc Chemistry). All rights reserved.</span>
            <span className="footer-sep" aria-hidden="true">|</span>
            <Link className="footer-link" to="/privacy">Privacy Policy</Link>
          </p>
        </footer>
      </main>

      {doc && <DocViewer docKey={doc} onClose={closeDoc} />}
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
