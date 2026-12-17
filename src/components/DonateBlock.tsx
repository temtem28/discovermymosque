import { Heart } from 'lucide-react'
import { DONATE_URL } from '../config'

export default function DonateBlock() {
  return (
    <div className="bg-gradient-to-r from-[#C7A977]/10 to-[#C7A977]/5 border border-[#C7A977]/20 rounded-3xl p-8 md:p-12 text-center">
      <Heart className="w-8 h-8 text-[#C7A977] mx-auto mb-4" />
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Help us scan more mosques in Malaysia</h2>
      <p className="text-slate-400 max-w-2xl mx-auto mb-6">
        This guide is free and ad-free. Optional donations help cover hosting and the travel costs of scanning more
        mosques across Malaysia, so we can publish them for everyone.
      </p>
      {DONATE_URL ? (
        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#C7A977] text-[#0A0D14] font-semibold px-6 py-3 rounded-xl hover:bg-[#E8D5B7] transition-colors"
        >
          Support the project
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 border border-white/15 text-slate-400 px-6 py-3 rounded-xl">
          Donations open soon
        </span>
      )}
    </div>
  )
}
