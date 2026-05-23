'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Enter a valid email address'),
  phone:   z.string().optional(),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type FormData = z.infer<typeof schema>

const vp = { once: true, margin: '-60px' } as const

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 600))
    console.log('Form data:', data)
    setSubmitted(true)
  }

  return (
    <section className="contact" id="contact">
      <div className="figure-label">
        <span className="section-num">Section V</span>
        <span className="hr" />
        <span className="eyebrow">Get in Touch</span>
      </div>
      <div className="section-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
        >
          Come and <em>see us.</em>
        </motion.h2>
      </div>

      <div className="contact-grid">
        <div className="col">
          <span className="eyebrow">Visit</span>
          <h3>By appointment</h3>
          <p>The Farm<br />Virginia<br />(Address shared upon inquiry)</p>
        </div>
        <div className="col">
          <span className="eyebrow">Reach Us</span>
          <h3>email · phone</h3>
          <p>
            Portacoelifarm@gmail.com<br />
             202-286-0997<br />
            Reply within 2 business days
          </p>
        </div>
        <div className="col">
          <Image
            src="/images/contact-horse.jpg"
            alt="A horse on the farm"
            width={900}
            height={1200}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </div>

      <motion.div
        className="contact-form"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.7, ease: [0.22, 0.03, 0.26, 1] }}
      >
        {submitted ? (
          <div style={{ paddingTop: 16 }}>
            <p style={{ fontFamily: 'var(--display)', fontSize: 22, fontStyle: 'italic', color: 'var(--ink-2)' }}>
              Thank you &mdash; we&rsquo;ll be in touch shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" autoComplete="name" {...register('name')} />
                {errors.name && <span className="error">{errors.name.message}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" autoComplete="email" {...register('email')} />
                {errors.email && <span className="error">{errors.email.message}</span>}
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" type="tel" autoComplete="tel" {...register('phone')} />
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={4} {...register('message')} />
              {errors.message && <span className="error">{errors.message.message}</span>}
            </div>
            <div className="form-submit">
              <button type="submit" className="btn blue" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'} <span className="arrow">→</span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </section>
  )
}
