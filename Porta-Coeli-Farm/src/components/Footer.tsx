'use client'

import { motion } from 'framer-motion'

const vp = { once: true, margin: '-40px' } as const

export function Footer() {
  return (
    <motion.footer
      className="foot"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={vp}
      transition={{ duration: 0.7 }}
    >
      <div className="foot-top">
        <div>
          <div className="display">Porta Coeli <em>Farm</em></div>
          <p>
            A family operation devoted to breeding, raising, and racing a small herd of
            thoroughbreds &mdash; patiently, and with care.
          </p>
        </div>
        <div>
          <h4>Visit</h4>
          <div className="hr-short" />
          <ul>
            <li>Virginia</li>
            <li>By appointment</li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="hr-short" />
          <ul>
            <li><a href="Portacoelifarm@gmail.com">Portacoelifarm@gmail.com</a></li>
            <li> 202-286-0997</li>
          </ul>
        </div>
        <div>
       
        </div>
      </div>
      <div className="foot-bottom">
        <span>&copy; MMXXVI &middot; Porta Coeli Farm, LLC</span>
        <span>Photography by the Farm</span>
      </div>
    </motion.footer>
  )
}
