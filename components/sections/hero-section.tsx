'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, TrendingUp, DollarSign, Clock } from 'lucide-react'

export default function HeroSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      const navHeight = 80
      const elementPosition = element.offsetTop - navHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  const whatsappNumber = "+27123456789"
  const whatsappMessage = encodeURIComponent("Hi, I'm interested in Balansio's AI bookkeeping services!")
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-20 min-h-screen bg-gradient-hero">
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
      
      <div className="relative container mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-teal-500/20 backdrop-blur-sm text-teal-300 rounded-full text-sm font-semibold mb-6 border border-teal-500/30"
            >
              ✨ Trusted by 500+ SA Small Businesses
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Stop Drowning in Receipts
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-lg lg:text-xl text-gray-200 mb-8 leading-relaxed"
            >
              AI-powered bookkeeping that saves you 15+ hours monthly. Send receipts via WhatsApp, watch Xero update automatically, and stay SARS compliant effortlessly.
            </motion.p>

            {/* Animated Stats Counters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-6 mb-8"
            >
              <StatCounter icon={Clock} value="15+" label="Hours Saved" delay={0.6} isInView={isInView} />
              <StatCounter icon={DollarSign} value="R50K+" label="VAT Claimed" delay={0.7} isInView={isInView} />
              <StatCounter icon={TrendingUp} value="99%" label="Accuracy" delay={0.8} isInView={isInView} />
            </motion.div>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <MessageCircle size={22} />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={scrollToContact}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                Start Free Trial
              </button>
            </motion.div>
          </motion.div>

          {/* Right Side - Animated Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <AnimatedDashboard />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

function StatCounter({ icon: Icon, value, label, delay, isInView }: { icon: any, value: string, label: string, delay: number, isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, type: 'spring', stiffness: 100 }}
      className="text-center"
    >
      <div className="flex items-center justify-center mb-2">
        <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center">
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-gray-300">{label}</div>
    </motion.div>
  )
}

function AnimatedDashboard() {
  const [currentReceipt, setCurrentReceipt] = useState(0)
  
  const receipts = [
    { vendor: "Pick n Pay", amount: "R 847.50", category: "Groceries", color: "teal" },
    { vendor: "Shell Garage", amount: "R 650.00", category: "Fuel", color: "gold" },
    { vendor: "Takealot", amount: "R 1,234.00", category: "Office Supplies", color: "teal" },
    { vendor: "Woolworths", amount: "R 425.80", category: "Meals", color: "gold" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReceipt((prev) => (prev + 1) % receipts.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Main Dashboard Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20"
      >
        {/* Dashboard Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-navy-900">Recent Transactions</h3>
            <p className="text-sm text-gray-600">AI-categorized automatically</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Receipt Cards Container */}
        <div className="space-y-3 relative h-[320px] overflow-hidden">
          {receipts.map((receipt, index) => {
            const position = (index - currentReceipt + receipts.length) % receipts.length
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                animate={{
                  opacity: position === 0 ? 1 : position === 1 ? 0.6 : 0,
                  y: position === 0 ? 0 : position === 1 ? 20 : 60,
                  scale: position === 0 ? 1 : position === 1 ? 0.95 : 0.9,
                  zIndex: receipts.length - position,
                }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute w-full"
              >
                <ReceiptCard receipt={receipt} />
              </motion.div>
            )
          })}
        </div>

        {/* Processing Indicator */}
        <div className="mt-6 flex items-center justify-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></div>
          <span className="text-gray-600">Processing in real-time...</span>
        </div>
      </motion.div>

      {/* Floating Stats Cards */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute -left-4 top-1/4 bg-white/95 backdrop-blur-xl rounded-xl shadow-lg p-4 border border-white/20"
      >
        <div className="text-xs text-gray-600 mb-1">Monthly Savings</div>
        <div className="text-2xl font-bold text-navy-900">15hrs</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3 text-teal-500" />
          <span className="text-xs text-teal-600">+24%</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="absolute -right-4 bottom-1/4 bg-white/95 backdrop-blur-xl rounded-xl shadow-lg p-4 border border-white/20"
      >
        <div className="text-xs text-gray-600 mb-1">VAT Recovered</div>
        <div className="text-2xl font-bold text-navy-900">R52K</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3 text-gold-500" />
          <span className="text-xs text-gold-600">This year</span>
        </div>
      </motion.div>
    </div>
  )
}

function ReceiptCard({ receipt }: { receipt: { vendor: string, amount: string, category: string, color: string } }) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200 shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-10 h-10 rounded-lg bg-gradient-${receipt.color === 'teal' ? 'accent' : 'highlight'} flex items-center justify-center`}>
              <span className="text-white font-bold text-lg">{receipt.vendor[0]}</span>
            </div>
            <div>
              <div className="font-bold text-navy-900">{receipt.vendor}</div>
              <div className="text-xs text-gray-500">{receipt.category}</div>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold text-lg text-navy-900">{receipt.amount}</div>
          <div className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
            receipt.color === 'teal' ? 'bg-teal-100 text-teal-700' : 'bg-gold-100 text-gold-700'
          }`}>
            Auto-categorized
          </div>
        </div>
      </div>
    </div>
  )
}
