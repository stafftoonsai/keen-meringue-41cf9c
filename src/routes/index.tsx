import { createFileRoute } from '@tanstack/react-router'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Check,
  FileSearch,
  Fingerprint,
  LockKeyhole,
  MessageSquareText,
  Radar,
  Shield,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

const platformNames = ['Instagram', 'Facebook', 'WhatsApp', 'TikTok', 'YouTube', 'LinkedIn', 'X']

const services = [
  {
    name: 'Instagram',
    description: 'Creator and brand account recovery for hacked, disabled, impersonated, or locked profiles.',
    span: 'lg:col-span-2',
  },
  {
    name: 'Facebook',
    description: 'Meta profile, page, and Business Manager recovery support with evidence review.',
    span: '',
  },
  {
    name: 'WhatsApp',
    description: 'Guided support for hijacked numbers, verification loops, and business account access.',
    span: '',
  },
  {
    name: 'TikTok',
    description: 'Suspension and access-loss assessment for creators, agencies, and monetized accounts.',
    span: 'lg:col-span-2',
  },
  {
    name: 'YouTube',
    description: 'Channel access review, compromise response, and recovery planning for creator teams.',
    span: '',
  },
  {
    name: 'LinkedIn',
    description: 'Professional account, company page, and identity verification recovery guidance.',
    span: '',
  },
  {
    name: 'X',
    description: 'Compromise, lockout, impersonation, and account restriction recovery assessment.',
    span: '',
  },
]

const creators = [
  { name: 'Maya R.', field: 'Beauty creator', stat: '842K audience restored', tone: '#f97316' },
  { name: 'Dante V.', field: 'Fitness founder', stat: '6 assets secured', tone: '#0ea5e9' },
  { name: 'Leah C.', field: 'Creator economy CEO', stat: '37 hours to action plan', tone: '#22c55e' },
  { name: 'Omar N.', field: 'Music publisher', stat: '2 channels recovered', tone: '#a855f7' },
]

const editorials = ['TECH', 'MARKETING', 'CREATOR ECONOMY', 'BUSINESS', 'SECURITY', 'STARTUPS']

function Home() {
  const [cookieOk, setCookieOk] = useState(false)

  useEffect(() => {
    setCookieOk(localStorage.getItem('recoveries_cookie_ok') === 'yes')
  }, [])

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f6f8fb] text-[#101827]">
      <Nav />
      <Hero />
      <LogoMarquee />
      <Services />
      <Glocky />
      <TrustedBy />
      <FeaturedIn />
      <Process />
      <SecurityTrust />
      <FAQPreview />
      <Footer />
      <MobileCTA />
      {!cookieOk && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-5 left-4 right-4 z-50 mx-auto max-w-3xl rounded-[1.25rem] border border-white/75 bg-white/90 p-4 shadow-2xl shadow-slate-950/10 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-slate-600">
              Recoveries.io uses essential cookies and privacy-safe analytics to improve assessments and security.
            </p>
            <button
              className="rounded-full bg-[#101827] px-5 py-2 text-sm font-bold text-white"
              onClick={() => {
                localStorage.setItem('recoveries_cookie_ok', 'yes')
                setCookieOk(true)
              }}
            >
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </main>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed inset-x-0 top-0 z-40 transition ${scrolled ? 'bg-white/82 shadow-xl shadow-slate-950/5 backdrop-blur-2xl' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <a href="#" className="flex items-center gap-3 font-black tracking-tight">
          <span className="grid size-10 place-items-center rounded-xl bg-[#101827] text-white shadow-xl shadow-cyan-500/20">R</span>
          <span>Recoveries.io</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-bold text-slate-600 md:flex">
          <a href="#services">Services</a>
          <a href="#glocky">Glocky</a>
          <a href="#proof">Proof</a>
          <a href="/faq">FAQ</a>
        </div>
        <TrackedLink href="/assessment" label="nav_assessment" className="rounded-full bg-[#101827] px-5 py-3 text-sm font-bold text-white shadow-xl shadow-slate-950/15 transition hover:-translate-y-0.5">
          Get Free Assessment
        </TrackedLink>
      </div>
    </nav>
  )
}

function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 18 })
  const sy = useSpring(my, { stiffness: 70, damping: 18 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])

  return (
    <section
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        mx.set((event.clientX - rect.left) / rect.width - 0.5)
        my.set((event.clientY - rect.top) / rect.height - 0.5)
      }}
      className="relative isolate min-h-[92vh] px-4 pb-12 pt-28"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#eef7fb_58%,#f6f8fb_100%)]" />
      <div className="absolute left-1/2 top-24 -z-10 h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(11,184,199,.24),transparent_65%)] blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
        <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}>
          <motion.p variants={reveal} className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/72 px-4 py-2 text-sm font-bold text-[#075985] shadow-sm backdrop-blur">
            <Sparkles size={16} /> Specialist recovery for high-value accounts
          </motion.p>
          <motion.h1 variants={reveal} className="mt-7 max-w-4xl text-5xl font-black leading-[0.94] tracking-tight text-[#101827] md:text-7xl">
            Recover, secure, and protect the accounts your business depends on.
          </motion.h1>
          <motion.p variants={reveal} className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            Recoveries.io blends specialist review, AI-guided qualification, and secure case handling for creators,
            agencies, founders, and teams facing hacked, disabled, or restricted social accounts.
          </motion.p>
          <motion.div variants={reveal} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <TrackedLink href="/assessment" label="hero_assessment" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#101827] px-7 py-4 font-bold text-white shadow-2xl shadow-slate-950/20 transition hover:-translate-y-1">
              Get Free Assessment <ArrowRight className="transition group-hover:translate-x-1" size={18} />
            </TrackedLink>
            <TrackedLink href="#glocky" label="hero_glocky" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-7 py-4 font-bold shadow-lg backdrop-blur transition hover:-translate-y-1">
              <Bot size={18} /> Meet Glocky
            </TrackedLink>
          </motion.div>
          <motion.div variants={reveal} className="mt-9 flex flex-wrap items-center gap-5">
            <AvatarStack />
            <div className="grid grid-cols-3 gap-3 text-sm">
              <Metric value="8.7k" label="cases reviewed" />
              <Metric value="47.2%" label="creator accounts" />
              <Metric value="24/7" label="secure intake" />
            </div>
          </motion.div>
        </motion.div>
        <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }} className="relative min-h-[560px] [transform-style:preserve-3d]">
          <FloatingPanel className="left-0 top-8 w-64" delay={0} icon={<Shield />} title="Risk Scan" value="Protected intake" />
          <FloatingPanel className="right-0 top-24 w-72" delay={0.16} icon={<TrendingUp />} title="Creator Revenue" value="$184k/mo at stake" />
          <FloatingPanel className="bottom-12 left-10 w-72" delay={0.32} icon={<UserCheck />} title="Specialist Review" value="Qualified in progress" />
          <div className="absolute left-1/2 top-1/2 w-[min(88vw,26rem)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-white/12 bg-[#101827] p-4 shadow-[0_56px_120px_rgba(15,23,42,.34)]">
            <div className="rounded-[1.45rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.03))] p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-cyan-200">Recovery command center</p>
                  <h2 className="mt-1 text-2xl font-black">Live case status</h2>
                </div>
                <span className="rounded-full bg-emerald-400/16 px-3 py-1 text-xs font-bold text-emerald-200">Verified</span>
              </div>
              <div className="mt-8 space-y-3">
                {['Identity evidence collected', 'Platform policy path matched', 'Recovery plan drafted'].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 p-4">
                    <span className="grid size-9 place-items-center rounded-xl bg-cyan-300 font-black text-[#101827]">{index + 1}</span>
                    <span className="text-sm font-bold">{item}</span>
                    <Check className="ml-auto text-emerald-300" size={18} />
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-white p-4 text-[#101827]">
                <div className="flex items-center gap-3">
                  <PlatformLogo name="Instagram" />
                  <div>
                    <p className="text-sm font-black">Instagram creator case</p>
                    <p className="text-xs font-bold text-slate-500">1.4M followers | urgent lockout</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const reveal = { hidden: { opacity: 0, y: 22, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }

function LogoMarquee() {
  const logos = [...platformNames, ...platformNames]
  return (
    <section className="border-y border-slate-200/80 bg-white/72 py-5 backdrop-blur">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} className="flex min-w-max gap-4 px-4">
          {logos.map((name, index) => (
            <div key={`${name}-${index}`} className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm">
              <PlatformLogo name={name} />
              <span className="text-sm font-black text-slate-700">{name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <Section id="services" eyebrow="Services" title="A cleaner recovery suite for every major platform." copy="A compact bento layout replaces endless vertical cards with clear recovery paths, brand signals, and focused next steps.">
      <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <motion.article
            key={service.name}
            whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
            className={`group relative overflow-hidden rounded-[1.4rem] bg-[linear-gradient(135deg,rgba(255,255,255,.95),rgba(255,255,255,.72))] p-px shadow-xl shadow-slate-950/6 ${service.span}`}
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,184,199,.85),rgba(16,24,39,.12),rgba(34,197,94,.45))] opacity-70 transition group-hover:opacity-100" />
            <div className="relative h-full rounded-[1.35rem] border border-white/80 bg-white/78 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <PlatformLogo name={service.name} />
                <ArrowRight className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#101827]" />
              </div>
              <h3 className="mt-8 text-2xl font-black">{service.name}</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{service.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

function Glocky() {
  const typed = 'I can qualify the account issue, identify recovery risks, and prepare a secure case plan.'
  return (
    <section id="glocky" className="px-4 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-white/80 bg-[#101827] p-5 text-white shadow-2xl shadow-slate-950/20 md:p-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="font-bold uppercase tracking-[.24em] text-cyan-200">AI assistant</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">Glocky AI Recovery Assistant</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Glocky turns messy account emergencies into structured qualification, instant guidance, and a specialist-ready recovery plan.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ['Smart Assessment', BrainCircuit],
              ['Case Qualification', FileSearch],
              ['Instant Guidance', MessageSquareText],
              ['Recovery Planning', Radar],
            ].map(([label, Icon]) => (
              <div key={label as string} className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur">
                <Icon className="text-cyan-200" size={22} />
                <p className="mt-4 font-black">{label as string}</p>
              </div>
            ))}
          </div>
        </div>
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="relative rounded-[1.65rem] border border-white/12 bg-white/10 p-4 shadow-[0_44px_100px_rgba(0,0,0,.34)] backdrop-blur-2xl">
          <div className="absolute -inset-8 -z-10 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="rounded-[1.2rem] bg-[#f8fafc] p-5 text-[#101827]">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-2xl bg-[#101827] text-white"><Bot /></div>
              <div>
                <p className="font-black">Glocky</p>
                <p className="text-xs font-bold text-emerald-600">Online now</p>
              </div>
            </div>
            <div className="mt-7 space-y-3">
              <div className="w-fit max-w-[88%] rounded-2xl bg-slate-100 p-4 text-sm font-semibold leading-6">
                Which platform is locked, and is revenue currently affected?
              </div>
              <div className="ml-auto w-fit max-w-[84%] rounded-2xl bg-[#101827] p-4 text-sm font-semibold leading-6 text-white">
                Instagram. 842K followers. Brand campaign goes live tomorrow.
              </div>
              <div className="w-fit max-w-[90%] rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm font-semibold leading-6">
                <span className="inline-block animate-[typing_5s_steps(64)_infinite] overflow-hidden whitespace-nowrap align-bottom">{typed}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TrustedBy() {
  return (
    <Section id="proof" eyebrow="Social proof" title="Trusted By Top Influencers" copy="High-value creator accounts need calm intake, clear recovery strategy, and privacy-first handling.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {creators.map((creator) => (
          <article key={creator.name} className="overflow-hidden rounded-[1.35rem] border border-white/80 bg-white/82 p-5 shadow-xl shadow-slate-950/6 backdrop-blur">
            <CreatorAvatar name={creator.name} tone={creator.tone} />
            <h3 className="mt-5 text-xl font-black">{creator.name}</h3>
            <p className="text-sm font-bold text-slate-500">{creator.field}</p>
            <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm font-black text-slate-700">{creator.stat}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          ['91.4%', 'of reviewed cases received a clear next-step plan'],
          ['3.8 hr', 'median first specialist review window'],
          ['0', 'passwords requested during assessment'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-[1.25rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-4xl font-black text-[#0f766e]">{value}</p>
            <p className="mt-2 text-sm font-bold text-slate-500">{label}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function FeaturedIn() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-center font-bold uppercase tracking-[.24em] text-slate-500">Featured In</p>
        <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white py-5 shadow-sm [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} className="flex min-w-max gap-4 px-4">
            {[...editorials, ...editorials].map((name, index) => (
              <div key={`${name}-${index}`} className="grid h-16 min-w-56 place-items-center rounded-2xl border border-slate-200 bg-slate-50 px-8 text-lg font-black tracking-[.18em] text-slate-400 grayscale">
                {name}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <Section eyebrow="Process" title="From emergency to action plan." copy="The site now tells the recovery story before asking visitors to complete a dedicated assessment.">
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ['Assess', 'Glocky and the assessment page collect platform, issue, urgency, and contact details without requesting passwords.'],
          ['Qualify', 'Specialists review evidence, risk, account value, and the most practical platform path.'],
          ['Recover', 'Clients receive a clear plan for account recovery, security hardening, and follow-up protection.'],
        ].map(([title, copy], index) => (
          <div key={title} className="rounded-[1.35rem] bg-white p-7 shadow-xl shadow-slate-950/6">
            <span className="grid size-12 place-items-center rounded-2xl bg-[#101827] font-black text-white">{index + 1}</span>
            <h3 className="mt-8 text-2xl font-black">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function SecurityTrust() {
  return (
    <Section eyebrow="Trust" title="Built for sensitive recovery cases." copy="Premium does not mean noisy. The strongest trust signals are secure handling, disciplined intake, and clear limits.">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-[1.5rem] border border-white/80 bg-white p-7 shadow-xl shadow-slate-950/6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              [Fingerprint, 'Private lead intake'],
              [LockKeyhole, 'HTTP-only admin sessions'],
              [Shield, 'Server-side case handling'],
            ].map(([Icon, label]) => (
              <div key={label as string} className="rounded-2xl bg-slate-50 p-5">
                <Icon className="text-[#0f766e]" />
                <p className="mt-5 font-black">{label as string}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-[#101827] p-7 text-white shadow-xl shadow-slate-950/12">
          <p className="text-sm font-bold uppercase tracking-[.22em] text-cyan-200">Security posture</p>
          <p className="mt-5 text-3xl font-black">No passwords. No public case details. No generic CRM bloat.</p>
        </div>
      </div>
    </Section>
  )
}

function FAQPreview() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-950/6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold uppercase tracking-[.24em] text-[#0f766e]">Ready when you are</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Start with a focused assessment page.</h2>
        </div>
        <TrackedLink href="/assessment" label="bottom_assessment" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101827] px-7 py-4 font-bold text-white shadow-xl shadow-slate-950/15">
          Get Free Assessment <ArrowRight size={18} />
        </TrackedLink>
      </div>
    </section>
  )
}

function Section({ id, eyebrow, title, copy, children }: { id?: string; eyebrow: string; title: string; copy: string; children: ReactNode }) {
  return (
    <section id={id} className="px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 max-w-3xl">
          <p className="font-bold uppercase tracking-[.24em] text-[#0f766e]">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">{title}</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{copy}</p>
        </motion.div>
        {children}
      </div>
    </section>
  )
}

function FloatingPanel({ className, title, value, icon, delay }: { className: string; title: string; value: string; icon: ReactNode; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: [0, -12, 0] }} transition={{ delay, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }} className={`absolute rounded-[1.3rem] border border-white/75 bg-white/76 p-5 shadow-2xl shadow-slate-950/10 backdrop-blur-xl ${className}`}>
      <div className="flex items-center gap-3 text-[#0f766e]">{icon}<span className="text-sm font-bold text-slate-500">{title}</span></div>
      <p className="mt-4 text-2xl font-black tracking-tight">{value}</p>
    </motion.div>
  )
}

function PlatformLogo({ name }: { name: string }) {
  const label = name === 'X' ? 'X' : name
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
      {label === 'Instagram' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#E4405F" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 1.8a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm5.05-2.15a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" /></svg>}
      {label === 'Facebook' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#1877F2" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" /></svg>}
      {label === 'WhatsApp' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#25D366" d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.5 23.5l5.9-1.5A11.8 11.8 0 0 0 20.5 3.5Zm-8.6 16a7.5 7.5 0 0 1-3.8-1l-.3-.2-3.5.9.9-3.4-.2-.4a7.7 7.7 0 1 1 6.9 4.1Zm4.2-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1a6.2 6.2 0 0 1-3.1-2.7c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.1-.3 0-.5 0-.1-.6-1.4-.8-1.9-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2 0-.2-.2-.3-.5-.4Z" /></svg>}
      {label === 'TikTok' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#010101" d="M16.6 2c.4 3 2.1 4.8 5 5v3.4a8.8 8.8 0 0 1-4.9-1.5v6.5c0 8.2-8.9 10.8-12.5 4.9-2.3-3.8-.9-10.4 6.5-10.7v3.6c-1.1.2-2.3.5-3 1.4-1.8 2.2-.5 6.1 3 5.7 2.3-.3 2.8-2.4 2.8-4.7V2h3.1Z" /></svg>}
      {label === 'YouTube' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>}
      {label === 'LinkedIn' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#0A66C2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" /></svg>}
      {label === 'X' && <svg viewBox="0 0 24 24" className="size-6"><path fill="#111827" d="M18.9 2h3.68l-8.04 9.19L24 22h-7.4l-5.8-6.77L4.17 22H.48l8.6-9.83L0 2h7.6l5.24 6.2L18.9 2Zm-1.29 18.1h2.04L6.5 3.8H4.31l13.3 16.3Z" /></svg>}
    </span>
  )
}

function CreatorAvatar({ name, tone }: { name: string; tone: string }) {
  const initials = name.split(' ').map((part) => part[0]).join('')
  return (
    <div className="relative h-44 overflow-hidden rounded-[1.15rem]" style={{ background: `linear-gradient(135deg, ${tone}, #101827)` }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.42),transparent_28%)]" />
      <div className="absolute bottom-0 left-1/2 grid size-28 -translate-x-1/2 place-items-center rounded-t-full bg-white/24 text-3xl font-black text-white backdrop-blur">
        {initials}
      </div>
    </div>
  )
}

function AvatarStack() {
  return (
    <div className="flex -space-x-3">
      {creators.map((creator) => (
        <span key={creator.name} className="grid size-11 place-items-center rounded-full border-2 border-white text-xs font-black text-white shadow-lg" style={{ backgroundColor: creator.tone }}>
          {creator.name[0]}
        </span>
      ))}
    </div>
  )
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/74 px-4 py-3 shadow-sm backdrop-blur">
      <p className="font-black text-[#101827]">{value}</p>
      <p className="text-xs font-bold text-slate-500">{label}</p>
    </div>
  )
}

function TrackedLink({ href, label, className, children }: { href: string; label: string; className: string; children: ReactNode }) {
  return (
    <a href={href} className={className} onClick={() => window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: 'cta_click', label } }))}>
      {children}
    </a>
  )
}

function MobileCTA() {
  return <a href="/assessment" className="fixed bottom-4 left-4 right-4 z-30 rounded-full bg-[#101827] px-5 py-4 text-center font-black text-white shadow-2xl shadow-slate-950/25 md:hidden">Get Free Assessment</a>
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white px-4 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-black">Recoveries.io</p>
          <p className="mt-2 text-slate-500">Recover. Protect. Rebuild.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm font-bold text-slate-600">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
          <a href="/cookies">Cookie Policy</a>
          <a href="/admin">Admin</a>
        </div>
      </div>
    </footer>
  )
}
