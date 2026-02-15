'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X } from 'lucide-react'

export default function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly')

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

  const plans = [
    {
      name: "Starter",
      monthlyPrice: 599,
      annualPrice: 5990,
      period: billingPeriod === 'monthly' ? '/month' : '/year',
      description: "Perfect for solo entrepreneurs and freelancers",
      features: [
        "Up to 100 transactions/month",
        "WhatsApp receipt capture",
        "Basic AI categorization",
        "Monthly financial reports",
        "Xero integration",
        "Email support"
      ],
      cta: "Start Free Trial",
      popular: false
    },
    {
      name: "Professional",
      monthlyPrice: 999,
      annualPrice: 9990,
      period: billingPeriod === 'monthly' ? '/month' : '/year',
      description: "Ideal for growing small businesses",
      features: [
        "Up to 500 transactions/month",
        "WhatsApp receipt capture",
        "Advanced AI categorization",
        "Real-time dashboards",
        "Xero integration",
        "Monthly CA(SA) consultation",
        "SARS compliance check",
        "Priority support"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      monthlyPrice: 2999,
      annualPrice: 29990,
      period: billingPeriod === 'monthly' ? '/month' : '/year',
      description: "For established businesses with complex needs",
      features: [
        "Up to 5000 transactions/month",
        "Everything in Professional",
        "Multiple business entities",
        "Dedicated account manager",
        "Quarterly CA(SA) reviews",
        "Custom integrations",
        "API access",
        "24/7 phone support"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  const comparisonFeatures = [
    { name: "Monthly transactions", starter: "100", professional: "500", enterprise: "5000" },
    { name: "WhatsApp receipt capture", starter: true, professional: true, enterprise: true },
    { name: "AI categorization", starter: "Basic", professional: "Advanced", enterprise: "Advanced" },
    { name: "Real-time dashboards", starter: false, professional: true, enterprise: true },
    { name: "Xero integration", starter: true, professional: true, enterprise: true },
    { name: "CA(SA) consultation", starter: false, professional: "Monthly", enterprise: "Quarterly" },
    { name: "SARS compliance check", starter: false, professional: true, enterprise: true },
    { name: "Multiple business entities", starter: false, professional: false, enterprise: true },
    { name: "Dedicated account manager", starter: false, professional: false, enterprise: true },
    { name: "Custom integrations", starter: false, professional: false, enterprise: true },
    { name: "API access", starter: false, professional: false, enterprise: true },
    { name: "Support", starter: "Email", professional: "Priority", enterprise: "24/7 Phone" },
  ]

  return (
    <section id="pricing" ref={ref} className="py-20 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-3">
            PRICING
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Choose the plan that fits your business. No hidden fees, cancel anytime.
          </p>

          <div className="inline-flex items-center gap-3 bg-white rounded-full p-2 shadow-md">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-gradient-accent text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('annual')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                billingPeriod === 'annual'
                  ? 'bg-gradient-accent text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                Save 2 months
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {plans.map((plan, index) => {
            const price = billingPeriod === 'monthly' ? plan.monthlyPrice : plan.annualPrice
            const displayPrice = `R${price.toLocaleString()}`
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all ${
                  plan.popular ? 'transform scale-105' : ''
                }`}
                style={
                  plan.popular
                    ? {
                        background: 'white',
                        backgroundImage: 'linear-gradient(white, white)',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'padding-box',
                        border: '2px solid transparent',
                        position: 'relative',
                      }
                    : {}
                }
              >
                {plan.popular && (
                  <>
                    <div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: 'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
                        zIndex: -1,
                        margin: '-2px',
                      }}
                    />
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-navy-900">{displayPrice}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  {billingPeriod === 'annual' && (
                    <p className="text-sm text-green-600 mt-2">
                      Save R{(plan.monthlyPrice * 2).toLocaleString()}
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-accent text-white hover:shadow-lg hover:-translate-y-1'
                      : 'bg-gray-100 text-navy-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center mb-16"
        >
          <p className="text-gray-600 mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-600" />
              <span>Setup in 24 hours</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">
            Compare Plans
          </h3>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Starter
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 bg-gradient-to-br from-teal-50 to-blue-50">
                      Professional
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {comparisonFeatures.map((feature, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          feature.starter
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700 bg-gradient-to-br from-teal-50/30 to-blue-50/30">
                        {typeof feature.professional === 'boolean' ? (
                          feature.professional ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          feature.professional
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          feature.enterprise
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
