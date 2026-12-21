'use client'

import { useEffect, useState } from 'react'
import './opening.css'

export default function OpeningAnimation() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) {
      setVisible(false)
      return
    }
    const timer = window.setTimeout(() => setVisible(false), 1900)
    const onChange = () => { if (preference.matches) setVisible(false) }
    preference.addEventListener('change', onChange)
    return () => {
      window.clearTimeout(timer)
      preference.removeEventListener('change', onChange)
    }
  }, [])

  if (!visible) return null

  return <div className="opening-drive" aria-hidden="true">
    <div className="opening-road"/>
    <div className="opening-car">
      <svg viewBox="0 0 420 170" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 108 38 83 104 70 153 30Q164 22 183 22H252Q274 24 292 44L321 73 375 84Q397 90 401 111L398 125H24Z" fill="#F5BE25" stroke="#9A650A" strokeWidth="3" strokeLinejoin="round"/>
        <path d="m120 69 40-35q7-5 20-5h19v40Zm88-40h43q16 2 30 18l20 22h-93Z" fill="#17263B" stroke="#FFE39A" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M34 96 98 84l226-5 61 13M112 76l-5 39m97-40v42m106-41 17 39" stroke="#AD7610" strokeWidth="2"/>
        <path d="M19 112h381v13H22Z" fill="#26334A"/>
        <path d="m369 91 22 6 6 11-27-4Z" fill="#FFF2B7"/>
        <path d="m28 91 15-5-5 14-16 4Z" fill="#B83A25"/>
        <path d="M176 83h19m79 0h19" stroke="#76500E" strokeWidth="4" strokeLinecap="round"/>
        {[91, 331].map(x => <g key={x} transform={`translate(${x} 123)`}>
          <circle r="28" fill="#182033" stroke="#0B1323" strokeWidth="3"/>
          <g className="opening-wheel">
            <circle r="17" fill="#AAB6C7" stroke="#596779" strokeWidth="3"/>
            <path d="M0-14V14M-14 0H14M-10-10l20 20m0-20-20 20" stroke="#536277" strokeWidth="3"/>
            <circle r="5" fill="#E3E8EF"/>
          </g>
        </g>)}
      </svg>
    </div>
  </div>
}
