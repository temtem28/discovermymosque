import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { ENABLE_VOTE } from '../config'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24 py-12 text-center text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-white font-semibold">
          <Compass className="w-4 h-4 text-[#C7A977]" />
          DiscoverMyMosque Malaysia
        </div>
        <p>A free guide to Malaysia's mosques and what's around them.</p>
        <p className="text-xs text-slate-600">Cultural & educational platform — virtual visits only. No affiliation with any mosque administration.</p>
        <div className="flex gap-6 text-xs">
          <Link to="/mosques" className="hover:text-white">Mosques</Link>
          <Link to="/stories" className="hover:text-white">Stories</Link>
          <Link to="/visit-tips" className="hover:text-white">Visit Tips</Link>
          <Link to="/play" className="hover:text-white">Play</Link>
          {ENABLE_VOTE && <Link to="/vote" className="hover:text-white">Vote</Link>}
        </div>
      </div>
    </footer>
  )
}
