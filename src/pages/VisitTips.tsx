export default function VisitTips() {
  const sections = [
    {
      id: 'dress-code',
      icon: '👗',
      title: 'Dress code',
      content: [
        { q: 'Women', a: 'Cover your hair (hijab or scarf), arms and legs. Long skirt or trousers, long-sleeved top. Most mosques provide free robes and headscarves at the entrance — but bringing your own is more comfortable.' },
        { q: 'Men', a: 'Long trousers required. No shorts. T-shirts are usually fine. Remove shoes before entering the prayer hall.' },
        { q: 'At the entrance', a: 'Shoes off before the prayer hall — there will be a rack. Keep feet clean. Some mosques provide plastic bags for your shoes.' },
        { q: 'Avoid', a: 'Transparent clothing, clothing with offensive graphics, shorts above the knee for anyone.' },
      ]
    },
    {
      id: 'hours',
      title: 'Opening hours & prayer times',
      icon: '🕐',
      content: [
        { q: 'General rule', a: 'Most Malaysian mosques welcome non-Muslim visitors Saturday to Thursday, in slots between the five daily prayers. Fridays are closed to non-Muslim visitors in the morning (Friday prayers are the most important of the week).' },
        { q: 'Typical visitor slots', a: 'Morning: 09:00–12:00. Afternoon: 14:00–16:00. Evening: 17:00–18:00. These vary by mosque — always check before visiting.' },
        { q: 'Prayer times', a: 'Five prayers daily: Fajr (before dawn), Dhuhr (midday), Asr (afternoon), Maghrib (sunset), Isha (night). The mosque closes to visitors 15–20 minutes before each prayer and reopens after.' },
        { q: 'Best time to visit', a: 'Morning (09:00–11:00) for the best light inside and fewest visitors. Avoid the Friday lunchtime prayer (12:00–14:00) on any day.' },
      ]
    },
    {
      id: 'photography',
      title: 'Photography',
      icon: '📸',
      content: [
        { q: 'Outside', a: 'Photography is generally allowed in the courtyard and exterior of all Malaysian mosques.' },
        { q: 'Inside the prayer hall', a: 'Allowed in most mosques, but be discreet. Never photograph worshippers without permission. Silence your phone.' },
        { q: 'During prayer', a: 'Do not photograph during prayer times. Wait outside.' },
        { q: 'Drones', a: 'Not allowed without written permission from the mosque authority.' },
      ]
    },
    {
      id: 'etiquette',
      title: 'Etiquette inside',
      icon: '🤝',
      content: [
        { q: 'Silence', a: 'Speak quietly. Silence your phone. No loud music.' },
        { q: 'Movement', a: 'Walk slowly and calmly. Do not cross in front of someone who is praying.' },
        { q: 'Greetings', a: 'If someone greets you with "Assalamu Alaikum", you can respond "Wa Alaikum Assalam". A simple smile and nod also works.' },
        { q: 'Women\'s section', a: 'Most Malaysian mosques have a separate women\'s section. Non-Muslim women can usually visit both areas during visitor hours — follow the guidance from the staff at the entrance.' },
        { q: 'Do not', a: 'Do not point feet toward the qibla (the direction of prayer, usually a wall with a niche called a mihrab). Do not enter if you smell of alcohol.' },
      ]
    },
    {
      id: 'access',
      title: 'Getting to mosques in Malaysia',
      icon: '🚗',
      content: [
        { q: 'By Grab', a: 'Grab (Southeast Asia\'s Uber) works well in all Malaysian cities. Most mosque visits pair well with a Grab ride. Expect RM 10–25 from city centres.' },
        { q: 'By train', a: 'KL\'s MRT and KTM Komuter reach near several mosques. KL Sentral is the hub for Masjid Negara (10 min walk) and Masjid Wilayah (Grab from here).' },
        { q: 'By car', a: 'Easiest for mosques outside KL (Shah Alam, Putrajaya, Klang). Parking is usually free at mosque compounds.' },
        { q: 'Outside KL', a: 'Zahir Mosque (Alor Setar), Crystal Mosque and Masjid Abidin (Terengganu), and Kampung Kling (Melaka) require intercity transport — ETS train, bus, or flight.' },
      ]
    },
  ]

  return (
    <main className="pt-24 pb-20 max-w-4xl mx-auto px-4">
      <div className="mb-12">
        <p className="text-[#C7A977] text-sm font-medium mb-2">Practical guide</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Visit Tips</h1>
        <p className="text-slate-400">Everything you need to visit a mosque in Malaysia — dress code, hours, etiquette, photography and getting there.</p>
      </div>

      {/* Quick nav */}
      <div className="flex flex-wrap gap-3 mb-12">
        {sections.map(s => (
          <a key={s.id} href={`#${s.id}`} className="text-sm bg-white/5 border border-white/10 hover:border-[#C7A977]/40 px-4 py-2 rounded-full transition-colors">
            {s.icon} {s.title}
          </a>
        ))}
      </div>

      <div className="space-y-16">
        {sections.map(s => (
          <section key={s.id} id={s.id}>
            <h2 className="text-2xl font-bold mb-6">{s.icon} {s.title}</h2>
            <div className="space-y-4">
              {s.content.map(item => (
                <div key={item.q} className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <p className="font-semibold text-sm text-[#C7A977] mb-1">{item.q}</p>
                  <p className="text-sm text-slate-300">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
