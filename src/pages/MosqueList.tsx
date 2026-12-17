import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import { mosques } from '../data/mosques'
import { usePassport } from '../hooks/usePassport'

export default function MosqueList() {
  const { hasStamp } = usePassport()

  return (
    <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-12">
        <p className="text-[#C7A977] text-sm font-medium mb-2">Malaysia</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">All Mosques</h1>
        <p className="text-slate-400 max-w-2xl">
          {mosques.length} mosques with virtual tours, history, architecture, visit tips and what to eat nearby.
          No account needed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mosques.map(m => (
          <Link
            key={m.slug}
            to={`/mosque/${m.slug}`}
            className="group bg-white/5 border border-white/10 hover:border-[#C7A977]/40 rounded-2xl overflow-hidden transition-all"
          >
            <div className="aspect-video overflow-hidden relative">
              <img
                src={m.heroImage}
                alt={m.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {hasStamp(m.slug) && (
                <div className="absolute top-3 right-3 bg-[#C7A977] text-[#0A0D14] text-xs font-bold px-2 py-1 rounded-full">
                  ✓ Stamped
                </div>
              )}
              {m.matterportId && (
                <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                  360° Tour
                </div>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1 text-xs text-[#C7A977] mb-2">
                <MapPin className="w-3 h-3" /> {m.city} · {m.year}
              </div>
              <h2 className="font-bold text-base mb-1">{m.nickname ?? m.name}</h2>
              <p className="text-sm text-slate-400 line-clamp-2">{m.tagline}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm text-[#C7A977] group-hover:gap-2 transition-all">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
