"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Wrench
} from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { ParticleField } from "@/components/particle-field";
import { SectionHeading } from "@/components/section-heading";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  achievements,
  certifications,
  experience,
  leadership,
  navItems,
  projectFilters,
  projects,
  skillGroups,
  socialLinks,
  stats
} from "@/lib/site-data";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
};

function ContactForm() {
  const [status, setStatus] = useState("Send a message to start a conversation.");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:suhasdolly700@gmail.com?subject=${subject}&body=${body}`;
    setStatus("Your mail app is opening with the message prefilled.");
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-border/70 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-muted">
          <span>Name</span>
          <input
            required
            name="name"
            className="w-full rounded-2xl border border-border/70 bg-base/80 px-4 py-3 text-text outline-none transition focus:border-accent-blue"
          />
        </label>
        <label className="space-y-2 text-sm text-muted">
          <span>Email</span>
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-2xl border border-border/70 bg-base/80 px-4 py-3 text-text outline-none transition focus:border-accent-blue"
          />
        </label>
      </div>
      <label className="mt-5 block space-y-2 text-sm text-muted">
        <span>Message</span>
        <textarea
          required
          name="message"
          rows={6}
          className="w-full rounded-2xl border border-border/70 bg-base/80 px-4 py-3 text-text outline-none transition focus:border-accent-blue"
        />
      </label>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-blue px-5 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-2px]"
        >
          Send Message <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-sm text-muted">{status}</p>
      </div>
    </form>
  );
}

export function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-base text-text">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.16),transparent_28%)]" />
      <header className="sticky top-0 z-50 border-b border-border/60 bg-base/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <Link href="#home" className="font-display text-lg font-semibold tracking-[0.25em] text-text">
            M SUHAS
          </Link>
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted transition hover:text-text"
              >
                {item}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-white/5 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        {menuOpen ? (
          <div className="border-t border-border/60 px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-muted transition hover:text-text"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <section id="home" className="relative isolate">
        <div className="absolute inset-0">
          <div className="absolute inset-0 engineering-grid animate-pulsegrid opacity-50" />
          <ParticleField />
        </div>
        <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-4 py-2 text-sm text-accent-blue">
              <Sparkles className="h-4 w-4" />
              Premium Mechanical Engineering Portfolio
            </div>
            <h1 className="mt-8 font-display text-5xl font-semibold tracking-tight text-text sm:text-6xl lg:text-7xl">
              M SUHAS
            </h1>
            <p className="mt-5 max-w-3xl text-lg font-medium text-slate-200 sm:text-2xl">
              Mechanical Engineer | CAD Designer | Python Developer | Problem Solver
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
              Passionate Mechanical Engineering graduate with experience in fixture design,
              manufacturing process optimization, CAD modeling, and engineering automation.
              Skilled in Solid Edge, Fusion 360, ANSYS, CNC Programming, and Python
              development.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/resume/M-Suhas-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-2px]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/6 px-6 py-3 text-sm font-semibold text-text backdrop-blur transition hover:border-accent-orange"
              >
                Contact Me
              </Link>
              <Link
                href={socialLinks.linkedin}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/6 px-6 py-3 text-sm font-semibold text-text backdrop-blur transition hover:border-accent-blue"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </Link>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.12 }}>
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-panel-gradient p-1 shadow-glow">
                <div className="relative h-full min-h-[520px] overflow-hidden rounded-[1.8rem] border border-white/10 bg-panel/90 backdrop-blur-2xl">
                  <div className="absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent" />
                  <Image
                    src="/profile/suhas-hero.png"
                    alt="Professional portrait of M Suhas"
                    width={1024}
                    height={1536}
                    priority
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-20 p-6">
                    <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/45 p-5 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-display text-2xl text-white">M Suhas</p>
                          <p className="mt-1 text-sm text-slate-300">
                            Mechanical Engineer focused on practical design and optimization
                          </p>
                        </div>
                        <span className="rounded-full border border-accent-blue/30 bg-accent-blue/15 px-3 py-1 text-xs uppercase tracking-[0.24em] text-accent-blue">
                          Available
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="rounded-[2rem] border border-border/70 bg-panel-gradient p-1 shadow-glow">
                  <div className="rounded-[1.8rem] border border-white/10 bg-panel/90 p-6 backdrop-blur-2xl">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-accent-orange/40 bg-accent-orange/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-accent-orange">
                        Engineering Stack
                      </span>
                      <Wrench className="h-5 w-5 text-accent-blue" />
                    </div>
                    <div className="mt-6 space-y-4">
                      {[
                        ["Mechanical Design", "Fixture systems, CAD workflows, and manufacturable thinking."],
                        ["Automation", "Python-assisted analysis and engineering productivity."],
                        ["Optimization", "Production bottlenecks, workflow tuning, and output gains."]
                      ].map(([title, copy]) => (
                        <div key={title} className="rounded-3xl border border-white/10 bg-white/6 p-5">
                          <p className="font-display text-xl text-text">{title}</p>
                          <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
                      <div className="font-display text-3xl text-text">
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <p className="mt-1 text-sm text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <SectionHeading
            eyebrow="About"
            title="Engineering ideas into practical systems."
            description="I enjoy designing practical engineering solutions, optimizing manufacturing processes, and building innovative projects that combine mechanical design with software technologies."
          />
        </motion.div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div {...fadeUp} className="rounded-[2rem] border border-border/70 bg-white/6 p-8 backdrop-blur-xl">
            <div className="flex items-center gap-3 text-accent-blue">
              <GraduationCap className="h-5 w-5" />
              <span className="text-sm uppercase tracking-[0.28em]">Education</span>
            </div>
            <h3 className="mt-5 font-display text-3xl text-text">Mechanical Engineering Graduate</h3>
            <div className="mt-5 space-y-3 text-muted">
              <p>Government Engineering College Hassan</p>
              <p>VTU University</p>
              <p>CGPA: 6.8</p>
            </div>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2">
            {stats.map((stat) => (
              <motion.div key={stat.label} {...fadeUp}>
                <AnimatedCounter
                  value={stat.value}
                  label={stat.label}
                  suffix={stat.suffix}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <SectionHeading
            eyebrow="Skills"
            title="A balanced toolkit across design, production, and software."
            description="From CAD modeling and simulation to Python automation and creative execution, this stack is built for multidisciplinary engineering work."
          />
        </motion.div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              {...fadeUp}
              transition={{ duration: 0.6, delay: groupIndex * 0.08 }}
              className="rounded-[2rem] border border-border/70 bg-white/6 p-6 backdrop-blur-xl"
            >
              <h3 className="font-display text-2xl text-text">{group.title}</h3>
              <div className="mt-6 space-y-5">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-base">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-orange"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <SectionHeading
            eyebrow="Experience"
            title="Manufacturing exposure shaped by real shop-floor problems."
            description="Hands-on internship experience in fixture design, process support, and engineering analysis with a focus on practical production outcomes."
          />
        </motion.div>
        <motion.div {...fadeUp} className="mt-12 rounded-[2rem] border border-border/70 bg-white/6 p-8 backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-2 text-xs uppercase tracking-[0.28em] text-accent-blue">
                <BriefcaseBusiness className="h-4 w-4" />
                Timeline Highlight
              </div>
              <h3 className="mt-5 font-display text-3xl text-text">{experience.role}</h3>
              <p className="mt-2 text-lg text-slate-300">{experience.company}</p>
            </div>
            <div className="relative space-y-6 border-l border-border/70 pl-8">
              <div className="timeline-dot top-2" />
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-accent-orange">Responsibilities</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {experience.responsibilities.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border/70 bg-base/70 px-4 py-2 text-sm text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-accent-blue">Achievements</p>
                <div className="mt-4 space-y-3">
                  {experience.achievements.map((item) => (
                    <div key={item} className="flex gap-3">
                      <BadgeCheck className="mt-1 h-4 w-4 text-accent-blue" />
                      <p className="text-muted">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Project work that blends engineering logic with execution."
            description="Each project showcases mechanical thinking, practical fabrication, analysis, or software-led problem solving with strong presentation value for design and manufacturing roles."
          />
          <div className="flex flex-wrap gap-3">
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  filter === item
                    ? "bg-accent-blue text-slate-950"
                    : "border border-border/70 bg-white/6 text-muted"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>
        <div className="mt-12 grid gap-8">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="overflow-hidden rounded-[2rem] border border-border/70 bg-white/6 backdrop-blur-xl"
            >
              <div className="grid gap-8 p-6 lg:grid-cols-[0.95fr_1.05fr] lg:p-8">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-base/70">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      width={1200}
                      height={900}
                      className="h-auto w-full"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {project.images.slice(0, 3).map((image, imageIndex) => (
                      <div key={image} className="overflow-hidden rounded-2xl border border-white/10 bg-base/70">
                        <Image
                          src={image}
                          alt={`${project.title} gallery ${imageIndex + 1}`}
                          width={600}
                          height={420}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-accent-orange/40 bg-accent-orange/10 px-3 py-2 text-xs uppercase tracking-[0.28em] text-accent-orange">
                      {project.category}
                    </span>
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border/70 bg-base/70 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-text">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-muted">{project.description}</p>
                  <div className="mt-6 space-y-3">
                    {project.features.map((feature) => (
                      <div key={feature} className="flex gap-3">
                        <ArrowRight className="mt-1 h-4 w-4 text-accent-blue" />
                        <p className="text-slate-300">{feature}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 rounded-3xl border border-accent-blue/20 bg-accent-blue/10 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-accent-blue">Outcome</p>
                    <p className="mt-3 text-slate-200">{project.achievement}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div {...fadeUp} id="certifications">
            <SectionHeading
              eyebrow="Certifications"
              title="Learning signals that support the engineering profile."
              description="Certifications and participation history reflecting curiosity, technical growth, and exposure to innovation-focused environments."
            />
            <div className="mt-8 grid gap-4">
              {certifications.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-border/70 bg-white/6 p-5 text-slate-200 backdrop-blur-xl"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} id="leadership">
            <SectionHeading
              eyebrow="Leadership"
              title="Leadership experience beyond the classroom."
              description="Built through student coordination, sports representation, teamwork, and event management responsibilities."
            />
            <div className="mt-8 grid gap-4">
              {leadership.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-border/70 bg-white/6 p-5 backdrop-blur-xl"
                >
                  <h3 className="font-display text-2xl text-text">{item.title}</h3>
                  <p className="mt-2 text-accent-blue">{item.org}</p>
                  <p className="mt-3 text-muted">{item.focus}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <SectionHeading
            eyebrow="Achievements"
            title="Impact snapshots that recruiters can scan quickly."
            description="Key signals for design, manufacturing, and engineering teams evaluating hands-on contribution, initiative, and growth potential."
          />
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {achievements.map((item) => (
            <motion.div key={item.label} {...fadeUp}>
              <AnimatedCounter
                value={item.value}
                label={item.label}
                prefix={item.prefix}
                suffix={item.suffix}
              />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-24 sm:px-6 lg:grid-cols-3 lg:px-8">
        <motion.div {...fadeUp} className="rounded-[2rem] border border-border/70 bg-white/6 p-8 backdrop-blur-xl">
          <div className="flex items-center gap-3 text-accent-blue">
            <Github className="h-5 w-5" />
            <span className="text-sm uppercase tracking-[0.28em]">GitHub</span>
          </div>
          <h3 className="mt-5 font-display text-2xl text-text">Code-backed engineering workflows</h3>
          <p className="mt-4 text-muted">
            A dedicated GitHub section is ready for future repositories featuring Python tooling,
            CAD-related utilities, and engineering automation experiments.
          </p>
          <Link href={socialLinks.github} target="_blank" className="mt-6 inline-flex items-center gap-2 text-accent-blue">
            Add GitHub repositories <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
        <motion.div {...fadeUp} className="rounded-[2rem] border border-border/70 bg-white/6 p-8 backdrop-blur-xl">
          <h3 className="font-display text-2xl text-text">Testimonials</h3>
          <p className="mt-4 text-muted">
            Placeholder for future endorsements from faculty, mentors, internship supervisors, or
            collaborators.
          </p>
        </motion.div>
        <motion.div {...fadeUp} className="rounded-[2rem] border border-border/70 bg-white/6 p-8 backdrop-blur-xl">
          <h3 className="font-display text-2xl text-text">Blog</h3>
          <p className="mt-4 text-muted">
            Reserved space for future articles on CAD workflows, design thinking, manufacturing
            insights, and engineering automation experiments.
          </p>
        </motion.div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div {...fadeUp}>
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build useful engineering solutions."
              description="Open to opportunities across mechanical design, manufacturing engineering, CAD, and automation-focused roles."
            />
            <div className="mt-8 space-y-4 rounded-[2rem] border border-border/70 bg-white/6 p-6 backdrop-blur-xl">
              <div className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 text-accent-blue" />
                <Link href={socialLinks.email} className="text-muted hover:text-text">
                  suhasdolly700@gmail.com
                </Link>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 text-accent-orange" />
                <Link href={socialLinks.phone} className="text-muted hover:text-text">
                  +91 8183897135
                </Link>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 text-accent-blue" />
                <p className="text-muted">Hassan, Karnataka</p>
              </div>
              <div className="flex gap-3">
                <Linkedin className="mt-1 h-5 w-5 text-accent-orange" />
                <Link href={socialLinks.linkedin} target="_blank" className="text-muted hover:text-text">
                  LinkedIn Profile
                </Link>
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <ContactForm />
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border/60 px-5 py-8 text-center text-sm text-muted">
        Built for premium engineering applications across NVIDIA, Bosch, Mercedes-Benz, Tata
        Technologies, Mahindra, and advanced manufacturing roles.
      </footer>
    </main>
  );
}
