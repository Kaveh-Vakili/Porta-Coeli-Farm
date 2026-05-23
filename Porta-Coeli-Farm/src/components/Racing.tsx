'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { racingImages } from '@/lib/data'

const vp = { once: true, margin: '-60px' } as const

export function Racing() {
  return (
    <section className="racing" id="racing">
      <div className="figure-label">
        <span className="section-num" style={{ color: 'rgba(246,241,230,0.5)' }}>Section III</span>
        <span className="hr hr-light" />
        <span className="eyebrow light">On the Track</span>
      </div>
      <div className="section-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
        >
          From the breeding shed <em>to the wire.</em>
        </motion.h2>
        <a href="#contact" className="link light">Partnership inquiries</a>
      </div>

      <motion.div
        className="racing-grid"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
      >
        <div className="racing-main">
          <Image
            src="/images/race-win.jpg"
            alt="Black colt winning Race 3 at Horseshoe Indianapolis"
            width={960}
            height={600}
            style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }}
          />
          <Image
            src="/images/race-post-parade.png"
            alt="Jockey in teal silks aboard a dark bay in the post parade"
            width={960}
            height={600}
            style={{ width: '100%', aspectRatio: '16/10', objectFit:'contain', marginTop: 12 }}
          />
        </div>
        <div className="racing-side">
          <div className="item">
            <div className="item-img" style={{ position: 'relative' }}>
              <Image
                src="/images/silks.jpg"
                alt="Racing silks: teal body, royal blue stripe, plaid sleeves"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <h3>Our <em>colours.</em></h3>
            <p>Teal body, royal blue stripe, plaid sleeves. Registered with the Jockey Club.</p>
          </div>
          <div className="item">
            <div className="item-img" style={{ position: 'relative' }}>
              <Image
                src="/images/paddock-walk.jpg"
                alt="Groom walking horse to the paddock"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <h3>Race-day, <em>start to finish.</em></h3>
            <p>Walked to the paddock, saddled, schooled, and home &mdash; the same care, every start.</p>
          </div>
        </div>
      </motion.div>

      <div className="racing-photos">
        <div className="figure-label" style={{ marginBottom: 40 }}>
          <span className="section-num" style={{ color: 'rgba(246,241,230,0.5)' }}>On the Day</span>
          <span className="hr hr-light" />
          <span className="eyebrow light">Race Day</span>
        </div>
        <motion.div
          className="racing-photos-grid"
          initial="hidden"
          whileInView="visible"
          viewport={vp}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {racingImages.map((img, i) => (
            <motion.div
              key={i}
              className="racing-photo"
              variants={{
                hidden:  { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.03, 0.26, 1] } },
              }}
            >
              <div style={{ position: 'relative', width: '100%', aspectRatio: '3/4' }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
