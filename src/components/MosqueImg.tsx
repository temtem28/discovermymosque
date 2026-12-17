import { useState } from 'react'
import { Landmark } from 'lucide-react'

interface Props {
  src?: string
  alt: string
  className?: string
}

export default function MosqueImg({ src, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#1a1f2e] to-[#0A0D14] ${className}`}
      >
        <Landmark className="w-10 h-10 text-[#C7A977]/40" />
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
}
