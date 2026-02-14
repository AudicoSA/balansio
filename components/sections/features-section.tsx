'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, Calculator, FileCheck, BarChart3, Shield, Clock } from 'lucide-react'

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const features = [
    {
      icon: MessageSquare,
      title: "WhatsApp Integration",
      description: "Send receipts directly via WhatsApp. Our AI extracts data instantly, making bookkeeping as easy as sending a message."
    },
    {
      icon: Calculator,
      title: "Smart Categorization",
      description: "AI-powered transaction categorization learns from your business patterns, ensuring 99% accuracy with every entry."
    },
    {
      icon: FileCheck,
      title: "SARS Compliance",
      description: "Stay compliant with automated tax calculations and properly formatted documentation ready for SARS submissions."
    },
    {
      icon: BarChart3,
      title: "Real-Time Dashboards",
      description: "Monitor your financial health with beautiful, easy-to-understand dashboards updated in real-time."
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Your financial data is protected with enterprise-grade encryption and secure cloud storage."
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Access your books anytime, anywhere. Desktop, mobile, or tablet - your data syncs across all devices."
    }
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-3">
            OUR SERVICES
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            Everything you need for effortless bookkeeping
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Powerful features designed specifically for small business owners in South Africa
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="service-card"
            >
              <div className="icon-circle">
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
