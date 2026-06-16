import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Instagram,
  Menu,
  X,
  Play,
  Star,
  MapPin,
  Phone,
} from 'lucide-react'
import { programs, trainers, plans, instagram, stats } from './data'

const HERO_VIDEOS = [
  'https://videos.pexels.com/video-files/5319099/5319099-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/6111016/6111016-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4',
]
const HERO_FALLBACK =
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

const nav = [
  ['Programs', '#programs'],
  ['Coaches', '#coaches'],
  ['Membership', '#membership'],
  ['Community', '#community'],
]

export default function App() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <div className="min-h-dvh bg-ink text-white grain">
      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[100] h-1 w-full origin-left bg-volt"
      />

      <Nav open={open} setOpen={setOpen} />
      <Hero />
      <Marquee />
      <Stats />
      <Programs />
      <Coaches />
      <Membership />
      <Community />
      <Footer />
    </div>
  )
}

/* ----------------------------------------------------------------- NAV */
function Nav({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-ink/85 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-volt font-display text-xl text-ink">
            P
          </span>
          <span className="font-display text-2xl tracking-wide">PULSE</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-white/70 transition hover:text-volt"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#membership"
          className="hidden rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-ink transition hover:scale-[1.03] hover:bg-white md:inline-block"
        >
          Join Now
        </a>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-white md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-line bg-ink/95 px-5 py-4 md:hidden"
        >
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg font-semibold text-white/80"
            >
              {label}
            </a>
          ))}
          <a
            href="#membership"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-volt px-5 py-3 text-center font-bold text-ink"
          >
            Join Now
          </a>
        </motion.div>
      )}
    </header>
  )
}

/* ---------------------------------------------------------------- HERO */
function Hero() {
  return (
    <section id="top" className="relative flex min-h-dvh items-center overflow-hidden">
      {/* video background */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_FALLBACK}
      >
        {HERO_VIDEOS.map((src) => (
          <source key={src} src={src} type="video/mp4" />
        ))}
      </video>

      {/* overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-volt"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
          Strength · Cardio · Combat
        </motion.span>

        <motion.h1
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-4xl font-display text-6xl leading-[0.92] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          TRAIN LIKE
          <br />
          YOU MEAN <span className="text-volt">IT.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl text-lg text-white/75"
        >
          No mirrors-only fluff. PULSE is a performance gym built for people who want
          real results — coached by fighters, lifters and athletes.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#membership"
            className="group inline-flex items-center gap-2 rounded-full bg-volt px-7 py-3.5 font-bold text-ink transition hover:scale-[1.03] hover:bg-white"
          >
            Start 7-Day Free Trial
            <ArrowUpRight size={18} className="transition group-hover:rotate-45" />
          </a>
          <a
            href="#programs"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition hover:border-volt hover:text-volt"
          >
            <Play size={16} className="fill-current" />
            View Programs
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-white/40">
        Scroll
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- MARQUEE */
function Marquee() {
  const words = ['No Excuses', 'Build Power', 'Stay Relentless', 'Outwork Yesterday', 'Earn It']
  return (
    <div className="border-y border-line bg-volt py-4 text-ink">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl uppercase tracking-wide">
            {w} <Star size={16} className="fill-current" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- STATS */
function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-panel px-6 py-10 text-center"
          >
            <div className="font-display text-4xl text-volt md:text-5xl">{s.value}</div>
            <div className="mt-2 text-sm uppercase tracking-wider text-white/55">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ SECTION HEADING */
function Heading({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <span className="text-sm font-bold uppercase tracking-[0.25em] text-volt">{kicker}</span>
      <h2 className="mt-3 font-display text-5xl leading-tight tracking-tight md:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-white/60">{sub}</p>}
    </div>
  )
}

/* ------------------------------------------------------------ PROGRAMS */
function Programs() {
  return (
    <section id="programs" className="mx-auto max-w-7xl px-5 py-20">
      <Heading
        kicker="Programs"
        title={<>FIND YOUR <span className="text-stroke">DISCIPLINE</span></>}
        sub="Three core tracks, each with progressive levels. Mix them or specialise — your coach builds the plan."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {programs.map((p, i) => (
          <motion.article
            key={p.name}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl border border-line bg-panel"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
              <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-volt text-ink">
                <p.icon size={22} />
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl tracking-wide">{p.name}</h3>
              <p className="mt-2 text-sm text-white/60">{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-white/55">
                    {t}
                  </span>
                ))}
              </div>
              <a href="#membership" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-volt">
                Explore track <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- COACHES */
function Coaches() {
  return (
    <section id="coaches" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <Heading
          kicker="The Team"
          title={<>MEET YOUR <span className="text-volt">COACHES</span></>}
          sub="Certified, competitive and obsessed with your progress. Every coach holds active credentials."
        />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {trainers.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-line"
            >
              <img
                src={t.img}
                alt={`${t.name}, ${t.role}`}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover grayscale transition duration-500 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-volt">{t.role}</div>
                <div className="mt-1 font-display text-2xl tracking-wide">{t.name}</div>
                <div className="text-sm text-white/55">{t.spec}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- MEMBERSHIP */
function Membership() {
  return (
    <section id="membership" className="mx-auto max-w-7xl px-5 py-20">
      <Heading
        kicker="Membership"
        title={<>PICK YOUR <span className="text-stroke">PLAN</span></>}
        sub="No contracts. Cancel anytime. Every plan starts with a 7-day free trial."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`relative flex flex-col rounded-2xl border p-7 ${
              plan.featured
                ? 'border-volt bg-gradient-to-b from-volt/15 to-panel shadow-[0_0_60px_-15px_rgba(232,255,0,0.4)]'
                : 'border-line bg-panel'
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-volt px-4 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                Most Popular
              </span>
            )}
            <span
              className={`grid h-12 w-12 place-items-center rounded-xl ${
                plan.featured ? 'bg-volt text-ink' : 'bg-line text-volt'
              }`}
            >
              <plan.icon size={24} />
            </span>
            <h3 className="mt-5 font-display text-3xl tracking-wide">{plan.name}</h3>
            <div className="mt-3 flex items-end gap-1">
              <span className="font-display text-5xl">${plan.price}</span>
              <span className="mb-2 text-white/50">/month</span>
            </div>
            <ul className="mt-6 space-y-3">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-white/75">
                  <Check size={18} className="mt-0.5 shrink-0 text-volt" />
                  {perk}
                </li>
              ))}
            </ul>
            <a
              href="#top"
              className={`mt-7 inline-block rounded-full px-6 py-3 text-center font-bold transition hover:scale-[1.02] ${
                plan.featured
                  ? 'bg-volt text-ink hover:bg-white'
                  : 'border border-white/25 text-white hover:border-volt hover:text-volt'
              }`}
            >
              Choose {plan.name}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- COMMUNITY */
function Community() {
  return (
    <section id="community" className="border-t border-line bg-panel/40 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <Heading kicker="@pulse.gym" title={<>FROM THE <span className="text-volt">FLOOR</span></>} />
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-volt hover:text-volt"
          >
            <Instagram size={18} /> Follow @pulse.gym
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {instagram.map((src, i) => (
            <motion.a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-line"
            >
              <img
                src={src}
                alt="PULSE community post"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition group-hover:bg-ink/50 group-hover:opacity-100">
                <Instagram size={22} className="text-volt" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- FOOTER */
function Footer() {
  return (
    <footer className="bg-ink">
      {/* CTA band */}
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-20">
        <div className="rounded-3xl border border-line bg-gradient-to-br from-panel to-ink p-10 text-center md:p-16">
          <h2 className="font-display text-5xl leading-tight tracking-tight md:text-7xl">
            READY TO <span className="text-volt">PUSH</span> YOUR LIMITS?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            Walk in for a free session. No pressure, no commitment — just train.
          </p>
          <a
            href="#membership"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-volt px-8 py-4 font-bold text-ink transition hover:scale-[1.03] hover:bg-white"
          >
            Claim Your Free Week <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-volt font-display text-xl text-ink">P</span>
              <span className="font-display text-2xl tracking-wide">PULSE</span>
            </div>
            <p className="mt-4 text-sm text-white/50">Performance gym. Real coaching. Relentless community.</p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white/70">Explore</h4>
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="block py-1 text-sm text-white/50 transition hover:text-volt">
                {label}
              </a>
            ))}
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white/70">Visit</h4>
            <p className="flex items-center gap-2 py-1 text-sm text-white/50">
              <MapPin size={15} className="text-volt" /> 88 Iron Street, Downtown
            </p>
            <p className="flex items-center gap-2 py-1 text-sm text-white/50">
              <Phone size={15} className="text-volt" /> (555) 010-PULSE
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white/70">Hours</h4>
            <p className="py-1 text-sm text-white/50">Mon–Fri · 5am – 11pm</p>
            <p className="py-1 text-sm text-white/50">Sat–Sun · 7am – 9pm</p>
          </div>
        </div>
        <div className="border-t border-line py-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} PULSE Gym. Built to make you stronger.
        </div>
      </div>
    </footer>
  )
}
