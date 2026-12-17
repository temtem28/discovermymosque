import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { mosques } from '../data/mosques'

export default function MapPage() {
  return (
    <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-10">
        <p className="text-[#C7A977] text-sm font-medium mb-2">Malaysia</p>
        <h1 className="text-4xl font-bold mb-3">Map</h1>
        <p className="text-slate-400">All {mosques.length} mosques on the map. Interactive map coming soon.</p>
      </div>

      {/* Static list grouped by region until map is integrated */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 text-center">
        <p className="text-slate-400 text-sm">Interactive map (Leaflet/MapLibre) — coming in next update.</p>
        <p className="text-xs text-slate-500 mt-1">Coordinates are stored and ready.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mosques.map(m => (
          <Link
            key={m.slug}
            to={`/mosque/${m.slug}`}
            className="flex items-center gap-4 bg-white/5 border border-white/10 hover:border-[#C7A977]/40 rounded-xl px-5 py-4 transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-[#C7A977]/20 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-[#C7A977]" />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{m.nickname ?? m.name}</p>
              <p className="text-xs text-slate-500">{m.city}, {m.state}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
