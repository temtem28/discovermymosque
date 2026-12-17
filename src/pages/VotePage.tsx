import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MapPin, Check } from 'lucide-react'
import { comingSoon } from '../data/comingSoon'
import DonateBlock from '../components/DonateBlock'
import { GOOGLE_FORM } from '../config'

const VOTE_KEY = 'dmm_vote_v1'

export default function VotePage() {
  const [params] = useSearchParams()
  const initial = params.get('pick')
  const [choice, setChoice] = useState<string | null>(
    () => localStorage.getItem(VOTE_KEY) ?? (comingSoon.some(m => m.slug === initial) ? initial : null),
  )
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [done, setDone] = useState(() => localStorage.getItem(VOTE_KEY) !== null)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!choice) return setError('Pick a mosque first.')
    if (email && !consent) return setError('Please tick the box to receive the email.')
    const payload = { mosque: choice, email: email && consent ? email : null, at: new Date().toISOString() }
    try {
      if (GOOGLE_FORM.action) {
        const body = new URLSearchParams()
        body.set(GOOGLE_FORM.mosqueEntry, comingSoon.find(m => m.slug === choice)?.name ?? choice)
        if (payload.email) body.set(GOOGLE_FORM.emailEntry, payload.email)
        await fetch(GOOGLE_FORM.action, { method: 'POST', mode: 'no-cors', body })
      }
      localStorage.setItem(VOTE_KEY, choice)
      setDone(true)
    } catch {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <main className="pt-24 pb-20 max-w-3xl mx-auto px-4">
      <p className="text-[#C7A977] text-sm font-medium mb-2">Malaysia</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Which mosque next?</h1>
      <p className="text-slate-400 mb-8">
        These Malaysian mosques are scanned and waiting. Vote for the one you want to explore first. Optionally leave
        your email and we will tell you when it is published.
      </p>

      {done ? (
        <div className="bg-white/5 border border-[#C7A977]/30 rounded-2xl p-6 mb-10 flex items-start gap-3">
          <Check className="w-5 h-5 text-[#C7A977] mt-0.5" />
          <div>
            <p className="font-semibold">Thanks, your vote is in.</p>
            <p className="text-sm text-slate-400">
              You picked {comingSoon.find(m => m.slug === choice)?.name}. One vote per browser.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="mb-10">
          <div className="grid gap-3 mb-6">
            {comingSoon.map(m => (
              <label
                key={m.slug}
                className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                  choice === m.slug ? 'border-[#C7A977] bg-[#C7A977]/10' : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <input
                  type="radio"
                  name="mosque"
                  checked={choice === m.slug}
                  onChange={() => setChoice(m.slug)}
                  className="accent-[#C7A977]"
                />
                <div>
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-sm text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {m.city}, {m.state}
                  </div>
                </div>
              </label>
            ))}
          </div>

          <label className="block text-sm text-slate-300 mb-2" htmlFor="email">
            Email me when it is live (optional)
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-3 focus:outline-none focus:border-[#C7A977]"
          />
          <label className="flex items-start gap-2 text-xs text-slate-400 mb-6">
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-0.5 accent-[#C7A977]" />
            I agree to receive one email when my chosen mosque is published. No newsletter, no sharing of my address.
          </label>

          {error && <p className="text-sm text-red-400 mb-3">{error}</p>}
          <button type="submit" className="bg-[#C7A977] text-[#0A0D14] font-semibold px-6 py-3 rounded-xl hover:bg-[#E8D5B7] transition-colors">
            Submit my vote
          </button>
        </form>
      )}

      <DonateBlock />
    </main>
  )
}
