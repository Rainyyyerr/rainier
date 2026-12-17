"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Tour", href: "#education-tour" },
];

const tourImages = Array.from({ length: 12 }, (_, index) => ({
  src: `/images/portfolio/RA${index + 1}.jpg`,
  alt: `Rainier Adlawan at educational tour, photo ${index + 1}`,
}));

const skills = [
  { name: "HTML & CSS", detail: "Semantic, responsive interfaces" },
  { name: "JavaScript", detail: "Interactive web experiences" },
  { name: "React / Next.js", detail: "Component-based applications" },
  { name: "UI / UX", detail: "Clear, usable visual systems" },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 15.1A8.5 8.5 0 0 1 8.9 4a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.8 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.7v3h2.7v8h3.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="icon-dot" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5A9.5 9.5 0 0 0 9 20.9c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.2-1.5-1.2-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.2-.3-4.6-1.1-4.6-4.9a3.8 3.8 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7a3.8 3.8 0 0 1 1 2.7c0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />
    </svg>
  );
}

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/rainier.adlawan.2024",
    icon: <FacebookIcon />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rainyyyer/",
    icon: <InstagramIcon />,
  },
  {
    label: "GitHub",
    href: "https://github.com/Rainyyyerr",
    icon: <GitHubIcon />,
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeSection, setActiveSection] = useState("home");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [idPosition, setIdPosition] = useState({ x: 0, y: 0, rotation: 0 });
  const heroRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const idDrag = useRef({
    active: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const preferred =
      saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = preferred;
    const frame = window.requestAnimationFrame(() => setTheme(preferred));

    const elements = document.querySelectorAll("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px" },
    );
    elements.forEach((element) => revealObserver.observe(element));

    const updateActiveSection = () => {
      let current = "home";
      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && section.getBoundingClientRect().top <= 180) {
          current = item.href.slice(1);
        }
      });
      setActiveSection(current);
      if (progressRef.current) {
        const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    const updateHeroPointer = (event: PointerEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      heroRef.current.style.setProperty("--pointer-x", `${x * 18}px`);
      heroRef.current.style.setProperty("--pointer-y", `${y * 18}px`);
    };
    window.addEventListener("pointermove", updateHeroPointer, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      revealObserver.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("pointermove", updateHeroPointer);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  const startIdDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    idDrag.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      originX: idPosition.x,
      originY: idPosition.y,
    };
  };

  const moveIdDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!idDrag.current.active) return;
    const x = Math.max(-36, Math.min(36, idDrag.current.originX + event.clientX - idDrag.current.startX));
    const y = Math.max(-24, Math.min(24, idDrag.current.originY + event.clientY - idDrag.current.startY));
    setIdPosition({
      x,
      y,
      rotation: Math.max(-7, Math.min(7, x * 0.14)),
    });
  };

  const endIdDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!idDrag.current.active) return;
    idDrag.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <div className="scroll-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
        <a className="brand" href="#home" aria-label="Go to top">
          <span className="brand-mark">RA</span>
          <span className="brand-name">Rainier Adlawan</span>
        </a>

        <div className="header-right">
          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={activeSection === item.href.slice(1) ? "nav-active" : ""}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-contact" href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span className="sun-icon"><SunIcon /></span>
            <span className="moon-icon"><MoonIcon /></span>
          </button>

          <button
            className={menuOpen ? "menu-button menu-open-icon" : "menu-button"}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Portfolio / 2026</p>
            <h1>
              Hi, I&apos;m
              <br />
              <strong>Rainier Adlawan.</strong>
            </h1>
            <p className="hero-role">Third-year student &amp; aspiring web developer</p>
            <p className="hero-description">
              I build clean, responsive digital experiences and turn ideas into
              thoughtful interfaces with code and purposeful design.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-text" href="#education-tour">
                View educational tour
              </a>
            </div>
          </div>

          <div className="hero-portrait" aria-label="Profile portrait">
            <div className="lanyard" aria-hidden="true">
              <span />
            </div>
            <div
              className="portrait-frame"
              role="button"
              tabIndex={0}
              aria-label="Drag the profile ID card"
              onPointerDown={startIdDrag}
              onPointerMove={moveIdDrag}
              onPointerUp={endIdDrag}
              onPointerCancel={endIdDrag}
              onKeyDown={(event) => {
                if (event.key === "Escape" || event.key === "0") {
                  setIdPosition({ x: 0, y: 0, rotation: 0 });
                }
              }}
              style={{
                transform: `translate(${idPosition.x}px, ${idPosition.y}px) rotate(${idPosition.rotation}deg)`,
                "--card-swing": `${idPosition.rotation * 0.6}deg`,
              } as CSSProperties}
            >
              <div className="portrait-placeholder">
                <span>RA</span>
                <small>Profile photograph</small>
              </div>
              <Image
                src="/images/portfolio/profile12.jpg"
                alt="Rainier Adlawan"
                fill
                priority
                sizes="(max-width: 860px) 86vw, 36vw"
                onError={(event) => { event.currentTarget.style.display = "none"; }}
              />
              <div className="portrait-nameplate">
                <span className="nameplate-line" />
                <strong>Rainier Adlawan</strong>
              </div>
            </div>
            <div className="portrait-meta">
              <span>Based in the Philippines</span>
              <span>Open to opportunities</span>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
          <span>Scroll</span>
          <i />
        </a>
      </section>

      <section className="section about" id="about" data-reveal>
        <div className="section-label">01 / About</div>
        <div className="about-grid">
          <h2>I&apos;m a third-year student learning to build with purpose.</h2>
          <div className="about-content">
            <p>
              I am an aspiring web developer with a growing interest in creating
              accessible, reliable, and visually considered digital experiences.
              My approach combines curiosity with steady practice: understand the
              problem, refine the structure, and pay attention to the details.
            </p>
            <p>
              Through coursework and hands-on projects, I continue to develop my
              skills in front-end development and interface design. I value clear
              communication, thoughtful collaboration, and work that makes useful
              ideas easier for people to experience.
            </p>
            <a className="inline-link" href="#skills">
              Discover my skills <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="section skills" id="skills" data-reveal>
        <div className="section-heading">
          <div className="section-label">02 / Skills</div>
          <h2>Tools I work with.</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article
              className="skill-card"
              key={skill.name}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{skill.name}</h3>
              <p>{skill.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects" id="projects" data-reveal>
        <div className="section-heading">
          <div className="section-label">03 / Work</div>
          <h2>Selected projects.</h2>
        </div>
        <div className="project-empty">
          <div className="project-empty-number">00</div>
          <div>
            <p className="project-status">In progress</p>
            <h3>My project collection is coming soon.</h3>
            <p>I am building and refining my work. This section will feature completed projects and case studies.</p>
          </div>
          <a className="circle-link" href="#contact" aria-label="Go to contact section">
            <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="section tour" id="education-tour" data-reveal>
        <div className="tour-heading">
          <div>
            <div className="section-label">04 / Experience</div>
            <h2>Educational tour.</h2>
          </div>
          <p>
            A visual record of learning beyond the classroom, from shared
            moments to new industry perspectives.
          </p>
        </div>

        <div className="certificate">
          <div className="certificate-copy">
            <div className="section-label">Certificate</div>
            <h3>Educational tour recognition</h3>
            <p>
              Recognition earned through participation and engagement throughout
              the educational tour.
            </p>
          </div>
          <button
            type="button"
            className="certificate-image"
            onClick={() => setSelectedImage("/images/portfolio/certificate1.jpg")}
            aria-label="Open educational tour certificate"
          >
            <span>Certificate of Participation</span>
            <Image
              src="/images/portfolio/certificate1.jpg"
              alt="Educational tour certificate"
              fill
              sizes="(max-width: 860px) 90vw, 42vw"
              onError={(event) => { event.currentTarget.style.display = "none"; }}
            />
          </button>
        </div>

        <div className="tour-grid">
          {tourImages.map((image, index) => (
            <button
              type="button"
              className={`tour-card ${index === 0 ? "tour-featured" : ""}`}
              key={image.src}
              style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
              onClick={() => setSelectedImage(image.src)}
              aria-label={`Open ${image.alt}`}
            >
              <div className="tour-image">
                <span className="tour-placeholder">RA {String(index + 1).padStart(2, "0")}</span>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={index === 0 ? "(max-width: 860px) 100vw, 50vw" : "(max-width: 860px) 50vw, 25vw"}
                  onError={(event) => { event.currentTarget.style.display = "none"; }}
                />
              </div>
              <span className="tour-caption">Moment {String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact" data-reveal>
        <div className="section-label">05 / Contact</div>
        <div className="contact-grid">
          <h2>Let&apos;s create something worthwhile.</h2>
          <div>
            <p>
              Interested in working together or learning more about my experience?
              Connect with me through one of my social profiles.
            </p>
            <div className="social-links">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#home">
          <span className="brand-mark">RA</span>
          <span className="brand-name">Rainier Adlawan</span>
        </a>
        <p>© 2026 Rainier Adlawan</p>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </footer>

      {selectedImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
          <button type="button" onClick={() => setSelectedImage(null)} aria-label="Close preview">
            ×
          </button>
          <div className="lightbox-image">
            <Image src={selectedImage} alt="Selected portfolio image" fill sizes="92vw" />
          </div>
        </div>
      )}
    </main>
  );
}
