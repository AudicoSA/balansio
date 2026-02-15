'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function StatsBannerSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  const stats = [
    { value: 500, suffix: '+', label: 'Businesses Trust Us' },
    { value: 2, prefix: 'R', suffix: 'M+', label: 'VAT Claimed Back' },
    { value: 15, suffix: '+ hours', label: 'Saved Per Month' },
    { value: 99, suffix: '%', label: 'AI Accuracy Rate' }
  ]

  return (
    <section ref={ref} className="py-16 bg-gradient-to-r from-navy-900 via-navy-800 to-teal-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
      </div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mb-2">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  isInView={isInView}
                  delay={index * 0.1}
                />
              </div>
              <div className="text-sm lg:text-base text-gray-300 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AnimatedCounter({ 
  value, 
  prefix = '', 
  suffix = '', 
  isInView, 
  delay = 0 
}: { 
  value: number
  prefix?: string
  suffix?: string
  isInView: boolean
  delay?: number
}) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true)
      const duration = 2000
      const startTime = Date.now() + delay * 1000
      const endValue = value

      const animate = () => {
        const now = Date.now()
        const elapsed = now - startTime

        if (elapsed < 0) {
          requestAnimationFrame(animate)
          return
        }

        if (elapsed < duration) {
          const progress = elapsed / duration
          const easeOutQuart = 1 - Math.pow(1 - progress, 4)
          setCount(Math.floor(easeOutQuart * endValue))
          requestAnimationFrame(animate)
        } else {
          setCount(endValue)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [isInView, value, delay, hasAnimated])

  return (
    <div className="text-3xl lg:text-5xl font-bold text-white">
      {prefix}{count}{suffix}
    </div>
  )
}
