import { useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, Menu, X, ChevronDown, GraduationCap, Pill, Megaphone, Trophy, ExternalLink, Send } from 'lucide-react'
import { me, interests, skills, projects, experience, education, certs } from './data'

const nav = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact']
const icons = [GraduationCap, Pill, Megaphone]
const tints = ['from-violet-600/50 to-indigo-950', 'from-cyan-500/40 to-slate-950', 'from-fuchsia-600/40 to-violet-950']
const out = { target: '_blank', rel: 'noreferrer' }
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } }

function Btn({ primary, children, ...p }) {
  const still = useReducedMotion(), x = useSpring(0), y = useSpring(0)
  return <motion.a {...p} style={{ x, y }}
    onMouseMove={e => { if (still) return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .15); y.set((e.clientY - r.top - r.height / 2) * .25) }}
    onMouseLeave={() => { x.set(0); y.set(0) }}
    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-white ${primary ? 'bg-[#7c5cff] shadow-lg shadow-violet-600/30' : 'border border-white/20 hover:bg-white/10'}`}>{children}</motion.a>
}
const Socials = () => <div className="flex gap-3">{[[Github, me.github, 'GitHub'], [Linkedin, me.linkedin, 'LinkedIn'], [Mail, `mailto:${me.email}`, 'Email']].map(([I, href, label]) =>
  <a key={label} href={href} aria-label={label} {...out} className="card p-3 text-white"><I size={20} /></a>)}</div>

const Section = ({ id, title, children }) => <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
  <motion.h2 {...reveal} className="mb-10 text-3xl md:text-5xl font-bold">{title}</motion.h2>{children}</section>

function Header() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07080f]/75 backdrop-blur-xl">
    <motion.div style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-gradient-to-r from-[#7c5cff] to-cyan-300" />
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
      <a href="#top" className="font-display text-lg font-bold text-white">{me.name}</a>
      <button className="lg:hidden text-white p-2" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <ul className={`${open ? 'flex' : 'hidden'} lg:flex absolute lg:static inset-x-0 top-full flex-col lg:flex-row gap-1 bg-[#07080f] lg:bg-transparent p-4 lg:p-0`}>
        {nav.map(n => <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="block rounded-full px-3 py-2 text-sm hover:bg-white/10 hover:text-white">{n}</a></li>)}
      </ul>
    </nav>
  </header>
}

function Hero() {
  const [i, setI] = useState(0), still = useReducedMotion()
  useEffect(() => { if (still) return; const t = setInterval(() => setI(v => (v + 1) % interests.length), 2400); return () => clearInterval(t) }, [still])
  return <div id="top" className="relative isolate overflow-hidden">
    <div className="grid-bg absolute inset-0 -z-10" /><div className="glow -z-10 left-0 top-20 size-80 bg-violet-600" /><div className="glow -z-10 right-0 bottom-0 size-72 bg-cyan-400" />
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="mx-auto grid min-h-svh max-w-6xl content-center items-center gap-12 px-5 py-28 md:grid-cols-[1.5fr_1fr]">
      <div>
        <h1 className="text-6xl md:text-8xl font-bold leading-[.95]">{me.name}</h1>
        <p className="mt-5 text-lg md:text-xl text-white">Computer Science Engineering student and aspiring software developer</p>
        <p className="mt-3 h-8 text-lg">I build around <AnimatePresence mode="wait"><motion.span key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="inline-block text-cyan-300">{interests[i]}</motion.span></AnimatePresence></p>
        <p className="mt-5 max-w-xl leading-relaxed">I solve practical problems with technology, from an exam management platform to AI that helps spot fake medicines, using Flutter, Java, Python, MongoDB and web technologies.</p>
        <div className="mt-8 flex flex-wrap gap-4"><Btn primary href="#projects">View my projects</Btn><Btn href={me.resume} download><Download size={18} />Download my resume</Btn></div>
        <div className="mt-8"><Socials /></div>
      </div>
      <div className="mx-auto aspect-square w-60 md:w-full max-w-sm rounded-[40%_60%_55%_45%] bg-gradient-to-br from-[#7c5cff] to-cyan-300 p-0.5">
        <div className="relative size-full overflow-hidden rounded-[inherit] bg-[#0c0e1a]">
          {me.photo
            ? <img src={me.photo} alt={me.name} className="absolute inset-0 size-full object-cover object-[50%_25%]" />
            : <div className="grid size-full place-items-center"><span className="font-display text-8xl font-bold text-white">SM</span></div>}
        </div>
      </div>
    </motion.div>
  </div>
}

function Project({ p, i }) {
  const [open, setOpen] = useState(false), Icon = icons[i % 3]
  return <motion.article {...reveal} whileHover={{ y: -6 }} className="card overflow-hidden grid md:grid-cols-2">
    <div className={`relative grid min-h-56 place-items-center bg-gradient-to-br ${tints[i % 3]} ${i % 2 ? 'md:order-2' : ''}`}>
      {p.image ? <img src={p.image} alt={`${p.name} screenshot`} className="absolute inset-0 size-full object-cover" /> : <Icon size={96} strokeWidth={1} className="text-white/90" aria-hidden />}
    </div>
    <div className="p-6 md:p-9">
      <p className="text-sm text-cyan-300">{p.date}</p>
      <h3 className="mt-2 text-3xl font-bold">{p.name}</h3><p className="text-white">{p.tag}</p>
      <p className="mt-4">{p.desc}</p><p className="mt-3"><b className="text-white">Problem: </b>{p.problem}</p>
      <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-sm">{t}</li>)}</ul>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-5 flex items-center gap-1 font-medium text-white">{open ? 'Hide details' : 'Show what I built'}<ChevronDown size={18} className={open ? 'rotate-180' : ''} /></button>
      <AnimatePresence initial={false}>{open && <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden list-disc pl-5">{p.built.map(b => <li key={b} className="mt-2">{b}</li>)}</motion.ul>}</AnimatePresence>
      <div className="mt-4 flex gap-4 text-white">{p.repo && <a href={p.repo} {...out} className="flex gap-1"><Github size={18} />Code</a>}{p.demo && <a href={p.demo} {...out} className="flex gap-1"><ExternalLink size={18} />Live demo</a>}</div>
    </div>
  </motion.article>
}

function send(e) {
  e.preventDefault()
  const f = Object.fromEntries(new FormData(e.currentTarget))
  location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom ${f.name} (${f.email})`)}`
}

export default function App() {
  return <MotionConfig reducedMotion="user"><Header /><main><Hero />
    <Section id="about" title="About me"><motion.div {...reveal} className="grid gap-8 md:grid-cols-2 text-lg leading-relaxed">
      <p>I’m pursuing a B.Tech in Computer Science Engineering (2023–2027) at Dnyanshree Institute of Engineering and Technology under DBATU. My interests are software development, artificial intelligence, machine learning and mobile application development.</p>
      <p>I like starting from a real problem and building something practical for it, while keeping up with modern development practices. Outside coursework I join hackathons, practise DSA on LeetCode and play kabaddi at university level.</p>
    </motion.div></Section>
    <Section id="skills" title="Technical skills"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{skills.map(([g, list], i) =>
      <motion.div key={g} {...reveal} transition={{ delay: i * .05 }} className={`card p-6 ${i === 0 ? 'lg:col-span-2' : ''}`}><h3 className="mb-4 font-bold">{g}</h3>
        <ul className="flex flex-wrap gap-2">{list.map(s => <motion.li key={s} whileHover={{ scale: 1.08 }} className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white">{s}</motion.li>)}</ul></motion.div>)}</div></Section>
    <Section id="projects" title="Featured projects"><div className="grid gap-8">{projects.map((p, i) => <Project key={p.name} p={p} i={i} />)}</div></Section>
    <Section id="experience" title="Experience"><div className="grid gap-4 md:grid-cols-3">{experience.map(([t, d]) => <motion.div key={t} {...reveal} className="card p-6"><h3 className="mb-3 text-xl font-bold">{t}</h3><p>{d}</p></motion.div>)}</div></Section>
    <Section id="education" title="Education"><ol className="relative ml-2 space-y-10 pl-8">
      <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="absolute left-0 inset-y-0 w-px origin-top bg-gradient-to-b from-[#7c5cff] to-cyan-300" />
      {education.map(([when, what, where, score]) => <motion.li key={what} {...reveal} className="relative"><span className="absolute -left-[38px] top-1.5 size-3 rounded-full bg-cyan-300" /><p className="text-sm text-cyan-300">{when}</p><h3 className="text-2xl font-bold">{what}</h3><p>{where}</p>{score && <p className="text-white">{score}</p>}</motion.li>)}
    </ol></Section>
    <Section id="achievements" title="Sports and certifications">
      <motion.div {...reveal} className="card p-6 md:p-10"><h3 className="flex items-center gap-3 text-2xl font-bold"><Trophy className="text-cyan-300" />DBATU Kolhapur Zone Kabaddi</h3>
        <p className="mt-2">Represented Dnyanshree Institute of Engineering and Technology in university-level and DBATU inter-zonal competitions.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 text-center">{[['2nd', '2023–24', 'text-white/60'], ['1st', '2024–25', 'text-cyan-300']].map(([pos, yr, c]) => <div key={yr} className="rounded-2xl bg-white/5 py-6"><p className={`font-display text-6xl md:text-8xl font-bold ${c}`}>{pos}</p><p>position, {yr}</p></div>)}</div>
      </motion.div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">{certs.map(([by, name]) => <motion.div key={by} {...reveal} className="card p-6"><p className="text-cyan-300">{by}</p><h3 className="mt-2 text-lg font-bold">{name}</h3></motion.div>)}</div></Section>
    <Section id="contact" title="Let’s build something useful"><div className="grid gap-10 md:grid-cols-2">
      <div><p className="text-lg">I’m open to internships, collaborations and conversations about software and AI. Send me a message.</p><a href={`mailto:${me.email}`} className="my-6 block break-all text-xl text-white">{me.email}</a><Socials /></div>
      <form onSubmit={send} className="grid gap-3">{[['name', 'Name', 'text'], ['email', 'Email', 'email'], ['subject', 'Subject', 'text']].map(([n, l, t]) => <input key={n} name={n} type={t} required placeholder={l} aria-label={l} className="field" />)}
        <textarea name="message" required rows="4" placeholder="Message" aria-label="Message" className="field" />
        <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7c5cff] py-3 font-medium text-white"><Send size={18} />Open in email app</button></form>
    </div></Section>
  </main><footer className="border-t border-white/10 py-8 text-center text-sm">© {new Date().getFullYear()} {me.name}</footer></MotionConfig>
}
