import { Link } from 'react-router-dom'
import { mosques } from '../data/mosques'
import { usePassport } from '../hooks/usePassport'
import MosqueImg from '../components/MosqueImg'
import { ArrowRight } from 'lucide-react'

export default function PassportPage() {
  const { stamps, hasStamp } = usePassport()

  const shareText = `I've visited ${stamps.length} mosque${stamps.length !== 1 ? 's' : ''} on DiscoverMyMosque Malaysia! 🕌 #DiscoverMyMosque`
  const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' https://discovermymosque.com/play')}`

  return (
    <main className="pt-24 pb-20 max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🕌</div>
        <h1 className="text-4xl font-bold mb-3">Your Mosque Passport</h1>
        <p className="text-slate-400">Explore a mosque and open its 360° tour to earn a stamp. Saved in your browser — no account needed.</p>
        <div className="mt-4 inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-5 py-2">
          <span className="text-2xl font-bold text-[#C7A977]">{stamps.length}</span>
          <span className="text-sm text-slate-400">/ {mosques.length} mosques visited</span>
        </div>
      </div>

      {stamps.length > 0 && (
        <div className="mb-10 text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Share on WhatsApp
          </a>
        </div>
      )}

      {/* Progress bar */}
      <div className="relative h-3 bg-white/10 rounded-full overflow-hidden mb-12">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#C7A977] to-[#E8D5B7] rounded-full transition-all duration-700"
          style={{ width: `${(stamps.length / mosques.length) * 100}%` }}
        />
      </div>

      {/* Grid of stamps */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {mosques.map(m => {
          const stamped = hasStamp(m.slug)
          const stampData = stamps.find(s => s.slug === m.slug)
          return (
            <Link
              key={m.slug}
              to={`/mosque/${m.slug}`}
              className={`relative rounded-2xl overflow-hidden border transition-all ${
                stamped ? 'border-[#C7A977]/50 opacity-100' : 'border-white/10 opacity-50 grayscale hover:opacity-70 hover:grayscale-0'
              }`}
            >
              <div className="aspect-square">
                <MosqueImg src={m.heroImage} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-xs font-semibold leading-tight">{m.nickname ?? m.name}</p>
                <p className="text-xs text-slate-400">{m.city}</p>
                {stamped && stampData && (
                  <p className="text-xs text-[#C7A977] mt-1">
                    ✓ {new Date(stampData.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                )}
              </div>
              {stamped && (
                <div className="absolute top-3 right-3 text-2xl">🕌</div>
              )}
              {!stamped && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs text-slate-400 bg-black/50 px-2 py-1 rounded">Not yet visited</span>
                </div>
              )}
            </Link>
          )
        })}
      </div>

      {stamps.length === 0 && (
        <div className="text-center mt-12">
          <p className="text-slate-400 mb-6">Start by exploring a mosque and opening its 360° virtual tour.</p>
          <Link to="/mosques" className="inline-flex items-center gap-2 bg-[#C7A977] text-[#0A0D14] font-semibold px-6 py-3 rounded-xl hover:bg-[#E8D5B7] transition-colors">
            Browse mosques <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </main>
  )
}
