import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Compass } from 'lucide-react'
import { ENABLE_VOTE } from '../config'

const links = [
  { href: '/map', label: 'Map' },
  { href: '/mosques', label: 'Mosques' },
  { href: '/around', label: 'Around' },
  { href: '/stories', label: 'Stories' },
  { href: '/visit-tips', label: 'Visit Tips' },
  { href: '/play', label: 'Play' },
  ...(ENABLE_VOTE ? [{ href: '/vote', label: 'Vote' }] : []),
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0D14]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg" onClick={() => setOpen(false)}>
          <Compass className="w-5 h-5 text-[#C7A977]" />
          <span>DiscoverMyMosque</span>
          <span className="hidden sm:inline text-xs text-slate-500 font-normal ml-1">Malaysia</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link
              key={l.href}
              to={l.href}
              className={`text-sm transition-colors ${pathname.startsWith(l.href) ? 'text-[#C7A977]' : 'text-slate-400 hover:text-white'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-slate-400" onClick={() => setOpen(v => !v)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0A0D14] border-t border-white/5 px-4 py-4 flex flex-col gap-4">
          {links.map(l => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              className={`text-base ${pathname.startsWith(l.href) ? 'text-[#C7A977]' : 'text-slate-300'}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
