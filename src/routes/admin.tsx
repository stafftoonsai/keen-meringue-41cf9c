import { createFileRoute } from '@tanstack/react-router'
import { Search, ShieldCheck, Trash2 } from 'lucide-react'
import type { FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'

export const Route = createFileRoute('/admin')({ component: Admin })

type Lead = {
  id: number
  name: string
  email: string
  phone: string
  platform: string
  issueType: string
  country: string
  followers: string
  urgency: string
  status: string
  notes: string
  createdAt: string
}

function Admin() {
  const [authed, setAuthed] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [leads, setLeads] = useState<Lead[]>([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  async function load() {
    const res = await fetch('/api/admin/leads')
    if (res.status === 401) {
      setAuthed(false)
      return
    }
    if (res.ok) {
      setAuthed(true)
      setLeads(await res.json())
    }
  }

  useEffect(() => { void load() }, [])
  useEffect(() => {
    if (!authed) return
    const timer = window.setTimeout(() => void logout(), 30 * 60 * 1000)
    return () => window.clearTimeout(timer)
  }, [authed])

  async function login(event: FormEvent) {
    event.preventDefault()
    setError('')
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) })
    if (!res.ok) {
      setError('Login failed.')
      return
    }
    setAuthed(true)
    await load()
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    setAuthed(false)
  }

  async function updateLead(id: number, patch: Partial<Lead>) {
    const res = await fetch(`/api/admin/leads/${id}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(patch) })
    if (res.ok) await load()
  }

  async function deleteLead(id: number) {
    const res = await fetch(`/api/admin/leads/${id}`, { method: 'DELETE' })
    if (res.ok) setLeads(leads.filter((lead) => lead.id !== id))
  }

  const filtered = useMemo(() => leads.filter((lead) => {
    const text = `${lead.name} ${lead.email} ${lead.platform} ${lead.country}`.toLowerCase()
    return text.includes(query.toLowerCase()) && (filter === 'all' || lead.status === filter)
  }), [leads, query, filter])
  const stats = {
    total: leads.length,
    hot: leads.filter((l) => l.urgency === 'Critical').length,
    warm: leads.filter((l) => l.urgency === 'High').length,
    cold: leads.filter((l) => l.urgency === 'Normal').length,
    recovered: leads.filter((l) => l.status === 'recovered').length,
    countries: new Set(leads.map((l) => l.country)).size,
  }

  if (!authed) {
    return <main className="grid min-h-screen place-items-center bg-slate-950 p-4 text-white"><form onSubmit={login} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl backdrop-blur"><ShieldCheck className="text-cyan-300" /><h1 className="mt-5 text-3xl font-black">Recoveries.io Admin</h1><p className="mt-2 text-sm text-slate-300">Secure access required.</p><input className="mt-7 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none" placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} /><input className="mt-3 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><button className="mt-5 w-full rounded-full bg-cyan-300 px-5 py-3 font-black text-slate-950">Login</button>{error && <p className="mt-4 text-sm text-red-300">{error}</p>}</form></main>
  }

  return <main className="min-h-screen bg-[#f8fbff] p-4 text-slate-950 md:p-8"><div className="mx-auto max-w-7xl"><div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="font-bold uppercase tracking-[.22em] text-blue-600">Dashboard</p><h1 className="text-4xl font-black">Lead Command Center</h1></div><button onClick={logout} className="rounded-full border bg-white px-5 py-3 font-bold">Logout</button></div><div className="mt-8 grid gap-4 md:grid-cols-6">{Object.entries(stats).map(([k, v]) => <div key={k} className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm font-bold capitalize text-slate-500">{k}</p><p className="mt-2 text-3xl font-black">{v}</p></div>)}</div><div className="mt-8 rounded-3xl bg-white p-5 shadow-xl"><div className="flex flex-col gap-3 md:flex-row"><label className="flex flex-1 items-center gap-2 rounded-2xl border px-4"><Search size={18} /><input className="w-full py-3 outline-none" placeholder="Search leads" value={query} onChange={(e) => setQuery(e.target.value)} /></label><select className="rounded-2xl border px-4 py-3" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All statuses</option><option value="new">New</option><option value="hot">Hot</option><option value="warm">Warm</option><option value="cold">Cold</option><option value="recovered">Recovered</option></select></div><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[920px] text-left text-sm"><thead><tr className="border-b text-slate-500"><th className="p-3">Lead</th><th className="p-3">Case</th><th className="p-3">Urgency</th><th className="p-3">Status</th><th className="p-3">Notes</th><th className="p-3">Action</th></tr></thead><tbody>{filtered.map((lead) => <tr key={lead.id} className="border-b align-top"><td className="p-3"><b>{lead.name}</b><p>{lead.email}</p><p>{lead.phone}</p></td><td className="p-3"><b>{lead.platform}</b><p>{lead.issueType}</p><p>{lead.country} · {lead.followers}</p></td><td className="p-3">{lead.urgency}</td><td className="p-3"><select className="rounded-xl border px-3 py-2" value={lead.status} onChange={(e) => updateLead(lead.id, { status: e.target.value })}>{['new', 'hot', 'warm', 'cold', 'recovered'].map((s) => <option key={s}>{s}</option>)}</select></td><td className="p-3"><textarea className="min-h-20 w-64 rounded-xl border p-2" defaultValue={lead.notes} onBlur={(e) => updateLead(lead.id, { notes: e.target.value })} /></td><td className="p-3"><button onClick={() => deleteLead(lead.id)} className="rounded-xl border p-2 text-red-600"><Trash2 size={18} /></button></td></tr>)}</tbody></table></div></div></div></main>
}
