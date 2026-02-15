'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Slider } from '@/components/ui/slider'
import { Clock, TrendingUp, DollarSign } from 'lucide-react'

export default function ROICalculatorSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [transactions, setTransactions] = useState([150])

  const transactionCount = transactions[0]
  
  const minutesPerTransaction = 5
  const hoursPerMonth = (transactionCount * minutesPerTransaction) / 60
  const balansioTimeSaved = hoursPerMonth * 0.9
  
  const vatPercentage = 0.15
  const averageTransactionValue = 500
  const vatRecovered = transactionCount * averageTransactionValue * vatPercentage
  
  const bookkeeperHourlyRate = 350
  const bookkeeperMonthlyCost = hoursPerMonth * bookkeeperHourlyRate
  
  const balansioMonthlyPrice = transactionCount <= 100 ? 599 : transactionCount <= 500 ? 999 : 2999
  const monthlySavings = bookkeeperMonthlyCost - balansioMonthlyPrice

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-navy-50 to-teal-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-3">
            ROI CALCULATOR
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            Calculate Your Savings
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how much time and money you could save with AI-powered bookkeeping
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="mb-12">
              <label className="block text-xl font-semibold text-navy-900 mb-6">
                How many transactions do you process monthly?
              </label>
              <div className="space-y-4">
                <Slider
                  value={transactions}
                  onValueChange={setTransactions}
                  max={1000}
                  min={10}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>10</span>
                  <span className="text-2xl font-bold text-teal-600">
                    {transactionCount} transactions
                  </span>
                  <span>1000+</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6 border-2 border-teal-200">
                <div className="flex items-center justify-center w-12 h-12 bg-teal-600 rounded-lg mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Time Saved</h3>
                <p className="text-3xl font-bold text-navy-900 mb-1">
                  {balansioTimeSaved.toFixed(1)} hrs
                </p>
                <p className="text-sm text-gray-600">per month</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">VAT Recovered</h3>
                <p className="text-3xl font-bold text-navy-900 mb-1">
                  R{vatRecovered.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">estimated monthly</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center justify-center w-12 h-12 bg-green-600 rounded-lg mb-4">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Cost Savings</h3>
                <p className="text-3xl font-bold text-navy-900 mb-1">
                  R{monthlySavings > 0 ? monthlySavings.toLocaleString() : 0}
                </p>
                <p className="text-sm text-gray-600">vs. hiring a bookkeeper</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-4">Cost Comparison</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Traditional Bookkeeper</span>
                  <span className="text-xl font-bold text-red-600">
                    R{bookkeeperMonthlyCost.toLocaleString()}/month
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Balansio AI</span>
                  <span className="text-xl font-bold text-green-600">
                    R{balansioMonthlyPrice.toLocaleString()}/month
                  </span>
                </div>
                <div className="pt-4 border-t-2 border-purple-200 flex items-center justify-between">
                  <span className="text-lg font-semibold text-navy-900">Your Savings</span>
                  <span className="text-2xl font-bold text-teal-600">
                    R{monthlySavings > 0 ? monthlySavings.toLocaleString() : 0}/month
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) {
                    const navHeight = 80
                    const elementPosition = element.offsetTop - navHeight
                    window.scrollTo({
                      top: elementPosition,
                      behavior: 'smooth'
                    })
                  }
                }}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Saving Today
              </button>
              <p className="text-sm text-gray-500 mt-4">
                14-day free trial • No credit card required • Setup in 24 hours
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
