import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Award, ExternalLink, Mail, Moon, Sun } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import {
  personalInfo,
  projects,
  socialLinks,
  experiences,
  tools,
  goals,
  achievements,
  skills,
  certificates,
} from "./constants/data";

import face from "./assets/face.svg";
import { getSkillIcons, marqueeItems } from "./constants/icons";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function formatTime(timeZone) {
  return new Date().toLocaleTimeString("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  });
}

function useLocalTime(timeZone) {
  const [time, setTime] = useState(() => formatTime(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(timeZone)), 15000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

function useTypewriter(text, { speed = 85, delay = 500 } = {}) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    let i = 0;
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, speed, delay, reduceMotion]);

  const shown = reduceMotion ? text.length : Math.min(count, text.length);
  return { shown, done: shown >= text.length };
}

function useReveal() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return {};
  return {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -80px 0px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  };
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-accent"
      aria-hidden
    />
  );
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0f1923" : "#ece8e1");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable: theme just won't persist */
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return [theme, toggle];
}

function getProjectLink(url) {
  if (!url || url === "#") return null;
  const isRepo = url.includes("github.com");
  return {
    url,
    label: isRepo ? "Source code" : "Live site",
    Icon: isRepo ? FaGithub : ExternalLink,
  };
}

function Section({ id, title, children }) {
  const reveal = useReveal();
  return (
    <motion.section
      id={id}
      className="border-t border-line py-14 md:py-20"
      {...reveal}
    >
      <div className="grid gap-8 md:grid-cols-[15rem_1fr] md:gap-12">
        <h2 className="flex items-center gap-3 font-display text-4xl font-extrabold uppercase tracking-wide md:sticky md:top-24 md:self-start">
          <span
            className="h-8 w-1.5 shrink-0 -skew-x-12 bg-accent"
            aria-hidden
          />
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </motion.section>
  );
}

function Header({ theme, onToggleTheme }) {
  const isDark = theme === "dark";
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 font-display text-xl font-bold uppercase tracking-wide"
        >
          <span className="-skew-x-12 bg-accent px-2 py-0.5 text-on-accent">
            <span className="inline-block skew-x-12">ZA</span>
          </span>
          <span className="hidden sm:inline">{personalInfo.name}</span>
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-3 font-display text-base font-semibold uppercase tracking-wider text-muted sm:gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-accent-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center border border-line transition-colors hover:border-accent hover:text-accent-ink"
          >
            {isDark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const time = useLocalTime(personalInfo.timeZone);
  const [firstName] = personalInfo.name.split(" ");
  const { shown, done } = useTypewriter(personalInfo.name);
  const typed = personalInfo.name.slice(0, shown);
  const line1 = typed.slice(0, firstName.length);
  const line2 = typed.slice(firstName.length + 1);
  const cursorOnFirstLine = shown <= firstName.length;
  const cursor = (
    <span
      className={`ml-[0.05em] inline-block h-[0.72em] w-[0.07em] bg-accent ${
        done ? "animate-blink motion-reduce:animate-none" : ""
      }`}
      aria-hidden
    />
  );

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      variants={container}
      initial={reduceMotion ? false : "hidden"}
      animate="show"
      className="grid items-center gap-12 py-14 md:grid-cols-[1.45fr_1fr] md:py-24"
    >
      <div>
        <motion.p
          variants={item}
          className="cut inline-flex items-center gap-2 bg-surface px-4 py-1.5 font-display text-base font-semibold uppercase tracking-wider"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
          Open to work
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-[clamp(3.5rem,14vw,9.5rem)] font-extrabold uppercase leading-[0.85] tracking-tight"
        >
          <span className="sr-only">{personalInfo.name}</span>
          <span aria-hidden className="block">
            <span className="block min-h-[0.85em]">
              {line1}
              {cursorOnFirstLine && cursor}
            </span>
            <span className="block min-h-[0.85em]">
              {line2}
              {!cursorOnFirstLine && cursor}
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-widest text-accent-ink md:text-3xl"
        >
          <span className="h-0.5 w-10 bg-accent" aria-hidden />
          {personalInfo.role}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="cut bg-accent px-8 py-3 font-display text-lg font-bold uppercase tracking-wider text-on-accent transition-colors hover:bg-accent-hover"
          >
            See my projects
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="cut bg-fg px-8 py-3 font-display text-lg font-bold uppercase tracking-wider text-canvas transition-opacity hover:opacity-85"
          >
            Email me
          </a>
        </motion.div>

        <motion.p variants={item} className="mt-6 text-sm text-muted">
          Local time in the {personalInfo.location}:{" "}
          <span className="font-semibold text-fg tabular-nums">{time}</span>
        </motion.p>
      </div>

      <motion.div variants={item} className="relative mx-auto w-full max-w-sm">
        <div
          className="cut-lg absolute inset-0 translate-x-4 translate-y-4 bg-accent"
          aria-hidden
        />
        <span
          className="absolute -left-3 -top-3 z-10 h-7 w-7 border-l-2 border-t-2 border-fg"
          aria-hidden
        />
        <img
          src={face}
          alt={`Illustrated avatar of ${personalInfo.name}`}
          width="800"
          height="800"
          className="cut-lg relative aspect-square w-full object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {marqueeItems.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className="flex items-center gap-3 font-display text-xl font-bold uppercase tracking-wider text-muted"
        >
          <Icon size={24} className="text-accent-ink" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:hidden"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}

function Experience() {
  const timeline = [...experiences].reverse();

  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-10 border-l border-line pl-8">
        {timeline.map((exp) => (
          <li key={`${exp.company}-${exp.period}`} className="relative">
            <span
              className="absolute left-[calc(-2rem-6.5px)] top-2 h-3 w-3 rotate-45 bg-accent"
              aria-hidden
            />
            <p className="font-display text-lg font-bold tracking-widest text-accent-ink">
              {exp.period}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide">
              {exp.title}
            </h3>
            <p className="text-muted">{exp.company}</p>
            {exp.desc.trim() && (
              exp.desc.includes("\n") ? (
                <ul className="mt-3 max-w-[62ch] list-disc space-y-1 pl-5 leading-relaxed text-muted">
                  {exp.desc
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                </ul>
              ) : (
                <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">
                  {exp.desc}
                </p>
              )
            )}
          </li>
        ))}
      </ol>

      <dl className="mt-14 grid grid-cols-2 gap-px border border-line bg-line">
        {achievements.map((ach) => (
          <div key={ach.title} className="border-t-2 border-accent bg-surface p-5">
            <dd className="font-display text-4xl font-extrabold uppercase tracking-wide">
              {ach.value}
            </dd>
            <dt className="mt-1 text-sm font-semibold">{ach.title}</dt>
            <dd className="mt-1 text-xs leading-snug text-muted">{ach.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="border-t border-line">
        {projects.map((project) => {
          const link = getProjectLink(project.github);
          const Row = link ? "a" : "div";
          const rowProps = link
            ? { href: link.url, target: "_blank", rel: "noreferrer" }
            : {};

          return (
            <li key={project.title} className="border-b border-line">
              <Row
                {...rowProps}
                className="group -mx-4 grid gap-3 px-4 py-6 transition-colors hover:bg-surface hover:shadow-[inset_3px_0_0_var(--accent)] md:grid-cols-[1fr_auto] md:gap-8"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-accent-ink">
                    {project.tech}
                  </p>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-muted">
                    {project.desc}
                  </p>
                </div>
                {link ? (
                  <span className="inline-flex items-center gap-2 self-start text-sm font-semibold transition-colors group-hover:text-accent-ink">
                    <link.Icon size={16} aria-hidden />
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                ) : (
                  <span className="self-start text-sm text-muted">
                    No public link
                  </span>
                )}
              </Row>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-accent-ink">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="cut flex items-center gap-2 bg-surface px-4 py-2 text-sm font-medium"
                >
                  {getSkillIcons(skill).map((Icon, i) => (
                    <Icon
                      key={i}
                      size={16}
                      className="shrink-0 text-accent-ink"
                      aria-hidden
                    />
                  ))}
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-14 font-display text-xl font-bold uppercase tracking-wider text-accent-ink">
        Tools I work with
      </h3>
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
        {tools.map((tool) => {
          const [name, purpose] = tool.split(" – ");
          return (
            <li
              key={tool}
              className="flex items-baseline justify-between gap-4 border-b border-line py-3"
            >
              <span className="flex items-center gap-2.5 font-semibold">
                {getSkillIcons(name).map((Icon, i) => (
                  <Icon
                    key={i}
                    size={18}
                    className="shrink-0 text-accent-ink"
                    aria-hidden
                  />
                ))}
                {name}
              </span>
              <span className="text-sm text-muted">{purpose}</span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function Certificates() {
  return (
    <Section id="certificates" title="Certificates">
      <ul className="border-t border-line">
        {certificates.map((cert) => (
          <li
            key={cert}
            className="flex items-start gap-3 border-b border-line py-4"
          >
            <Award size={20} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden />
            {cert}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Goals() {
  return (
    <Section id="goals" title="Goals">
      <ul className="space-y-4">
        {goals.map((goal) => (
          <li key={goal} className="flex items-start gap-4 text-lg leading-snug">
            <span
              className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 bg-accent"
              aria-hidden
            />
            {goal}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Contact() {
  const reveal = useReveal();
  return (
    <motion.section
      id="contact"
      className="pb-16 pt-4 md:pb-24"
      {...reveal}
    >
      <div className="cut-lg bg-panel p-8 text-panel-fg md:p-14">
        <h2 className="max-w-[14ch] font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
          Let's build something meaningful
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-panel-muted">
          I'm always interested in connecting with people and exploring opportunities in CMS development, frontend development, and web technologies.
          Whether it's collaborating on a project, sharing ideas, or discussing new opportunities, I'd love to connect.
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="cut mt-8 inline-flex items-center gap-2 bg-panel-btn px-8 py-3 font-display text-lg font-bold tracking-wider text-panel-btn-fg transition-opacity hover:opacity-85"
        >
          <Mail size={18} aria-hidden />
          {personalInfo.email}
        </a>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-current/25 pt-6">
          {socialLinks.map((social) => (
            <li key={social.name}>
              <a
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wider underline-offset-4 hover:underline"
              >
                <social.icon size={18} aria-hidden />
                {social.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <div id="top" className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" className="mx-auto max-w-5xl px-5 md:px-8">
        <Hero />
        <Marquee />
        <Experience />
        <Projects />
        <Skills />
        <Certificates />
        <Goals />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {personalInfo.name}
      </footer>
    </div>
  );
}

export default App;
