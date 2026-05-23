'use client'

import { motion } from 'framer-motion'

const vp = { once: true, margin: '-80px' } as const

export function Intro() {
  return (
    <section className="intro">
      <motion.span
        className="eyebrow"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={vp}
        transition={{ duration: 0.6 }}
      >
        A Note from the Farm
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 0.03, 0.26, 1] }}
      >
        Small herd. <em>Patient horsemanship.</em><br />
        Horses raised the way they ought to be raised.
      </motion.h2>
      <motion.div
        className="hr-short"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={vp}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ transformOrigin: 'left' }}
      />
      <motion.div
        className="body"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        <p>
          We&rsquo;re a family operation focused on the long view &mdash; breeding to sound, proven lines,
          raising foals out on grass with their mothers and bandmates, and bringing them along
          slowly. Every horse on this page is one we know by name.
        </p>
      </motion.div>
    </section>
  )
}
