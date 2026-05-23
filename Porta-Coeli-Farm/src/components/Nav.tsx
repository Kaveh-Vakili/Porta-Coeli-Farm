'use client'

import { useEffect, useState } from 'react'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="logo">
        <span className="crest"><span>PC</span></span>
        <span>Porta&nbsp;Coeli&nbsp;Farm</span>
        <span className="est">Gate of Heaven</span>
      </a>
      <span className="spacer" />
      <div className="nav-links">
        <a href="#about">The Farm</a>
        <a href="#foals">The Foals</a>
        <a href="#yearlings">Yearlings</a>
        <a href="#racing">On the Track</a>
        <a href="#gallery">Gallery</a>
      </div>
      <a href="#contact" className="nav-cta">Contact</a>
    </nav>
  )
}
