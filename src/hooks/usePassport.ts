import { useState, useEffect } from 'react'

interface Stamp {
  slug: string
  name: string
  date: string
}

const KEY = 'dmm_passport_v1'

export function usePassport() {
  const [stamps, setStamps] = useState<Stamp[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(stamps))
  }, [stamps])

  const stamp = (slug: string, name: string) => {
    setStamps(prev => {
      if (prev.find(s => s.slug === slug)) return prev
      return [...prev, { slug, name, date: new Date().toISOString() }]
    })
  }

  const hasStamp = (slug: string) => stamps.some(s => s.slug === slug)

  return { stamps, stamp, hasStamp }
}
