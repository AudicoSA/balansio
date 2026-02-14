'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

export default function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const steps = [
    {
      number: "01",
      title: "Send Your Receipts",
      description: "Simply snap a photo of your receipts and invoices, then send them via WhatsApp. Our AI instantly captures all the important details - no manual data entry required.",
      image: "/step1.png"
    },
    {
      number: "02",
      title: "AI Categorizes Everything",
      description: "Our intelligent system automatically categorizes transactions, matches them to the right accounts, and flags any anomalies. 99% accuracy guaranteed, with human oversight for peace of mind.",
      image: "/step2.png"
    },
    {
      number: "03",
      title: "Get Professional Reports",
      description: "Access real-time dashboards, monthly reports, and SARS-compliant documentation. Schedule virtual consultations with our CA(SA) team whenever you need guidance.",
      image: "/step3.png"
    }
  ]

  return (
    <section id="how-it-works" ref={ref} className="py-20 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-3">
            HOW IT WORKS
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            Simple Process, Powerful Results
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get started in minutes and experience the future of bookkeeping
          </p>
        </motion.div>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={index % 2 === 1 ? 'lg:col-start-2' : ''}
              >
                <div className="text-6xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-navy-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {step.description}
                </p>
                <div className="flex items-center gap-2 text-teal-600 font-semibold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Learn more</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-md">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="font-semibold text-navy-900">Verified by CA(SA)</div>
              <div className="text-sm text-gray-600">All reports reviewed by chartered accountants</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
