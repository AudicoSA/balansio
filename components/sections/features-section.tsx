'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, Brain, FileCheck, BarChart3, Shield, Clock } from 'lucide-react'

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const heroFeatures = [
    {
      icon: MessageSquare,
      title: "WhatsApp Receipt Upload",
      description: "Snap and send receipts via WhatsApp. Our AI extracts all data instantly - supplier, amount, VAT, date. No typing, no data entry, just send and done.",
      gradient: "from-green-500/10 to-emerald-500/10",
      iconBg: "from-green-500 to-emerald-600"
    },
    {
      icon: Brain,
      title: "AI-Powered Categorization",
      description: "Smart learning AI categorizes every transaction, matches to correct accounts, and flags anomalies. 99% accuracy guaranteed with full human oversight.",
      gradient: "from-purple-500/10 to-pink-500/10",
      iconBg: "from-purple-500 to-pink-600"
    }
  ]

  const features = [
    {
      icon: FileCheck,
      title: "SARS Compliance",
      description: "Automated tax calculations and properly formatted documentation.",
      gradient: "from-blue-500/10 to-cyan-500/10",
      iconBg: "from-blue-500 to-cyan-600"
    },
    {
      icon: BarChart3,
      title: "Real-Time Dashboards",
      description: "Monitor financial health with beautiful dashboards updated instantly.",
      gradient: "from-teal-500/10 to-green-500/10",
      iconBg: "from-teal-500 to-green-600"
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Enterprise-grade encryption protects all your financial data.",
      gradient: "from-orange-500/10 to-red-500/10",
      iconBg: "from-orange-500 to-red-600"
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Access your books anytime, anywhere. All devices stay in sync.",
      gradient: "from-indigo-500/10 to-violet-500/10",
      iconBg: "from-indigo-500 to-violet-600"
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

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {heroFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative overflow-hidden rounded-2xl border border-gray-200 p-8 bg-gradient-to-br ${feature.gradient} group cursor-pointer`}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="relative">
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.iconBg} flex items-center justify-center mb-6 shadow-lg`}
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-navy-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative overflow-hidden rounded-xl border border-gray-200 p-6 bg-gradient-to-br ${feature.gradient} group cursor-pointer`}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="relative">
                <motion.div 
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.iconBg} flex items-center justify-center mb-4 shadow-md`}
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
