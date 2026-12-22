import { ArrowLeftRight } from 'lucide-react'

export function KiyaslaMark({ light = false }: { light?: boolean }) {
  return <span className={'kiyasla-mark' + (light ? ' kiyasla-mark-light' : '')} aria-hidden="true"><ArrowLeftRight size={20} strokeWidth={2.7}/></span>
}
export function KiyaslaBrand({ light = false }: { light?: boolean }) {
  return <span className="kiyasla-brand"><KiyaslaMark light={light}/><span>Kıyas<span className="kiyasla-accent">la</span></span></span>
}
