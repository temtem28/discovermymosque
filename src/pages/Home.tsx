import { Link } from 'react-router-dom'
import { MapPin, Stamp, ArrowRight } from 'lucide-react'
import { mosques } from '../data/mosques'
import MosqueImg from '../components/MosqueImg'
import DonateBlock from '../components/DonateBlock'
import { ENABLE_VOTE, ENABLE_DONATE } from '../config'

const featured = mosques.slice(0, 4)

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${featured[0].heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D14]/60 via-[#0A0D14]/40 to-[#0A0D14]" />
        <div className="relative text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#C7A977]/10 border border-[#C7A977]/30 rounded-full px-4 py-1.5 mb-6 text-sm text-[#C7A977]">
            <MapPin className="w-3.5 h-3.5" />
            Malaysia — Free guide, no account needed
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Explore Malaysia's
            <span className="block bg-gradient-to-r from-[#C7A977] to-[#E8D5B7] bg-clip-text text-transparent">
              Most Beautiful Mosques
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            History, architecture, visit tips and what to eat nearby — for every major mosque in Malaysia. No ads, no account, completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/mosques"
              className="inline-flex items-center gap-2 bg-[#C7A977] text-[#0A0D14] font-semibold px-6 py-3 rounded-xl hover:bg-[#E8D5B7] transition-colors"
            >
              See all mosques <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/play"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/5 transition-colors"
            >
              <Stamp className="w-4 h-4" /> Get your passport
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
          {[
            { n: '9', label: 'Mosques covered' },
            { n: 'Free', label: 'Always' },
            { n: '100%', label: 'Malaysia' },
          ].map(s => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-[#C7A977]">{s.n}</div>
              <div className="text-xs text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured mosques */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#C7A977] text-sm font-medium mb-2">Start here</p>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Mosques</h2>
          </div>
          <Link to="/mosques" className="text-sm text-slate-400 hover:text-white flex items-center gap-1">
            All mosques <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map(m => (
            <Link
              key={m.slug}
              to={`/mosque/${m.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-[#C7A977]/40 transition-all"
            >
              <div className="aspect-video overflow-hidden">
                <MosqueImg
                  src={m.heroImage}
                  alt={m.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-[#C7A977] mb-2">
                  <MapPin className="w-3 h-3" /> {m.city}, {m.state}
                </div>
                <h3 className="font-bold text-lg mb-1">{m.nickname ?? m.name}</h3>
                <p className="text-sm text-slate-400">{m.tagline}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm text-[#C7A977] group-hover:gap-2 transition-all">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Passport teaser */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="bg-gradient-to-r from-[#C7A977]/10 to-[#C7A977]/5 border border-[#C7A977]/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
          <div className="text-6xl">🕌</div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Collect your Mosque Passport</h2>
            <p className="text-slate-400 mb-5">Explore a mosque, earn a stamp. No account, no login — your passport lives in your browser.</p>
            <Link
              to="/play"
              className="inline-flex items-center gap-2 bg-[#C7A977]/20 hover:bg-[#C7A977]/30 border border-[#C7A977]/40 text-[#C7A977] font-semibold px-6 py-3 rounded-xl transition-all"
            >
              <Stamp className="w-4 h-4" /> Start your passport
            </Link>
          </div>
        </div>
      </section>

      {/* Vote teaser */}
      {ENABLE_VOTE && <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
          <div className="text-6xl">🗳️</div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Which mosque should we add next?</h2>
            <p className="text-slate-400 mb-5">More mosques are on the way. Vote for the one you want to explore, and get an email when it goes live.</p>
            <Link
              to="/vote"
              className="inline-flex items-center gap-2 bg-[#C7A977] text-[#0A0D14] font-semibold px-6 py-3 rounded-xl hover:bg-[#E8D5B7] transition-colors"
            >
              Cast your vote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>}

      {/* Visit tips teaser */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '👗', title: 'What to wear', desc: 'Dress codes vary. Here\'s what to bring for every type of mosque.', href: '/visit-tips#dress-code' },
            { icon: '🕐', title: 'Best times to visit', desc: 'Opening hours, prayer times, and when to avoid the crowds.', href: '/visit-tips#hours' },
            { icon: '📸', title: 'Photography rules', desc: 'What you can and can\'t photograph — by mosque and area.', href: '/visit-tips#photography' },
          ].map(tip => (
            <Link key={tip.title} to={tip.href} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all group">
              <div className="text-3xl mb-3">{tip.icon}</div>
              <h3 className="font-semibold mb-2 group-hover:text-[#C7A977] transition-colors">{tip.title}</h3>
              <p className="text-sm text-slate-400">{tip.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Stories teaser */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#C7A977] text-sm font-medium mb-2">Go deeper</p>
            <h2 className="text-2xl md:text-3xl font-bold">Stories</h2>
          </div>
          <Link to="/stories" className="text-sm text-slate-400 hover:text-white flex items-center gap-1">
            All stories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Can non-Muslims visit mosques in Malaysia?', excerpt: 'Yes — most welcome visitors. Here\'s the practical guide.', href: '/stories/non-muslims-visiting-mosques-malaysia', tag: 'Visit guide' },
            { title: 'The Pink Mosque: why Putra is Malaysia\'s most photographed', excerpt: 'Rose granite, a lakeside setting, and a 48m dome. The story behind the icon.', href: '/stories/putra-mosque-pink-mosque-malaysia', tag: 'Architecture' },
            { title: 'The Blue Mosque vs the Pink Mosque — which to visit?', excerpt: 'Two of Malaysia\'s most iconic mosques, 40 km apart. How to choose.', href: '/stories/blue-mosque-vs-pink-mosque-malaysia', tag: 'Comparison' },
          ].map(s => (
            <Link key={s.title} to={s.href} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all group flex flex-col gap-3">
              <span className="text-xs text-[#C7A977] border border-[#C7A977]/30 rounded-full px-2 py-0.5 w-fit">{s.tag}</span>
              <h3 className="font-semibold leading-snug group-hover:text-[#C7A977] transition-colors">{s.title}</h3>
              <p className="text-sm text-slate-400 flex-1">{s.excerpt}</p>
              <span className="text-sm text-[#C7A977] flex items-center gap-1">
                Read <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {ENABLE_DONATE && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          <DonateBlock />
        </section>
      )}
    </main>
  )
}
