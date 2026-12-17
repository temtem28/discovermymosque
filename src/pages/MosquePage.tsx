import { useParams, Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { MapPin, Clock, Users, Camera, ChevronRight, Play } from 'lucide-react'
import { getMosque } from '../data/mosques'
import { usePassport } from '../hooks/usePassport'
import MosqueImg from '../components/MosqueImg'

export default function MosquePage() {
  const { slug } = useParams<{ slug: string }>()
  const mosque = getMosque(slug ?? '')
  const [tourOpen, setTourOpen] = useState(false)
  const { stamp, hasStamp } = usePassport()

  if (!mosque) return <Navigate to="/mosques" replace />

  const handleOpenTour = () => {
    setTourOpen(true)
    stamp(mosque.slug, mosque.nickname ?? mosque.name)
  }

  return (
    <main className="pt-16">
      {/* Hero */}
      <div className="relative h-[50vh] overflow-hidden">
        <MosqueImg src={mosque.heroImage} alt={mosque.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-[#C7A977] mb-2">
            <Link to="/mosques" className="hover:underline">Mosques</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Malaysia</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-1">{mosque.nickname ?? mosque.name}</h1>
          {mosque.nickname && <p className="text-slate-400">{mosque.name}</p>}
          <div className="flex items-center gap-4 mt-3 text-sm text-slate-400">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{mosque.city}, {mosque.state}</span>
            <span>Built {mosque.year}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* Virtual tour */}
        {mosque.matterportId && (
          <div className="mb-12">
            {tourOpen ? (
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={`https://my.matterport.com/show/?m=${mosque.matterportId}&play=1&qs=1&brand=0`}
                  className="absolute inset-0 w-full h-full rounded-2xl"
                  allowFullScreen
                  title={`Virtual tour of ${mosque.name}`}
                />
              </div>
            ) : (
              <button
                onClick={handleOpenTour}
                className="relative w-full aspect-video rounded-2xl overflow-hidden group"
              >
                <MosqueImg src={mosque.heroImage} alt={mosque.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-[#C7A977] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-[#0A0D14] ml-1" />
                  </div>
                  <span className="text-white font-semibold">Start 360° Virtual Tour</span>
                  {hasStamp(mosque.slug)
                    ? <span className="text-xs text-[#C7A977]">✓ Stamp already in your passport</span>
                    : <span className="text-xs text-slate-300">Opens tour & stamps your passport</span>
                  }
                </div>
              </button>
            )}
          </div>
        )}

        {/* 30-second summary */}
        <section className="mb-10">
          <div className="bg-[#C7A977]/10 border border-[#C7A977]/20 rounded-2xl p-6">
            <p className="text-sm text-[#C7A977] font-medium mb-2">In 30 seconds</p>
            <p className="text-slate-200 leading-relaxed">{mosque.summary}</p>
          </div>
        </section>

        {/* History */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">History</h2>
          <p className="text-slate-300 leading-relaxed">{mosque.history}</p>
        </section>

        {/* Architecture */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Architecture</h2>
          <p className="text-slate-300 leading-relaxed mb-6">{mosque.architecture}</p>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <p className="text-sm text-slate-400 mb-3">3 details to find in the 360° tour</p>
            <ul className="space-y-3">
              {mosque.details.map((d, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#C7A977]/20 text-[#C7A977] text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-slate-300 text-sm">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Culture & food */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Culture & What to Eat Nearby</h2>
          <p className="text-slate-300 leading-relaxed mb-6">{mosque.culture}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {mosque.food.map(f => (
              <div key={f.name} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="font-medium text-sm mb-1">{f.name}</p>
                <p className="text-xs text-[#C7A977] mb-2">{f.distance}</p>
                <p className="text-xs text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Visit info */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Planning Your Visit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: <Users className="w-5 h-5" />, label: 'Non-Muslims', text: mosque.visit.nonMuslims },
              { icon: <Clock className="w-5 h-5" />, label: 'Opening hours', text: mosque.visit.hours },
              { icon: <Camera className="w-5 h-5" />, label: 'Dress code', text: mosque.visit.dress },
              { icon: <MapPin className="w-5 h-5" />, label: 'Getting there', text: mosque.visit.access },
            ].map(item => (
              <div key={item.label} className="bg-white/5 border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-2 text-[#C7A977] mb-2">
                  {item.icon}
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
                <p className="text-sm text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Nearby */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">5 Places Nearby</h2>
          <div className="space-y-3">
            {mosque.nearby.map(n => (
              <div key={n.name} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-5 py-4">
                <div className="flex-1">
                  <p className="font-medium text-sm">{n.name}</p>
                  <p className="text-xs text-slate-500">{n.type}</p>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <div>{n.distance}</div>
                  <div>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Half-day itinerary */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Half-Day Itinerary</h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <p className="text-slate-300 leading-relaxed">{mosque.halfDayItinerary}</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {mosque.faq.map(item => (
              <div key={item.q} className="bg-white/5 border border-white/10 rounded-xl p-5" itemScope itemType="https://schema.org/Question">
                <h3 className="font-semibold mb-2" itemProp="name">{item.q}</h3>
                <div itemScope itemType="https://schema.org/Answer">
                  <p className="text-sm text-slate-400" itemProp="text">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Passport CTA */}
        <div className="mt-12 bg-gradient-to-r from-[#C7A977]/10 to-transparent border border-[#C7A977]/20 rounded-2xl p-6 flex items-center gap-4">
          <span className="text-4xl">🕌</span>
          <div>
            {hasStamp(mosque.slug) ? (
              <>
                <p className="font-semibold text-[#C7A977]">✓ Stamp collected!</p>
                <p className="text-sm text-slate-400">This mosque is in your passport. <Link to="/play" className="text-[#C7A977] hover:underline">See your passport →</Link></p>
              </>
            ) : (
              <>
                <p className="font-semibold">Add to your passport</p>
                <p className="text-sm text-slate-400">Open the 360° tour to earn your stamp. <Link to="/play" className="text-[#C7A977] hover:underline">See passport →</Link></p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
