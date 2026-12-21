'use client'

import { useEffect } from 'react'
import OpeningAnimation from './OpeningAnimation'
import './motion.css'

export default function SiteMotion() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches || !('IntersectionObserver' in window)) return
    const seen = new WeakSet<Element>()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' })
    const selector = 'main section, .listing, .feature, .category, .vehicle-card, .property-card, .property-facts, .property-gallery'
    function register(root: ParentNode) {
      root.querySelectorAll(selector).forEach(el => {
        if (seen.has(el) || !el.getClientRects().length) return
        seen.add(el)
        const box = el.getBoundingClientRect()
        if (box.top > window.innerHeight) {
          el.classList.add('reveal-on-scroll')
          observer.observe(el)
        }
      })
    }
    register(document)
    const changes = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof Element) register(node.parentElement || node)
      }))
    })
    changes.observe(document.body, { childList: true, subtree: true })
    return () => { observer.disconnect(); changes.disconnect() }
  }, [])
  return <OpeningAnimation/>
}
