import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const stories = [
  {
    slug: 'non-muslims-visiting-mosques-malaysia',
    title: 'Can non-Muslims visit mosques in Malaysia?',
    excerpt: 'Yes — most Malaysian mosques welcome respectful non-Muslim visitors. Here\'s the practical guide on etiquette, dress code, timing and what to expect.',
    tag: 'Visit guide',
    readTime: '4 min',
  },
  {
    slug: 'putra-mosque-pink-mosque-malaysia',
    title: 'The Pink Mosque: why Putra is Malaysia\'s most photographed',
    excerpt: 'Rose granite from Iran, a 48-metre dome, and a lakeside setting in Putrajaya. The story behind the icon.',
    tag: 'Architecture',
    readTime: '5 min',
  },
  {
    slug: 'blue-mosque-vs-pink-mosque-malaysia',
    title: 'Blue Mosque vs Pink Mosque Malaysia — which to visit?',
    excerpt: 'Two of Malaysia\'s most iconic mosques, 40 km apart. Both open to visitors. How to choose — or visit both in one day.',
    tag: 'Comparison',
    readTime: '4 min',
  },
  {
    slug: 'things-to-do-near-blue-mosque-shah-alam',
    title: 'Things to do near the Blue Mosque Shah Alam',
    excerpt: 'Shah Alam has more than just the mosque. Lake Gardens, I-City and local food spots — a full day guide.',
    tag: 'Around',
    readTime: '5 min',
  },
  {
    slug: 'putrajaya-day-trip-from-kl',
    title: 'Putrajaya day trip from Kuala Lumpur',
    excerpt: 'Malaysia\'s admin capital has the Pink Mosque, a lakeside boulevard and a botanical garden — all 25 km from KL.',
    tag: 'Day trip',
    readTime: '6 min',
  },
  {
    slug: 'mosques-kuala-lumpur-guide',
    title: 'The best mosques in Kuala Lumpur to visit',
    excerpt: 'Masjid Negara, Masjid Wilayah, Masjid Jamek — a guide to KL\'s most significant mosques for visitors.',
    tag: 'City guide',
    readTime: '6 min',
  },
]

export default function StoriesPage() {
  return (
    <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-12">
        <p className="text-[#C7A977] text-sm font-medium mb-2">Go deeper</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Stories</h1>
        <p className="text-slate-400 max-w-2xl">History, architecture, travel guides and comparisons — everything around Malaysia's mosques.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map(s => (
          <Link
            key={s.slug}
            to={`/stories/${s.slug}`}
            className="group bg-white/5 border border-white/10 hover:border-[#C7A977]/30 rounded-2xl p-6 flex flex-col gap-3 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#C7A977] border border-[#C7A977]/30 rounded-full px-2 py-0.5">{s.tag}</span>
              <span className="text-xs text-slate-500">{s.readTime} read</span>
            </div>
            <h2 className="font-semibold leading-snug group-hover:text-[#C7A977] transition-colors">{s.title}</h2>
            <p className="text-sm text-slate-400 flex-1">{s.excerpt}</p>
            <span className="inline-flex items-center gap-1 text-sm text-[#C7A977] group-hover:gap-2 transition-all">
              Read <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </main>
  )
}
