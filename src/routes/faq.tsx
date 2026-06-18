import { createFileRoute } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/faq')({ component: FAQPage })

const faqs = [
  ['Can Recoveries.io guarantee account recovery?', 'No legitimate recovery provider can guarantee a platform decision. Recoveries.io focuses on eligibility review, documentation quality, account security, and the strongest available recovery path.'],
  ['Which platforms are supported?', 'Recoveries.io supports Instagram, Facebook, WhatsApp, TikTok, YouTube, LinkedIn, X, Meta Business Manager, disabled accounts, hacked accounts, and suspended accounts.'],
  ['Do you ask for passwords?', 'No. The assessment never asks for your password. Specialists only request information needed to understand ownership, issue type, urgency, and recovery eligibility.'],
  ['How fast is the case review?', 'Intake is available 24/7. Response time depends on urgency, case completeness, and specialist availability. Critical business and creator cases are prioritized.'],
  ['Is lead data protected?', 'Yes. Submissions are validated server-side, stored in Netlify Database, and accessible only through protected admin routes with signed HTTP-only sessions.'],
]

function FAQPage() {
  const [open, setOpen] = useState(0)
  return (
    <main className="min-h-screen bg-[#f8fbff] px-4 py-24 text-slate-950">
      <section className="mx-auto max-w-3xl">
        <a href="/" className="text-sm font-bold text-blue-600">Recoveries.io</a>
        <h1 className="mt-6 text-5xl font-black tracking-tight">Frequently Asked Questions</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">Answers about secure account recovery assessments, supported platforms, and how Recoveries.io handles cases.</p>
        <div className="mt-10 space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
              <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between p-5 text-left font-black">
                {question}
                <ChevronDown className={`transition ${open === index ? 'rotate-180' : ''}`} />
              </button>
              {open === index && <p className="px-5 pb-5 leading-7 text-slate-600">{answer}</p>}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
