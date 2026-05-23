'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { foals } from '@/lib/data'

interface FoalsProps {
  blurDataURLs: [string, string, string, string]
}

const vp = { once: true, margin: '-60px' } as const

export function Foals({ blurDataURLs }: FoalsProps) {
  return (
    <section className="foals" id="foals">
      <motion.div
        className="figure-label"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={vp}
        transition={{ duration: 0.6 }}
      >
        <span className="section-num">Section II</span>
        <span className="hr" />
        <span className="eyebrow">The 2026 Foal Crop</span>
      </motion.div>
      <div className="section-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
        >
          This year&rsquo;s <em>foals.</em>
        </motion.h2>
        <a href="#contact" className="link">Sales inquiries</a>
      </div>
      <motion.div
        className="foals-grid"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {foals.map((f, i) => (
          <motion.div
            key={f.cls}
            className={f.cls}
            variants={{
              hidden:   { opacity: 0, scale: 0.97 },
              visible:  { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 0.03, 0.26, 1] } },
            }}
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              placeholder="blur"
              blurDataURL={blurDataURLs[i]}
              sizes="(max-width: 700px) 50vw, 33vw"
              style={{ objectFit: 'contain', transition: 'transform 0.8s' }}
            />
            <div className="foal-caption">
              <div className="name">{f.name}</div>
              <div className="meta">{f.meta}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
