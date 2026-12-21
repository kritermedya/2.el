'use client'

import { useState } from 'react'
import SiteHeader from './SiteHeader'

export default function DetailFrame({ children }: { children: React.ReactNode }) {
  const [mobile, setMobile] = useState(false)
  const [navyTheme, setNavyTheme] = useState(false)
  return <div className="site" data-theme={navyTheme ? 'navy' : 'yellow'}>
    <SiteHeader mobile={mobile} setMobile={setMobile} navyTheme={navyTheme} setNavyTheme={setNavyTheme}
      open={id => { window.location.href = '/?panel=' + encodeURIComponent(id) }}
      browse={id => { window.location.href = '/?category=' + encodeURIComponent(id) + '#featured' }}/>
    {children}
  </div>
}
