import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  FaArrowDown,
  FaArrowRight,
  FaBookOpen,
  FaBriefcase,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
  FaUserTie,
} from "react-icons/fa";
import profile from "./assets/profile.jpeg";
import resume from "./assets/resume.pdf";

gsap.registerPlugin(ScrollTrigger);

const solarVideo = "/videos/solar.mp4";

const navItems = [
  { label: "Work", href: "#work", Icon: FaBriefcase },
  { label: "Story", href: "#story", Icon: FaBookOpen },
  { label: "Experience", href: "#experience", Icon: FaUserTie },
  { label: "Resume", href: "#resume", Icon: FaFileAlt },
  { label: "Contact", href: "#contact", Icon: FaPaperPlane },
];

const projects = [
  {
    title: "3D Solar System Simulation",
    eyebrow: "Immersive learning",
    problem: "Students need a visual way to understand orbital movement, speed, and scale.",
    outcome: "Built a performant interactive simulation with motion, depth, and clear planetary hierarchy.",
    tech: ["React", "Three.js", "JavaScript", "CSS"],
    media: "video",
    accent: "#0f766e",
    github: "https://github.com/Premsah12",
  },
  {
    title: "Real-Time Chat Application",
    eyebrow: "Communication system",
    problem: "Messaging should feel instant while keeping users oriented across active conversations.",
    outcome: "Designed a realtime interface with authentication-ready flows and clean message state.",
    tech: ["React", "Node.js", "Express", "Socket.io"],
    media: "chat",
    accent: "#2563eb",
    github: "https://github.com/Premsah12",
  },
  {
    title: "Online Voting System",
    eyebrow: "Trust and clarity",
    problem: "Voting flows need confidence, validation, and a simple path from identity to confirmation.",
    outcome: "Created a secure-feeling decision flow with clear eligibility, audit, and result states.",
    tech: ["JavaScript", "Node.js", "MongoDB", "REST"],
    media: "vote",
    accent: "#7c3aed",
    github: "https://github.com/Premsah12",
  },
  {
    title: "Job Portal System",
    eyebrow: "Recruiting workflow",
    problem: "Candidates and employers need fast search, clean listings, and low-friction application paths.",
    outcome: "Built a structured portal experience with role-aware screens and reusable listing patterns.",
    tech: ["React", "Express", "MySQL", "Tailwind"],
    media: "jobs",
    accent: "#db2777",
    github: "https://github.com/Premsah12",
  },
  {
    title: "AI in Retail Prediction",
    eyebrow: "Forecasting intelligence",
    problem: "Retail teams need sharper demand signals to reduce guesswork in inventory planning.",
    outcome: "Explored prediction workflows that transform raw retail patterns into practical decisions.",
    tech: ["Python", "Machine Learning", "Data Analysis", "UI"],
    media: "ai",
    accent: "#ea580c",
    github: "https://github.com/Premsah12",
  },
  {
    title: "Portfolio Website",
    eyebrow: "Personal brand system",
    problem: "A developer portfolio should communicate craft, trust, speed, and personality immediately.",
    outcome: "Created a responsive narrative portfolio with cinematic scroll and recruiter-friendly content.",
    tech: ["React", "Vite", "GSAP", "Framer Motion"],
    media: "portfolio",
    accent: "#111827",
    github: "https://github.com/Premsah12",
  },
];

const skills = [
  "React",
  "Vite",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Java",
  "Git",
  "REST APIs",
  "UI Engineering",
];

function MagneticButton({ children, href, className = "", download, target, variant = "dark" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 18, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 160, damping: 18, mass: 0.2 });

  const move = (event) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.28);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={target}
      rel={target ? "noreferrer" : undefined}
      style={{ x: springX, y: springY }}
      onMouseMove={move}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`magnetic ${variant === "dark" ? "magnetic-dark" : "magnetic-light"} ${className}`}
    >
      {children}
    </motion.a>
  );
}

function Loader({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="loader-mark">PREM</div>
      <motion.div
        className="loader-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      />
      <span>Full Stack Developer</span>
    </motion.div>
  );
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const quickDotX = gsap.quickTo(dot.current, "x", { duration: 0.16, ease: "power3" });
    const quickDotY = gsap.quickTo(dot.current, "y", { duration: 0.16, ease: "power3" });
    const quickRingX = gsap.quickTo(ring.current, "x", { duration: 0.42, ease: "power3" });
    const quickRingY = gsap.quickTo(ring.current, "y", { duration: 0.42, ease: "power3" });

    const onMove = (event) => {
      quickDotX(event.clientX);
      quickDotY(event.clientY);
      quickRingX(event.clientX);
      quickRingY(event.clientY);
    };
    const onEnter = () => document.body.classList.add("cursor-active");
    const onLeave = () => document.body.classList.remove("cursor-active");

    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button, .project-card").forEach((item) => {
      item.addEventListener("mouseenter", onEnter);
      item.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.querySelectorAll("a, button, .project-card").forEach((item) => {
        item.removeEventListener("mouseenter", onEnter);
        item.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </>
  );
}

function DockItem({ item, mouseX, distance = 220, baseItemSize = 64, magnification = 82 }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const mouseDistance = useTransform(mouseX, (value) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseItemSize };
    return value - rect.x - rect.width / 2;
  });
  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize],
  );
  const size = useSpring(targetSize, { mass: 0.12, stiffness: 170, damping: 15 });
  const Icon = item.Icon;

  return (
    <motion.a
      ref={ref}
      href={item.href}
      className="dock-item"
      style={{ width: size, height: size }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={item.label}
    >
      <Icon />
      <AnimatePresence>
        {hovered && (
          <motion.span
            className="dock-label"
            initial={{ opacity: 0, y: 2, x: "-50%" }}
            animate={{ opacity: 1, y: -10, x: "-50%" }}
            exit={{ opacity: 0, y: 2, x: "-50%" }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="tooltip"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

function Navbar() {
  const mouseX = useMotionValue(Infinity);

  return (
    <header className="site-nav">
      <nav
        className="dock-panel"
        aria-label="Primary navigation"
        onMouseMove={(event) => mouseX.set(event.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {navItems.map((item) => (
          <DockItem key={item.label} item={item} mouseX={mouseX} />
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="hero section-panel">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ y: 70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div className="availability">
            <span />
            India. Open to full-time, freelance, and collaborations.
          </div>
          <h1 className="hero-title">
            <span>PREM</span>
            <span>KUMAR</span>
            <span>SAH</span>
          </h1>
          <div className="hero-bottom">
            <p>Building digital experiences that blend creativity and code.</p>
            <div className="hero-actions">
              <MagneticButton href="#work">
                View Work <FaArrowRight />
              </MagneticButton>
              <MagneticButton href={resume} variant="light">
                Resume <FaDownload />
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="portrait-stage"
          initial={{ clipPath: "inset(28% 18% 26% 18%)", y: 60, opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
        >
          <div className="portrait-frame">
            <img src={profile} alt="Prem Kumar Sah" />
          </div>
          <div className="portrait-caption">
            <span>Full Stack Developer Intern</span>
            <strong>Mindpik Technologies Pvt Ltd</strong>
          </div>
        </motion.div>
      </div>
      <a href="#work" className="scroll-cue" aria-label="Scroll to projects">
        <span>Scroll</span>
        <FaArrowDown />
      </a>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="story section-panel">
      <div className="section-kicker">Story</div>
      <div className="story-layout">
        <h2 className="headline">
          From computer science graduate to product-minded builder.
        </h2>
        <div className="story-copy">
          <p>
            I graduated with a B.Tech in Computer Science in 2026 and kept the
            student mindset: learn quickly, ship carefully, and make every
            interface easier to trust.
          </p>
          <p>
            At Mindpik Technologies Pvt Ltd, I work across frontend and backend
            layers, turning ideas into responsive products with thoughtful
            structure, clean APIs, and polished user flows.
          </p>
          <p>
            Discipline from athletics shows up in my work: repetition, stamina,
            calm under pressure, and the habit of improving one detail at a time.
          </p>
        </div>
      </div>
      <div className="values-strip">
        {["Product thinking", "Clean systems", "Fast learning", "Reliable delivery"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

function VisualMock({ type, accent }) {
  return (
    <div className={`mock mock-${type}`} style={{ "--accent": accent }}>
      {type === "video" ? (
        <video autoPlay muted loop playsInline preload="metadata">
          <source src={solarVideo} type="video/mp4" />
        </video>
      ) : (
        <>
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-content">
            <div className="mock-sidebar" />
            <div className="mock-main">
              <i />
              <i />
              <i />
              <b />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card");
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 120, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: "top 38%",
              scrub: 0.8,
            },
          },
        );

        if (index < cards.length - 1) {
          gsap.to(card, {
            scale: 0.92,
            opacity: 0.42,
            filter: "blur(2px)",
            scrollTrigger: {
              trigger: cards[index + 1],
              start: "top 78%",
              end: "top 28%",
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="projects section-panel">
      <div className="projects-intro">
        <div className="section-kicker">Selected work</div>
        <h2 className="headline">Case-study style projects with practical outcomes.</h2>
      </div>
      <div className="project-stack">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{project.eyebrow}</p>
            </div>
            <div className="project-copy">
              <h3>{project.title}</h3>
              <p>{project.problem}</p>
              <strong>{project.outcome}</strong>
              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <FaGithub /> Source
                </a>
                <a href="#contact">
                  <FaExternalLinkAlt /> Discuss build
                </a>
              </div>
            </div>
            <VisualMock type={project.media} accent={project.accent} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="experience section-panel">
      <div className="section-kicker">Experience</div>
      <div className="experience-card">
        <div>
          <span className="role-date">May 2026 - Present</span>
          <h2>Full Stack Developer Intern</h2>
          <p>Mindpik Technologies Pvt Ltd</p>
        </div>
        <div className="impact-grid">
          {[
            "Building responsive product interfaces with React and Tailwind CSS.",
            "Developing backend flows, APIs, integrations, and data-backed features.",
            "Improving UI performance, accessibility, and maintainable component structure.",
            "Collaborating across requirements, implementation, testing, and iteration.",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
      <div className="skills-marquee" aria-label="Technology skills">
        <div>
          {[...skills, ...skills].map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="resume-section section-panel">
      <div className="resume-copy">
        <div className="section-kicker">Resume</div>
        <h2 className="headline">A recruiter-friendly view, one click away.</h2>
        <p>
          Preview the resume inline or download a copy for hiring, freelance,
          and collaboration conversations.
        </p>
        <div className="hero-actions">
          <MagneticButton href={resume} target="_blank">
            Preview <FaExternalLinkAlt />
          </MagneticButton>
          <MagneticButton href={resume} download variant="light">
            Download <FaDownload />
          </MagneticButton>
        </div>
      </div>
      <div className="resume-preview">
        <iframe src={`${resume}#toolbar=0&navpanes=0`} title="Prem Kumar Sah resume preview" />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact section-panel">
      <div className="contact-shell">
        <span>Available for full-time roles, freelance projects, and collaborations.</span>
        <h2>Let us build something precise, fast, and memorable.</h2>
        <div className="contact-actions">
          <MagneticButton href="mailto:prem74884@gmail.com">
            prem74884@gmail.com <FaEnvelope />
          </MagneticButton>
          <a href="https://github.com/Premsah12" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/prem-kumar-sah-9a416a303/" target="_blank" rel="noreferrer">
            <FaLinkedinIn /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.utils.toArray(".section-panel").forEach((section) => {
        gsap.fromTo(
          section.querySelectorAll(".section-kicker, .headline, .story-copy p, .experience-card, .resume-copy p"),
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
            },
          },
        );
      });

      gsap.to(".portrait-frame img", {
        yPercent: -9,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      context.revert();
      lenis.destroy();
    };
  }, [loading]);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
      window.dataLayer.push(arguments);
    };
  }, []);

  if (loading) {
    return <Loader onDone={() => setLoading(false)} />;
  }

  return (
    <>
      <Helmet>
        <title>Prem Kumar Sah | Full Stack Developer</title>
        <meta
          name="description"
          content="Portfolio of Prem Kumar Sah, a Full Stack Developer in India building polished web applications with React, Node.js, and modern product engineering."
        />
        <meta name="author" content="Prem Kumar Sah" />
        <meta property="og:title" content="Prem Kumar Sah | Full Stack Developer" />
        <meta property="og:description" content="Premium portfolio and selected work by Prem Kumar Sah." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" />
        <script>
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');`}
        </script>
      </Helmet>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Story />
        <Experience />
        <Resume />
        <Contact />
      </main>
      <footer className="footer">
        <span>Prem Kumar Sah</span>
        <span>Full Stack Developer. India.</span>
      </footer>
    </>
  );
}

export default App;
