'use client'

import { useEffect, useRef, useState } from 'react'
import './opening.css'

export default function OpeningAnimation() {
  const [visible, setVisible] = useState(false)
  const started = useRef(false)
  useEffect(() => {
    const key = '2el:intro:v2'
    try {
      if (!started.current && sessionStorage.getItem(key)) return
      started.current = true
      sessionStorage.setItem(key, 'seen')
    } catch { return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setVisible(true)
    const finish = () => setVisible(false)
    const timer = window.setTimeout(finish, 2350)
    window.addEventListener('pagehide', finish)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pagehide', finish)
    }
  }, [])
  if (!visible) return null
  return <div className="opening-screen" aria-hidden="true" onAnimationEnd={event => {
    if(event.target === event.currentTarget) setVisible(false)
  }}>
    <span className="opening-question">Elde neler var</span>
    <img className="opening-emblem" src="/header-brand.webp" alt="" fetchPriority="high"/>
  </div>
}
