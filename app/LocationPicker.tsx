'use client'
import { useEffect, useRef, useState } from 'react'
import { MapPin, ChevronDown, LocateFixed, X, Check } from 'lucide-react'
import { provinces, readProvince, saveProvince, nearestProvince } from './location'

export default function LocationPicker({ onChange }: { onChange: (city: string) => void }) {
  const [city,setCity] = useState('')
  const [draft,setDraft] = useState('')
  const [busy,setBusy] = useState(false)
  const [message,setMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const attempt = useRef(0)
  useEffect(() => { setCity(readProvince()); return () => { attempt.current++ } }, [])
  function show() { setDraft(city); setMessage(''); setBusy(false); dialog.current?.showModal() }
  function detect() {
    if (!navigator.geolocation) { setMessage('Cihazınız konum özelliğini desteklemiyor. İl seçebilirsiniz.'); return }
    const ticket = ++attempt.current
    setBusy(true); setMessage('')
    navigator.geolocation.getCurrentPosition(({coords}) => {
      if (ticket !== attempt.current) return
      setBusy(false)
      const suggested = nearestProvince(coords.latitude,coords.longitude)
      if (suggested) { setDraft(suggested); setMessage('Yaklaşık konum: ' + suggested + '. İl doğruysa uygula; değilse listeden değiştir.') }
      else setMessage('Yakın bir il belirlenemedi. Lütfen listeden seçin.')
    }, error => {
      if (ticket !== attempt.current) return
      setBusy(false)
      setMessage(error.code === 1 ? 'Konum izni verilmedi. Elle il seçebilirsiniz.' : 'Konum alınamadı. Tekrar deneyin veya listeden seçin.')
    }, {enableHighAccuracy:false, timeout:12000, maximumAge:60000})
  }
  function close() { attempt.current++; setBusy(false) }
  function apply() {
    setCity(draft); saveProvince(draft); dialog.current?.close(); onChange(draft)
  }
  return <>
    <button className="premium-location" type="button" aria-haspopup="dialog" onClick={show}><MapPin size={24}/><span>{city || 'Türkiye'}</span><ChevronDown size={15}/></button>
    <dialog ref={dialog} className="location-dialog" aria-labelledby="location-title" onClose={close} onClick={e => { if(e.target===e.currentTarget) dialog.current?.close() }}>
      <button className="location-close" aria-label="Kapat" onClick={() => dialog.current?.close()}><X size={21}/></button>
      <h2 id="location-title">Konum seç</h2>
      <p>İlanları görmek istediğiniz ili belirleyin.</p>
      <button className="location-gps" type="button" disabled={busy} onClick={detect}><LocateFixed size={22}/>{busy ? 'Konum aranıyor…' : 'Konumumu bul'}</button>
      <small>Konumunuz yalnızca cihazınızda yaklaşık il önerisi için kullanılır.</small>
      <form onSubmit={e => {e.preventDefault(); apply()}}>
        <label htmlFor="location-province">İl</label>
        <select id="location-province" value={draft} onChange={e => { close(); setDraft(e.target.value); setMessage('') }}><option value="">Türkiye (tüm iller)</option>{provinces.map(name => <option key={name} value={name}>{name}</option>)}</select>
        {message && <p className="location-message" role="status">{message}</p>}
        <button disabled={busy} className="location-apply" type="submit"><Check size={19}/> Konumu uygula</button>
      </form>
    </dialog>
  </>
}
