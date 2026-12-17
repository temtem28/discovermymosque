import { Link } from 'react-router-dom'
import { mosques } from '../data/mosques'
import { ArrowRight } from 'lucide-react'

export default function AroundPage() {
  return (
    <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-12">
        <p className="text-[#C7A977] text-sm font-medium mb-2">Beyond the mosque</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Around</h1>
        <p className="text-slate-400 max-w-2xl">What to eat, what to see and where to go near each mosque. Every mosque page has a full half-day itinerary.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mosques.map(m => (
          <div key={m.slug} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-lg mb-1">{m.nickname ?? m.name}</h2>
            <p className="text-sm text-slate-500 mb-4">{m.city} · Half-day from the mosque</p>
            <ul className="space-y-2 mb-5">
              {m.nearby.slice(0, 3).map(n => (
                <li key={n.name} className="flex items-center gap-3 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C7A977] flex-shrink-0" />
                  <span className="text-slate-300">{n.name}</span>
                  <span className="text-slate-500 ml-auto text-xs">{n.time}</span>
                </li>
              ))}
            </ul>
            <Link
              to={`/mosque/${m.slug}#itinerary`}
              className="inline-flex items-center gap-1 text-sm text-[#C7A977] hover:gap-2 transition-all"
            >
              Full itinerary <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </main>
  )
}
