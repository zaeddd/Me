import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Award, ExternalLink, Mail } from "lucide-react";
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

import pp from "./assets/pp.jpg";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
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
  return (
    <section id={id} className="border-t border-line py-14 md:py-20">
      <div className="grid gap-8 md:grid-cols-[12rem_1fr] md:gap-12">
        <h2 className="font-display text-3xl font-bold tracking-tight md:sticky md:top-24 md:self-start md:text-4xl">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-lg font-bold">
          <span className="sm:hidden">ZA</span>
          <span className="hidden sm:inline">{personalInfo.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-4 text-sm font-medium text-mist sm:gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-cobalt"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const time = useLocalTime(personalInfo.timeZone);
  const [firstName, ...rest] = personalInfo.name.split(" ");
  const lastName = rest.join(" ");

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
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
          Open to work
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-[clamp(3.25rem,11vw,7.5rem)] font-extrabold leading-[0.92] tracking-tighter"
        >
          {firstName}
          <br />
          {lastName}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 font-display text-xl font-semibold text-cobalt md:text-2xl"
        >
          {personalInfo.role}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-4 max-w-[58ch] text-lg leading-relaxed text-mist"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-cobalt px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-deep"
          >
            See my projects
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="rounded-full border border-ink px-6 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
          >
            Email me
          </a>
        </motion.div>

        <motion.p variants={item} className="mt-6 text-sm text-mist">
          Local time in the {personalInfo.location}:{" "}
          <span className="font-semibold text-ink tabular-nums">{time}</span>
        </motion.p>
      </div>

      <motion.div variants={item} className="relative mx-auto w-full max-w-sm">
        <div
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] border-2 border-ink"
          aria-hidden
        />
        <img
          src={pp}
          alt={`Illustrated portrait of ${personalInfo.name}`}
          width="800"
          height="800"
          className="relative aspect-square w-full rounded-[2.5rem] object-cover"
        />
      </motion.div>
    </motion.div>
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
                className="group -mx-4 grid gap-3 rounded-xl px-4 py-6 transition-colors hover:bg-surface md:grid-cols-[1fr_auto] md:gap-8"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cobalt">
                    {project.tech}
                  </p>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-mist">
                    {project.desc}
                  </p>
                </div>
                {link ? (
                  <span className="inline-flex items-center gap-2 self-start text-sm font-semibold transition-colors group-hover:text-cobalt">
                    <link.Icon size={16} aria-hidden />
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                ) : (
                  <span className="self-start text-sm text-mist">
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

function Experience() {
  const timeline = [...experiences].reverse();

  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-10 border-l border-line pl-8">
        {timeline.map((exp) => (
          <li key={`${exp.company}-${exp.period}`} className="relative">
            <span
              className="absolute left-[calc(-2rem-6.5px)] top-2 h-3 w-3 rounded-full border-2 border-cobalt bg-paper"
              aria-hidden
            />
            <p className="font-display text-sm font-semibold text-cobalt">
              {exp.period}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold">
              {exp.title}
            </h3>
            <p className="text-mist">{exp.company}</p>
            {exp.desc.trim() && (
              <p className="mt-3 max-w-[62ch] leading-relaxed text-mist">
                {exp.desc}
              </p>
            )}
          </li>
        ))}
      </ol>

      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
        {achievements.map((ach) => (
          <div key={ach.title} className="bg-surface p-5">
            <dd className="font-display text-3xl font-bold tracking-tight">
              {ach.value}
            </dd>
            <dt className="mt-1 text-sm font-semibold">{ach.title}</dt>
            <dd className="mt-1 text-xs leading-snug text-mist">{ach.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="font-display text-lg font-semibold">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-14 font-display text-lg font-semibold">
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
              <span className="font-semibold">{name}</span>
              <span className="text-sm text-mist">{purpose}</span>
            </li>
          );
        })}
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
              className="mt-2 h-2.5 w-2.5 shrink-0 rounded-sm bg-ember"
              aria-hidden
            />
            {goal}
          </li>
        ))}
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
            <Award size={20} className="mt-0.5 shrink-0 text-cobalt" aria-hidden />
            {cert}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pb-16 pt-4 md:pb-24">
      <div className="rounded-[2rem] bg-ink p-8 text-white md:p-14">
        <h2 className="max-w-[16ch] font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">
          Looking for a web developer?
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/70">
          I’m open to frontend and web developer roles, and happy to talk about
          collaborations. Send me a message and I’ll reply as soon as I can.
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ember"
        >
          <Mail size={18} aria-hidden />
          {personalInfo.email}
        </a>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6">
          {socialLinks.map((social) => (
            <li key={social.name}>
              <a
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                <social.icon size={18} aria-hidden />
                {social.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function App() {
  return (
    <div id="top" className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="mx-auto max-w-5xl px-5 md:px-8">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Goals />
        <Certificates />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-mist">
        © {new Date().getFullYear()} {personalInfo.name}
      </footer>
    </div>
  );
}

export default App;
