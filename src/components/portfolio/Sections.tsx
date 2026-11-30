import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, BarChart3, Briefcase, Check, Compass, Copy, Download, FileText, GraduationCap, Instagram, Linkedin, Lightbulb, Mail, Phone, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import { about, business, contact, education, heroStrip, nav, profile, projects, skills, vision, type Project } from "@/content/portfolio";
import { Modal, Monogram, Placeholder, Reveal, SectionHeading } from "./primitives";

const btnPrimary = "inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-sm tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg";
const btnGhost = "inline-flex items-center gap-2 border border-foreground/20 px-7 py-3.5 text-sm tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent";
const container = "mx-auto max-w-7xl px-6 lg:px-10";

export function Hero() {
  const reduce = useReducedMotion();
  const up = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
  return (
    <section id="home" className="relative flex min-h-screen flex-col pt-28">
      <div className={`${container} grid flex-1 items-center gap-16 lg:grid-cols-[1.15fr_1fr]`}>
        <div>
          <motion.p {...up(0.1)} className="eyebrow">{profile.eyebrow}</motion.p>
          <motion.h1 {...up(0.2)} className="mt-6 font-display text-6xl leading-[1.02] text-foreground sm:text-7xl lg:text-8xl">
            Sneha<br />Malhotra<span className="text-accent">.</span>
          </motion.h1>
          <motion.p {...up(0.35)} className="mt-6 font-display text-2xl text-muted-foreground italic md:text-3xl">{profile.headline}</motion.p>
          <motion.p {...up(0.45)} className="mt-6 max-w-lg leading-relaxed text-muted-foreground">{profile.intro}</motion.p>
          <motion.div {...up(0.55)} className="mt-10 flex flex-wrap gap-4">
            <a href="#about" className={btnPrimary}>Explore My Journey <ArrowUpRight className="h-4 w-4" /></a>
            <a href="#resume" className={btnGhost}>View Resume</a>
          </motion.div>
          <motion.div {...up(0.65)} className="mt-10 flex items-center gap-5 text-muted-foreground">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent"><Linkedin className="h-5 w-5" strokeWidth={1.5} /></a>
            <a href={`mailto:${contact.email}`} aria-label="Email" className="transition-colors hover:text-accent"><Mail className="h-5 w-5" strokeWidth={1.5} /></a>
            <span className="h-px w-12 bg-border" />
          </motion.div>
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="absolute -top-5 -right-5 h-full w-full border border-accent/50" aria-hidden />
          <motion.div initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}>
          <div className="relative aspect-[4/5] border border-accent bg-card p-3">
            {profile.portrait ? (
              <img src={profile.portrait} alt="Portrait of Sneha Malhotra" className="h-full w-full object-cover" fetchPriority="high" />
            ) : (
              <Placeholder label="Portrait coming soon" className="h-full w-full" />
            )}
          </div>
          </motion.div>
          <motion.div initial={reduce ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.6 }} className="absolute -bottom-6 -left-6 border border-border bg-background px-5 py-3 shadow-sm">
            <p className="eyebrow !text-[0.6rem]">MBA · LPU</p>
            <p className="font-display text-sm text-foreground">Aspiring Finance Professional</p>
          </motion.div>
        </div>
      </div>
      <div className={`${container} mt-20 w-full`}>
        <div className="grid grid-cols-3 border-t border-border">
          {heroStrip.map((h, i) => (
            <div key={h.title} className={`py-8 ${i ? "border-l border-border pl-4 sm:pl-10" : ""}`}>
              <p className="font-display text-xl text-foreground sm:text-3xl">{h.title}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{h.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const icons = [BarChart3, Compass, Lightbulb];
  return (
    <section id="about" className="py-28 md:py-36">
      <div className={container}>
        <SectionHeading eyebrow="The person behind the profile" title="Driven by curiosity. Guided by ambition." />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal><p className="font-display text-2xl leading-snug text-foreground md:text-3xl">{about.paragraphs[0]}</p></Reveal>
          <Reveal delay={0.1} className="space-y-5 leading-relaxed text-muted-foreground">
            {about.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
        <div className="mt-20 grid border-t border-border md:grid-cols-3">
          {about.interests.map((it, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <Reveal key={it.title} delay={i * 0.1} className={`group py-10 md:px-8 ${i ? "border-t border-border md:border-t-0 md:border-l" : "md:pl-0"}`}>
                <Icon className="h-6 w-6 text-accent transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="mt-6 font-display text-xl text-foreground">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
                <span className="mt-6 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-20" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="bg-secondary py-28 md:py-36">
      <div className={container}>
        <SectionHeading eyebrow="Academic foundation" title="The journey of learning." />
        <div className="relative ml-3 md:ml-0">
          <motion.span className="absolute top-0 left-0 h-full w-px origin-top bg-accent md:left-[180px]" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.15} className="relative grid gap-4 pb-16 pl-10 last:pb-0 md:grid-cols-[180px_1fr] md:pl-0">
              <span className="absolute top-2 left-[-5px] h-2.5 w-2.5 rounded-full bg-accent md:left-[175px]" />
              <p className="font-display text-5xl text-accent/40 md:pr-10">0{i + 1}</p>
              <div className="md:pl-14">
                <div className="flex flex-wrap items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-accent" strokeWidth={1.25} />
                  <span className="border border-accent/50 px-3 py-1 text-[0.65rem] tracking-widest text-accent uppercase">{e.status}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-foreground md:text-3xl">{e.degree}</h3>
                <p className="mt-2 text-foreground">{e.school}</p>
                {e.institution && <p className="text-sm text-muted-foreground">{e.institution}</p>}
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{e.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="eyebrow mb-5">{title}</p>
      <ul className="space-y-3">
        {items.map((r) => (
          <li key={r} className="flex gap-3 text-sm text-muted-foreground"><span className="mt-2 h-px w-4 shrink-0 bg-accent" />{r}</li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  const [open, setOpen] = useState(false);
  return (
    <section id="experience" className="bg-warm py-28 md:py-36">
      <div className={container}>
        <SectionHeading eyebrow="Beyond the classroom" title="Turning passion into enterprise." />
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal className="grid grid-cols-3 gap-3">
            <div className="col-span-3 overflow-hidden">
              {business.images[0] ? <img src={business.images[0]} alt="Glam Nails" loading="lazy" className="h-[350px] w-full object-contain" /> : <Placeholder label="Glam Nails" className="aspect-[16/10]" />}
            </div>
            {[1, 2, 3].map((n) => business.images[n] ? <img key={n} src={business.images[n]} alt={`Glam Nails ${n}`} loading="lazy" className="aspect-square w-full object-cover" /> : <Placeholder key={n} label="Gallery" className="aspect-square" />)}
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 text-accent"><Briefcase className="h-5 w-5" strokeWidth={1.25} /><span className="eyebrow">{business.role}</span></div>
            <div className="mt-4 flex flex-wrap items-center gap-5">
  <h3 className="font-display text-5xl text-foreground">
    {business.name}
  </h3>

  <a
    href="https://www.instagram.com/glam_nails1716/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 border border-accent/50 px-4 py-2 text-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
  >
    <Instagram className="h-4 w-4" />
    Instagram
    <ArrowUpRight className="h-3.5 w-3.5" />
  </a>
</div>
            <p className="mt-6 leading-relaxed text-muted-foreground">{business.description}</p>
            <div className="mt-10 grid gap-10 border-t border-border pt-10 sm:grid-cols-2">
              <List title="Responsibilities" items={business.responsibilities.slice(0, 4)} />
              <List title="Learnings" items={business.learnings.slice(0, 4)} />
            </div>
            <button onClick={() => setOpen(true)} className={`${btnPrimary} mt-10`}>Explore Business <ArrowUpRight className="h-4 w-4" /></button>
          </Reveal>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} label="Glam Nails details">
        <p className="eyebrow">{business.role}</p>
        <h3 className="mt-3 font-display text-4xl text-foreground">{business.name}</h3>
        <p className="mt-6 leading-relaxed text-muted-foreground">{business.description}</p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          <List title="Key responsibilities" items={business.responsibilities} />
          <List title="Business learnings" items={business.learnings} />
        </div>
      </Modal>
    </section>
  );
}

function ProjectDetail({ p }: { p: Project }) {
  const block = (t: string, c?: string | string[]) => {
    if (!c || (Array.isArray(c) && !c.length)) return null;
    return (
      <div className="border-t border-border pt-6">
        <p className="eyebrow mb-3">{t}</p>
        {Array.isArray(c) ? <List title="" items={c} /> : <p className="leading-relaxed text-muted-foreground">{c}</p>}
      </div>
    );
  };
  return (
    <div>
      <p className="eyebrow">{p.category}</p>
      <h3 className="mt-3 font-display text-3xl text-foreground md:text-4xl">{p.title}</h3>
      <p className="mt-5 leading-relaxed text-muted-foreground">{p.summary}</p>
      <div className="mt-8 space-y-6">
        {block("Project overview", p.overview)}
        {block("Objectives", p.objectives)}
        {block("Role & responsibilities", p.role)}
        {block("Marketing approach", p.approach)}
        {block("Skills developed", p.skills)}
        {block("Key learnings", p.learnings)}
        {block("Outcomes", p.outcomes)}
        {p.images?.length ? <div className="grid grid-cols-2 gap-3">{p.images.map((s) => <img key={s} src={s} alt={p.title} loading="lazy" className="w-full object-cover" />)}</div> : null}
        {p.documents?.map((d) => <a key={d.href} href={d.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-accent hover:underline"><FileText className="h-4 w-4" />{d.label}</a>)}
      </div>
    </div>
  );
}

export function Projects() {
  const [sel, setSel] = useState<Project | null>(null);
  return (
    <section id="projects" className="py-28 md:py-36">
      <div className={container}>
        <SectionHeading eyebrow="Learning through experience" title="Ideas into action." />
        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <button onClick={() => setSel(p)} className="group grid w-full gap-8 border-y border-border py-10 text-left md:grid-cols-[120px_1fr_320px] md:items-center">
                <span className="font-display text-5xl text-accent/40">0{i + 1}</span>
                <div>
                  <p className="eyebrow">{p.category}</p>
                  <h3 className="mt-3 font-display text-2xl text-foreground transition-colors group-hover:text-accent md:text-3xl">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground">{p.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-foreground">View case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </div>
                <div className="overflow-hidden">
                  {p.image ? <img src={p.image} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <Placeholder label="Project image" className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.02]" />}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Modal open={!!sel} onClose={() => setSel(null)} label={sel?.title ?? "Project"}>{sel && <ProjectDetail p={sel} />}</Modal>
    </section>
  );
}

export function Skills() {
  const icons = [BarChart3, Users, Sparkles];
  return (
    <section id="skills" className="bg-secondary py-28 md:py-36">
      <div className={container}>
        <SectionHeading eyebrow="Professional toolkit" title="Skills that create value." />
        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {skills.map((g, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <Reveal key={g.group} delay={i * 0.1} className="bg-secondary p-8 md:p-10">
                <Icon className="h-5 w-5 text-accent" strokeWidth={1.25} />
                <h3 className="mt-5 font-display text-xl text-foreground">{g.group}</h3>
                <ul className="mt-6">
                  {g.items.map((s) => {
                    const [name, tag] = s.split(" — ");
                    return (
                      <li key={s} className="group flex items-center justify-between gap-3 border-t border-border py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                        <span className="transition-transform group-hover:translate-x-1">{name}</span>
                        {tag && <span className="text-[0.6rem] tracking-widest text-accent uppercase">{tag}</span>}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Vision() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-36">
      <span className="pointer-events-none absolute -top-10 right-0 font-display text-[16rem] leading-none text-accent/10 italic select-none" aria-hidden>“</span>
      <div className={container}>
        <SectionHeading eyebrow="Looking ahead" title="Building a future in finance." light />
        <Reveal><p className="max-w-3xl font-display text-2xl leading-relaxed text-navy-foreground/85 italic md:text-3xl">{vision.text}</p></Reveal>
        <div className="mt-16 flex flex-wrap gap-x-12 gap-y-4">
          {vision.interests.map((v, i) => (
            <Reveal key={v} delay={0.15 * i} className="flex items-center gap-4">
              <span className="h-px w-8 bg-accent" />
              <span className="text-sm tracking-[0.25em] uppercase">{v}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Resume() {
  const [view, setView] = useState(false);
  const pdf = profile.resumePdf;
  return (
    <section id="resume" className="py-28 md:py-36">
      <div className={`${container} text-center`}>
        <Reveal>
          <p className="eyebrow">Resume</p>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl text-foreground md:text-5xl">A closer look at my professional journey.</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button disabled={!pdf} onClick={() => setView(true)} className={`${btnPrimary} disabled:pointer-events-none disabled:opacity-40`}>View Resume <FileText className="h-4 w-4" /></button>
            {pdf ? <a href={pdf} download className={btnGhost}>Download Resume <Download className="h-4 w-4" /></a> : <button disabled className={`${btnGhost} opacity-40`}>Download Resume <Download className="h-4 w-4" /></button>}
          </div>
          {!pdf && <p className="mt-6 text-sm text-muted-foreground">The resume will be available here shortly.</p>}
        </Reveal>
      </div>
      {pdf && (
        <Modal open={view} onClose={() => setView(false)} label="Resume" wide>
          <iframe src={pdf} title="Resume" className="h-[75vh] w-full border border-border" />
        </Modal>
      )}
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="contact" className="bg-navy py-28 text-navy-foreground md:py-36">
      <div className={container}>
        <SectionHeading eyebrow="Let's connect" title="Great opportunities begin with a conversation." light />
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal><p className="max-w-md text-lg leading-relaxed text-navy-foreground/75">I'm open to meaningful professional connections, learning opportunities, and conversations related to finance, business, and entrepreneurship.</p></Reveal>
          <Reveal delay={0.1} className="space-y-px">
            <div className="flex items-center justify-between gap-4 border-t border-navy-foreground/15 py-5">
              <a href={`mailto:${contact.email}`} className="flex min-w-0 items-center gap-4 hover:text-accent"><Mail className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.25} /><span className="truncate">{contact.email}</span></a>
              <button onClick={copy} aria-label="Copy email" className="shrink-0 p-2 text-navy-foreground/60 hover:text-accent">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}</button>
            </div>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between border-t border-navy-foreground/15 py-5 hover:text-accent">
              <span className="flex items-center gap-4"><Linkedin className="h-5 w-5 text-accent" strokeWidth={1.25} />LinkedIn</span><ArrowUpRight className="h-4 w-4" />
            </a>
            {contact.showPhone && (
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 border-t border-navy-foreground/15 py-5 hover:text-accent"><Phone className="h-5 w-5 text-accent" strokeWidth={1.25} />{contact.phone}</a>
            )}
            <div className="flex flex-wrap gap-4 border-t border-navy-foreground/15 pt-8">
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-sm text-accent-foreground transition-transform hover:-translate-y-0.5">Email Me <ArrowUpRight className="h-4 w-4" /></a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-navy-foreground/30 px-7 py-3.5 text-sm hover:border-accent hover:text-accent">LinkedIn</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-navy-foreground/10 bg-navy py-12 text-navy-foreground">
      <div className={`${container} flex flex-col gap-8 md:flex-row md:items-center md:justify-between`}>
        <div className="flex items-center gap-4">
          <Monogram size={40} />
          <div>
            <p className="font-display">{profile.name}</p>
            <p className="text-xs text-navy-foreground/60">{profile.tagline}</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-foreground/60" aria-label="Footer">
          {nav.slice(1).map((n) => <a key={n.id} href={`#${n.id}`} className="hover:text-accent">{n.label}</a>)}
        </nav>
        <div className="flex items-center gap-6">
          <p className="text-xs text-navy-foreground/50">© {new Date().getFullYear()} {profile.name}</p>
          <a href="#home" aria-label="Back to top" className="border border-accent/60 p-2.5 text-accent transition-colors hover:bg-accent hover:text-accent-foreground"><ArrowUp className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}
