import { Heart } from 'lucide-react'
import { DONATE_TIERS, ENABLE_DONATE } from '../config'

export default function DonateBlock() {
  if (!ENABLE_DONATE) return null
  return (
    <div className="bg-gradient-to-r from-[#C7A977]/10 to-[#C7A977]/5 border border-[#C7A977]/20 rounded-3xl p-8 md:p-12 text-center">
      <Heart className="w-8 h-8 text-[#C7A977] mx-auto mb-4" />
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Help us scan more mosques in Malaysia</h2>
      <p className="text-slate-400 max-w-2xl mx-auto mb-6">
        This guide is free and ad-free. Optional donations help cover hosting and the travel costs of scanning more
        mosques across Malaysia, so we can publish them for everyone.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {DONATE_TIERS.map(t => (
          <a
            key={t.label}
            href={t.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C7A977]/15 hover:bg-[#C7A977]/25 border border-[#C7A977]/40 rounded-xl px-6 py-3 transition-colors"
          >
            <div className="font-semibold text-[#C7A977]">{t.label}</div>
            <div className="text-sm text-slate-300">{t.amount}</div>
          </a>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">Secure payment by Stripe.</p>
    </div>
  )
}
