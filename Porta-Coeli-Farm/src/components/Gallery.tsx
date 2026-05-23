'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import { galleryImages } from '@/lib/data'

const vp = { once: true, margin: '-60px' } as const

export function Gallery() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  return (
    <section className="gallery" id="gallery">
      <div className="figure-label">
        <span className="section-num">Section IV</span>
        <span className="hr" />
        <span className="eyebrow">Around the Farm</span>
      </div>
      <div className="section-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
        >
          A year, <em>in pictures.</em>
        </motion.h2>
      </div>

      <motion.div
        className="gal-grid"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {galleryImages.map((g, i) => (
          <motion.div
            key={g.src}
            variants={{
              hidden:  { opacity: 0, scale: 0.95 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
            }}
            onClick={() => { setIndex(i); setOpen(true) }}
            style={{ cursor: 'pointer', position: 'relative' }}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(max-width: 700px) 50vw, 25vw"
              style={{ objectFit: 'scale-down', transition: 'transform 0.6s' }}
            />
          </motion.div>
        ))}
      </motion.div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={galleryImages.map((g) => ({ src: g.src, alt: g.alt }))}
        plugins={[Zoom]}
      />
    </section>
  )
}
