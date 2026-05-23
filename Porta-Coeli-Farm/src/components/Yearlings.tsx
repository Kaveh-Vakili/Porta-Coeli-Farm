'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { yearlings } from '@/lib/data'

const vp = { once: true, margin: '-60px' } as const

export function Yearlings() {
  return (
    <section className="yearlings" id="yearlings">
      <div className="figure-label">
        <span className="section-num">Section II·b</span>
        <span className="hr" />
        <span className="eyebrow">For Sale · September 2025</span>
      </div>
      <div className="section-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
        >
          The <em>yearlings.</em>
        </motion.h2>
        <a href="#contact" className="link">Sales inquiries</a>
      </div>

      <motion.div
        className="yearlings-grid"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {yearlings.map((y, i) => (
          <motion.div
            key={i}
            className="yearling-card"
            variants={{
              hidden:   { opacity: 0, y: 20 },
              visible:  { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.03, 0.26, 1] } },
            }}
          >
            <div className="yearling-img">
              <Image
                src={y.src}
                alt={y.alt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 20vw"
                style={{ objectFit: 'scale-down' }}
              />
            </div>
            <div className="yearling-caption">
              <div className="yearling-num">{y.name}</div>
             
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
