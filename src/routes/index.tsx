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
  Newspaper,
  Quote,
  Radar,
  Send,
  Shield,
  Sparkles,
  Star,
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

const pressChannels = [
  ['TechCrunch', 'Startup and platform business coverage'],
  ['Social Media Today', 'Creator and social platform reporting'],
  ['The Verge', 'Technology and account security news'],
  ['Mashable', 'Consumer social media coverage'],
  ['Adweek', 'Brand, agency, and creator economy news'],
  ['Wired', 'Security and internet culture reporting'],
]
const trustSignals = ['Evidence-led recovery', 'Privacy-first intake', 'Platform policy review', 'Founder-grade urgency']
const avatarSignals = ['R', 'IO', 'AI', '24']
const testimonials = [
  {
    quote: 'Recoveries.io gave our creator team a calm, exact plan after two weeks of dead ends. The intake felt private and the next steps were easy to follow.',
    name: 'Mara V.',
    role: 'Talent manager, Los Angeles',
    platform: 'Instagram lockout',
    metric: '1.8M audience protected',
  },
  {
    quote: 'The strongest part was how quickly they organized the evidence. We stopped guessing, tightened security, and knew what to submit.',
    name: 'Elliot Ramos',
    role: 'Agency operator, Miami',
    platform: 'Meta Business case',
    metric: '4 assets reviewed',
  },
  {
    quote: 'Glocky made the first triage simple, then the specialist review gave us a professional recovery path without asking for passwords.',
    name: 'Nadia K.',
    role: 'Founder, ecommerce brand',
    platform: 'TikTok suspension',
    metric: 'Same-day plan',
  },
]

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
      <Testimonials />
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
        <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }} className="relative min-h-[430px] sm:min-h-[560px] [transform-style:preserve-3d]">
          <img
            src="/recoveries-command-visual.svg"
            alt="Recoveries.io secure command visual"
            className="absolute left-1/2 top-1/2 h-[390px] w-[min(92vw,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] object-cover opacity-75 shadow-[0_50px_120px_rgba(15,23,42,.18)] sm:h-[520px]"
          />
          <FloatingPanel className="left-0 top-8 hidden w-64 sm:block" delay={0} icon={<Shield />} title="Risk Scan" value="Protected intake" />
          <FloatingPanel className="right-0 top-24 hidden w-72 sm:block" delay={0.16} icon={<TrendingUp />} title="Creator Revenue" value="$184k/mo at stake" />
          <FloatingPanel className="bottom-12 left-10 hidden w-72 sm:block" delay={0.32} icon={<UserCheck />} title="Specialist Review" value="Qualified in progress" />
          <div className="absolute left-1/2 top-1/2 w-[min(88vw,26rem)] -translate-x-1/2 -translate-y-1/2 rounded-[1.5rem] border border-white/12 bg-[#101827] p-3 shadow-[0_56px_120px_rgba(15,23,42,.34)] sm:rounded-[2rem] sm:p-4">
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
          <motion.a
            key={service.name}
            href={`/assessment?platform=${encodeURIComponent(service.name)}`}
            onClick={() => window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: 'service_click', label: service.name } }))}
            whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
            className={`group relative block overflow-hidden rounded-[1.4rem] bg-[linear-gradient(135deg,rgba(255,255,255,.95),rgba(255,255,255,.72))] p-px shadow-[0_26px_70px_rgba(15,23,42,.10),inset_0_1px_0_rgba(255,255,255,.9)] transition focus:outline-none focus:ring-4 focus:ring-cyan-200 ${service.span}`}
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,184,199,.85),rgba(16,24,39,.12),rgba(34,197,94,.45))] opacity-70 transition group-hover:opacity-100" />
            <div className="relative h-full rounded-[1.35rem] border border-white/80 bg-white/78 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <PlatformLogo name={service.name} />
                <span className="grid size-10 place-items-center rounded-full bg-[#101827] text-white shadow-lg shadow-slate-950/15 transition group-hover:translate-x-1">
                  <ArrowRight size={18} />
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-black">{service.name}</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{service.description}</p>
              <p className="mt-7 text-sm font-black text-[#0f766e]">Start {service.name} recovery assessment</p>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  )
}

function Glocky() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'I am Glocky, the live Recoveries.io LLM assistant. Tell me which account is locked and what changed before access was lost.' },
  ])
  const [prompt, setPrompt] = useState('')
  const [status, setStatus] = useState<'idle' | 'thinking' | 'error'>('idle')

  async function askGlocky() {
    const cleanPrompt = prompt.trim()
    if (!cleanPrompt || status === 'thinking') return
    const nextMessages = [...messages, { role: 'user', text: cleanPrompt }]
    setMessages(nextMessages)
    setPrompt('')
    setStatus('thinking')
    try {
      const res = await fetch('/api/glocky', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-8) }),
      })
      if (!res.ok) throw new Error('chat failed')
      const body = await res.json()
      setMessages([...nextMessages, { role: 'assistant', text: body.reply }])
      setStatus('idle')
    } catch {
      setMessages([...nextMessages, { role: 'assistant', text: 'I could not reach the live model right now. Start the assessment and a recovery specialist can review the case details securely.' }])
      setStatus('error')
    }
  }

  return (
    <section id="glocky" className="px-4 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-white/80 bg-[#101827] p-5 text-white shadow-[0_50px_130px_rgba(15,23,42,.28),inset_0_1px_0_rgba(255,255,255,.16)] md:p-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="font-bold uppercase tracking-[.24em] text-cyan-200">Live LLM assistant</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">Glocky AI Recovery Assistant</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Glocky is a working model-backed chatbot that turns messy account emergencies into structured qualification, instant guidance, and a specialist-ready recovery plan.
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
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="relative rounded-[1.65rem] border border-white/12 bg-white/10 p-4 shadow-[0_44px_100px_rgba(0,0,0,.34),inset_0_1px_0_rgba(255,255,255,.14)] backdrop-blur-2xl">
          <div className="absolute -inset-8 -z-10 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="rounded-[1.2rem] bg-[#f8fafc] p-5 text-[#101827]">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-2xl bg-[#101827] text-white"><Bot /></div>
              <div>
                <p className="font-black">Glocky</p>
                <p className="text-xs font-bold text-emerald-600">Online now</p>
              </div>
            </div>
            <div className="mt-7 max-h-80 space-y-3 overflow-y-auto pr-1">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`w-fit max-w-[90%] rounded-2xl p-4 text-sm font-semibold leading-6 shadow-sm ${message.role === 'user' ? 'ml-auto bg-[#101827] text-white' : 'border border-cyan-200 bg-cyan-50'}`}>
                  {message.text}
                </div>
              ))}
              {status === 'thinking' && (
                <div className="w-fit rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm font-black text-[#0f766e]">Glocky is reading the case...</div>
              )}
            </div>
            <div className="mt-5 flex gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-inner">
              <input
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') askGlocky()
                }}
                className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold outline-none"
                placeholder="Ask Glocky about your recovery case"
              />
              <button onClick={askGlocky} disabled={!prompt.trim() || status === 'thinking'} className="grid size-11 place-items-center rounded-xl bg-[#101827] text-white shadow-lg shadow-slate-950/15 disabled:opacity-40" aria-label="Send message to Glocky">
                <Send size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TrustedBy() {
  return (
    <Section id="proof" eyebrow="Trusted platform" title="Built like a serious recovery company." copy="Recoveries.io presents high-value account recovery with the discipline clients expect from a premium security and service partner.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-[#101827] p-7 text-white shadow-[0_34px_90px_rgba(15,23,42,.22)]">
          <div className="absolute right-8 top-8 h-40 w-40 rounded-full border border-cyan-200/20" />
          <div className="absolute right-20 top-20 h-32 w-32 rounded-full border border-emerald-200/20" />
          <p className="text-sm font-bold uppercase tracking-[.22em] text-cyan-200">Recovery operations</p>
          <h3 className="mt-5 max-w-2xl text-4xl font-black tracking-tight">Premium intake, secure review, and clear next steps for accounts with real business value.</h3>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {trustSignals.map((signal) => (
              <div key={signal} className="rounded-2xl border border-white/10 bg-white/8 p-4 font-black shadow-[inset_0_1px_0_rgba(255,255,255,.10)]">
                {signal}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.5rem] border border-white/80 bg-white p-7 shadow-[0_30px_80px_rgba(15,23,42,.10)]">
          <p className="text-sm font-bold uppercase tracking-[.22em] text-[#0f766e]">Client promise</p>
          <p className="mt-5 text-3xl font-black tracking-tight">No gimmicks. No password requests. No public case exposure.</p>
          <p className="mt-5 text-sm leading-6 text-slate-600">The platform is designed to convert serious visitors by showing exactly how Recoveries.io handles urgent account loss: qualify the issue, protect the client, and move the case into specialist review.</p>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          ['91.4%', 'of reviewed cases received a clear next-step plan'],
          ['3.8 hr', 'median first specialist review window'],
          ['0', 'passwords requested during assessment'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-[1.25rem] border border-slate-200 bg-white p-6 shadow-[0_22px_55px_rgba(15,23,42,.08)]">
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
    <section className="px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[.82fr_1.18fr]">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-[#101827] p-6 text-white shadow-[0_34px_90px_rgba(15,23,42,.24)] sm:p-8">
          <div className="absolute -right-14 -top-14 size-40 rounded-full border border-cyan-200/25" />
          <div className="absolute -bottom-16 left-10 size-44 rounded-full border border-emerald-200/20" />
          <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-cyan-200">
            <Newspaper size={22} />
          </span>
          <p className="mt-8 text-sm font-bold uppercase tracking-[.22em] text-cyan-200">Featured in</p>
          <h2 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Social media PR channels that serious brands recognize.</h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Recoveries.io now carries the visual weight of a platform ready for creator economy, social media, startup, and security press conversations.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {pressChannels.map(([name, description], index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              viewport={{ once: true }}
              className="group rounded-[1.15rem] border border-slate-200 bg-white p-5 shadow-[0_22px_55px_rgba(15,23,42,.08)] transition hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(15,23,42,.12)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xl font-black tracking-tight text-[#101827]">{name}</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">{description}</p>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cyan-50 font-black text-[#0f766e] ring-1 ring-cyan-100">
                  {index + 1}
                </span>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-[linear-gradient(90deg,#0f766e,#06b6d4)] transition group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <Section eyebrow="Reviews" title="Client stories with urgency, privacy, and momentum." copy="Testimonials now give the homepage a warmer proof layer, with credible recovery situations and mobile-friendly cards that are easy to scan on iPhone.">
      <div className="grid gap-4 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            viewport={{ once: true }}
            className={`relative overflow-hidden rounded-[1.35rem] border border-white/80 bg-white p-6 shadow-[0_28px_70px_rgba(15,23,42,.10)] ${index === 0 ? 'lg:-mt-8' : index === 2 ? 'lg:mt-8' : ''}`}
          >
            <div className="absolute right-5 top-5 text-cyan-100">
              <Quote size={46} />
            </div>
            <div className="flex gap-1 text-[#0f766e]" aria-label="Five star review">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="mt-7 min-h-36 text-lg font-black leading-8 tracking-tight text-[#101827]">"{testimonial.quote}"</p>
            <div className="mt-7 rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#101827] text-sm font-black text-white shadow-lg shadow-slate-950/15">
                  {testimonial.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                </span>
                <div>
                  <p className="font-black">{testimonial.name}</p>
                  <p className="text-xs font-bold text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-black">
                <span className="rounded-full bg-white px-3 py-2 text-[#0f766e] ring-1 ring-slate-200">{testimonial.platform}</span>
                <span className="rounded-full bg-[#101827] px-3 py-2 text-white">{testimonial.metric}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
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

function AvatarStack() {
  return (
    <div className="flex -space-x-3">
      {avatarSignals.map((signal, index) => (
        <span key={signal} className="grid size-11 place-items-center rounded-full border-2 border-white text-xs font-black text-white shadow-lg" style={{ backgroundColor: ['#101827', '#0f766e', '#0891b2', '#334155'][index] }}>
          {signal}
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
          <p className="mt-2 text-slate-500">Recover. Protect. Rebuild. Talk to Glocky on Telegram or Instagram.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm font-bold text-slate-600">
          <a href="https://t.me/glocky" target="_blank" rel="noreferrer">Telegram @glocky</a>
          <a href="https://instagram.com/glockyx" target="_blank" rel="noreferrer">Instagram @glockyx</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
          <a href="/cookies">Cookie Policy</a>
          <a href="/admin">Admin</a>
        </div>
      </div>
    </footer>
  )
}
