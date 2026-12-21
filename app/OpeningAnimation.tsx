'use client'

import { useEffect, useState } from 'react'
import { CarFront, House } from 'lucide-react'
import { content } from './content'
import './opening.css'

export default function OpeningAnimation() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) { setVisible(false); return }
    const timer = window.setTimeout(() => setVisible(false), 2300)
    return () => window.clearTimeout(timer)
  }, [])
  if (!visible) return null
  return <div className="opening-screen" aria-hidden="true">
    <div className="opening-icons"><span><CarFront/></span><span><House/></span></div>
    <div className="opening-brand"><img src={content.logo} alt=""/></div>
  </div>
}
