'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface HeroProps {
  blurDataURL: string
}

export function Hero({ blurDataURL }: HeroProps) {
  return (
    <header className="hero" id="top">
      <Image
        className="hero-img"
        src="/images/hero-herd.jpg"
        alt="Mares and foals grazing at pasture"
        fill
        priority
        placeholder="blur"
        blurDataURL={blurDataURL}
        sizes="100vw"
        style={{ objectFit: 'cover', objectPosition: 'center 55%' }}
      />
      <div className="hero-scrim" />
      <div className="hero-meta">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          A Family Thoroughbred Operation · Since 2007
        </motion.div>
      </div>
      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 0.03, 0.26, 1] }}
        >
          Breeding, raising, <em>racing.</em>
        </motion.h1>
        <motion.div
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 0.03, 0.26, 1] }}
        >
          A small, family-run thoroughbred operation devoted to a careful roster of broodmares,
          well-bred foals, and horses on the track from the Mid Atlantic.
        </motion.div>
        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 0.03, 0.26, 1] }}
        >
          <a href="#about" className="btn light">About the farm <span className="arrow">→</span></a>
          <a href="#racing" className="btn light" style={{ background: 'transparent' }}>Race results</a>
        </motion.div>
      </div>
      <div className="hero-scroll">Scroll</div>
    </header>
  )
}
