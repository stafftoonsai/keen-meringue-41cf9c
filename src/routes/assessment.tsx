import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, BadgeCheck, LockKeyhole, Shield } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/assessment')({ component: AssessmentPage })

type LeadPayload = {
  platform: string
  issueType: string
  country: string
  accountType: string
  followers: string
  urgency: string
  name: string
  email: string
  phone: string
}

const platforms = ['Instagram', 'Facebook', 'WhatsApp', 'TikTok', 'YouTube', 'LinkedIn', 'X']
const issueTypes = ['Hacked', 'Disabled', 'Suspended', '2FA locked', 'Business Manager restricted', 'Impersonation']
const urgencies = ['Critical', 'High', 'Normal']

function AssessmentPage() {
  const steps: { key: keyof LeadPayload; label: string; options?: string[]; type?: string }[] = [
    { key: 'platform', label: 'Which platform needs recovery?', options: platforms },
    { key: 'issueType', label: 'What happened?', options: issueTypes },
    { key: 'country', label: 'Country' },
    { key: 'accountType', label: 'Account type', options: ['Personal', 'Creator', 'Business', 'Agency client'] },
    { key: 'followers', label: 'Follower count', options: ['Under 1K', '1K-10K', '10K-100K', '100K-1M', '1M+'] },
    { key: 'urgency', label: 'Urgency', options: urgencies },
    { key: 'name', label: 'Full name' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Phone number', type: 'tel' },
  ]
  const [step, setStep] = useState(0)
  const [data, setData] = useState<LeadPayload>({ platform: '', issueType: '', country: '', accountType: '', followers: '', urgency: '', name: '', email: '', phone: '' })
  const [status, setStatus] = useState<'idle' | 'saving' | 'done' | 'error'>('idle')
  const current = steps[step]
  const progress = Math.round(((step + 1) / steps.length) * 100)

  useEffect(() => {
    const platform = new URLSearchParams(window.location.search).get('platform')
    if (platform && platforms.includes(platform)) {
      setData((currentData) => ({ ...currentData, platform }))
      setStep(1)
    }
  }, [])

  async function submit() {
    setStatus('saving')
    window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: 'assessment_completed' } }))
    const res = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
    setStatus(res.ok ? 'done' : 'error')
  }

  return (
    <main className="min-h-screen bg-[#f6f8fb] px-4 py-8 text-[#101827]">
      <div className="absolute inset-x-0 top-0 -z-0 h-[30rem] bg-[radial-gradient(circle_at_50%_0%,rgba(11,184,199,.22),transparent_62%)]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <a href="/" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur">
          <ArrowLeft size={16} /> Back to homepage
        </a>
        <section className="grid gap-8 py-12 lg:grid-cols-[.82fr_1.18fr] lg:py-20">
          <div>
            <p className="font-bold uppercase tracking-[.24em] text-[#0f766e]">Free assessment</p>
            <h1 className="mt-4 text-5xl font-black leading-[.96] tracking-tight md:text-7xl">Start a secure case review.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              The assessment captures only what specialists need for initial qualification. No passwords are requested.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {[
                [Shield, 'Secure lead intake'],
                [LockKeyhole, 'No passwords requested'],
                [BadgeCheck, 'Specialist reviewed'],
              ].map(([Icon, label]) => (
                <div key={label as string} className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/78 p-4 shadow-sm backdrop-blur">
                  <Icon className="text-[#0f766e]" />
                  <span className="font-black">{label as string}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/80 bg-white/88 p-5 shadow-2xl shadow-slate-950/10 backdrop-blur-xl md:p-8">
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-[#0f766e] transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-5 text-sm font-bold text-slate-500">Step {step + 1} of {steps.length}</p>
            {status === 'done' ? (
              <div className="py-16 text-center">
                <BadgeCheck className="mx-auto size-14 text-emerald-500" />
                <h2 className="mt-5 text-3xl font-black">Assessment received.</h2>
                <p className="mt-3 text-slate-600">A recovery specialist has your case details. Check your email for confirmation.</p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div key={current.key} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} className="mt-7">
                  <h2 className="text-2xl font-black">{current.label}</h2>
                  {current.options ? (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {current.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setData({ ...data, [current.key]: opt })}
                          className={`rounded-2xl border p-4 text-left font-bold transition hover:-translate-y-0.5 ${data[current.key] === opt ? 'border-[#0f766e] bg-emerald-50 text-[#0f766e]' : 'bg-white'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type={current.type || 'text'}
                      value={data[current.key]}
                      onChange={(event) => setData({ ...data, [current.key]: event.target.value })}
                      className="mt-5 w-full rounded-2xl border bg-white px-5 py-4 text-lg outline-none ring-emerald-200 transition focus:ring-4"
                      placeholder={current.label}
                    />
                  )}
                  {status === 'error' && <p className="mt-4 text-sm font-bold text-red-600">Please check your details and try again.</p>}
                  <div className="mt-8 flex justify-between">
                    <button disabled={step === 0} onClick={() => setStep(step - 1)} className="rounded-full border px-5 py-3 font-bold disabled:opacity-40">
                      Back
                    </button>
                    <button
                      disabled={!data[current.key] || status === 'saving'}
                      onClick={() => step === steps.length - 1 ? submit() : (window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: step === 0 ? 'assessment_started' : 'assessment_progress' } })), setStep(step + 1))}
                      className="rounded-full bg-[#101827] px-6 py-3 font-bold text-white shadow-lg shadow-slate-950/15 disabled:opacity-40"
                    >
                      {step === steps.length - 1 ? (status === 'saving' ? 'Submitting...' : 'Submit assessment') : 'Continue'}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
