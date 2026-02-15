'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function TrustSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  const partners = [
    { name: 'Xero', logo: <XeroLogo /> },
    { name: 'SARS', logo: <SarsLogo /> },
    { name: 'WhatsApp Business', logo: <WhatsAppLogo /> }
  ]

  return (
    <section ref={ref} className="py-16 bg-white border-y border-gray-200">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Trusted Integrations
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-20">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              {partner.logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function XeroLogo() {
  return (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 4C11.163 4 4 11.163 4 20s7.163 16 16 16 16-7.163 16-16S28.837 4 20 4zm0 28c-6.627 0-12-5.373-12-12S13.373 8 20 8s12 5.373 12 12-5.373 12-12 12z" fill="#13B5EA"/>
      <path d="M24.5 15.5l-9 9m0-9l9 9" stroke="#13B5EA" strokeWidth="2" strokeLinecap="round"/>
      <text x="44" y="26" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#13B5EA">
        Xero
      </text>
    </svg>
  )
}

function SarsLogo() {
  return (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="10" width="28" height="20" rx="2" fill="#00843D"/>
      <rect x="8" y="14" width="6" height="12" fill="white"/>
      <rect x="16" y="14" width="6" height="12" fill="white"/>
      <rect x="24" y="14" width="6" height="12" fill="white"/>
      <text x="38" y="26" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#00843D">
        SARS
      </text>
    </svg>
  )
}

function WhatsAppLogo() {
  return (
    <svg width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="16" fill="#25D366"/>
      <path d="M20 8c-6.627 0-12 5.373-12 12 0 2.128.555 4.123 1.527 5.857L8 32l6.313-1.486A11.944 11.944 0 0020 32c6.627 0 12-5.373 12-12S26.627 8 20 8z" fill="#25D366"/>
      <path d="M14.5 24.5c-.5-1-1-3-1-5s.5-4 1-5c1.5-3 4.5-3 5.5-3s4 0 5.5 3c.5 1 1 3 1 5s-.5 4-1 5c-1.5 3-4.5 3-5.5 3s-4 0-5.5-3z" fill="white"/>
      <path d="M16 17c0-.5.5-1 1-1h6c.5 0 1 .5 1 1v2c0 .5-.5 1-1 1h-1v3h-4v-3h-1c-.5 0-1-.5-1-1v-2z" fill="#25D366"/>
      <text x="42" y="26" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="600" fill="#25D366">
        WhatsApp
      </text>
    </svg>
  )
}
