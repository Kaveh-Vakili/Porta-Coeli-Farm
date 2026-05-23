'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface AboutProps {
  blurDataURL: string
}

const vp = { once: true, margin: '-80px' } as const

const bloodlines = [
  "Kitten's Joy",    "Medaglia d'Oro",
  'Congrats',        'Commissioner',
  'More Than Ready', 'Lookin At Lucky',
  'Tiznow',          'Mineshaft',
  'Proud Accolade',  'Mission Impazible',
  'Munnings',        'Revolutionary',
  'Candy Ride',      'Forest Wildcat',
  "Maclean's Music", 'Unbridled Song',
]

export function About({ blurDataURL }: AboutProps) {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-img"
        initial={{ opacity: 0, x: -32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={vp}
        transition={{ duration: 0.8, ease: [0.22, 0.03, 0.26, 1] }}
      >
        <Image
          src="/images/mare-foal.jpg"
          alt="Broodmare with foal in spring pasture"
          fill
          placeholder="blur"
          blurDataURL={blurDataURL}
          sizes="(max-width: 1100px) 100vw, 45vw"
          style={{ objectFit: 'cover' }}
        />
      </motion.div>
      <motion.div
        className="about-text"
        initial={{ opacity: 0, x: 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={vp}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 0.03, 0.26, 1] }}
      >
        <div className="figure-label">
          <span className="section-num">Section I</span>
          <span className="hr" />
          <span className="eyebrow">About the Farm</span>
        </div>
        <h2>Built from conviction, <em>bred for the track.</em></h2>
        <div className="hr-short" style={{ margin: '28px 0' }} />
        <div className="body">
          <p>
            Porta Coeli Farm was founded in 2024 in the rolling countryside of Virginia &mdash;
            just ninety minutes from Washington, D.C. &mdash; by an owner returning to the sport
            with a clear purpose: build a serious broodmare band, the right way, from the start.
          </p>
          <p>
            In its first season, the farm carries fifteen broodmares, eleven yearlings, and four
            two-year-olds. Eleven mares are pregnant or have already foaled, with eleven new foals
            expected by season&rsquo;s end and ten yearlings ready for market by September.
            It is a young operation moving with intention.
          </p>
          <p>
            The mares were selected for depth of pedigree and commercial appeal. Their bloodlines
            reach back through some of the most influential sires in the modern game.
          </p>
        </div>

        <motion.div
          className="bloodlines"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bloodlines-label">
            <span className="eyebrow">Broodmare Bloodlines</span>
            <span className="hr" style={{ flex: 1 }} />
          </div>
          <ul className="bloodlines-list">
            {bloodlines.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </motion.div>

        <div style={{ marginTop: 40, display: 'flex', gap: 14 }}>
          <a href="#contact" className="btn blue">Get in touch <span className="arrow">→</span></a>
          <a href="#foals" className="btn">The 2025 foals</a>
        </div>
      </motion.div>
    </section>
  )
}
