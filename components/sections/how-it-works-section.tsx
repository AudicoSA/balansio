'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react'

export default function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const steps = [
    {
      icon: MessageSquare,
      title: "Send Your Receipts",
      description: "Simply snap a photo of your receipts and invoices, then send them via WhatsApp. Our AI instantly captures all the important details - no manual data entry required.",
      mockupType: "whatsapp"
    },
    {
      icon: Sparkles,
      title: "AI Processes Everything",
      description: "Our intelligent system automatically categorizes transactions, matches them to the right accounts, and flags any anomalies. 99% accuracy guaranteed.",
      mockupType: "processing"
    },
    {
      icon: CheckCircle2,
      title: "View in Xero Dashboard",
      description: "Access real-time dashboards, monthly reports, and SARS-compliant documentation. All synced directly to your Xero account.",
      mockupType: "xero"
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

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center pb-16">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative z-10"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="relative">
                      <motion.div 
                        className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-600 to-teal-500 flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <step.icon className="w-7 h-7 text-white" />
                      </motion.div>
                      {index < steps.length - 1 && (
                        <motion.div
                          initial={{ scaleY: 0 }}
                          animate={isInView ? { scaleY: 1 } : {}}
                          transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                          className="absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-teal-600 to-teal-400 origin-top"
                        />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">
                        Step {index + 1}
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-navy-900 mb-3">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-lg text-gray-600 leading-relaxed ml-[72px]">
                    {step.description}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                  className="relative"
                >
                  {step.mockupType === 'whatsapp' && <WhatsAppMockup />}
                  {step.mockupType === 'processing' && <ProcessingMockup />}
                  {step.mockupType === 'xero' && <XeroMockup />}
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-md">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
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

function WhatsAppMockup() {
  return (
    <div className="relative mx-auto w-[280px] h-[560px] bg-gradient-to-b from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl" />
      <div className="w-full h-full bg-[#ECE5DD] rounded-[2.5rem] overflow-hidden">
        <div className="bg-[#075E54] text-white p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
            B
          </div>
          <div>
            <div className="font-semibold text-sm">Balansio</div>
            <div className="text-xs opacity-80">Online</div>
          </div>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex justify-start">
            <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-[200px]">
              <div className="text-xs text-gray-700">Hi! Send me your receipts and I'll process them instantly 📄</div>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-[#DCF8C6] rounded-lg rounded-tr-none p-3 shadow-sm">
              <div className="w-32 h-40 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-2 flex items-center justify-center text-4xl">
                🧾
              </div>
              <div className="text-xs text-gray-700">Receipt from Makro</div>
            </div>
          </div>
          <div className="flex justify-start">
            <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-[200px]">
              <div className="text-xs text-gray-700">✅ Got it! Processing now...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProcessingMockup() {
  return (
    <div className="relative mx-auto w-[280px] h-[560px] bg-gradient-to-b from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl" />
      <div className="w-full h-full bg-gradient-to-br from-purple-50 to-blue-50 rounded-[2.5rem] overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4">
          <div className="text-center font-semibold">AI Processing</div>
        </div>
        <div className="p-6 space-y-4">
          <div className="text-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <div className="text-sm font-semibold text-gray-800">Analyzing Receipt</div>
          </div>
          
          <div className="space-y-3">
            <ProcessingItem label="Extracting text" status="complete" />
            <ProcessingItem label="Identifying vendor" status="complete" />
            <ProcessingItem label="Calculating amounts" status="processing" />
            <ProcessingItem label="Categorizing expense" status="pending" />
            <ProcessingItem label="Matching to account" status="pending" />
          </div>

          <div className="mt-6 p-4 bg-white rounded-lg shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Extracted Data:</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Vendor:</span>
                <span className="font-semibold text-gray-900">Makro</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold text-gray-900">R 2,450.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">VAT:</span>
                <span className="font-semibold text-gray-900">R 319.57</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProcessingItem({ label, status }: { label: string; status: 'complete' | 'processing' | 'pending' }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
        status === 'complete' ? 'bg-green-500' :
        status === 'processing' ? 'bg-blue-500' :
        'bg-gray-300'
      }`}>
        {status === 'complete' && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
        {status === 'processing' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-3 h-3 border-2 border-white border-t-transparent rounded-full"
          />
        )}
      </div>
      <div className={`text-sm ${status === 'complete' ? 'text-gray-900' : status === 'processing' ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
        {label}
      </div>
    </div>
  )
}

function XeroMockup() {
  return (
    <div className="relative mx-auto w-[280px] h-[560px] bg-gradient-to-b from-gray-900 to-gray-800 rounded-[3rem] shadow-2xl p-3">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl" />
      <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
        <div className="bg-[#13B5EA] text-white p-4">
          <div className="flex items-center justify-between">
            <div className="font-bold text-lg">Xero</div>
            <div className="text-xs">Dashboard</div>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
            <div className="text-xs text-green-700 font-semibold mb-1">Account Balance</div>
            <div className="text-2xl font-bold text-green-900">R 48,250</div>
            <div className="text-xs text-green-600 mt-1">+R 2,450 today</div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-700 mb-2">Recent Transactions</div>
            <div className="space-y-2">
              <TransactionItem 
                name="Makro"
                amount="R 2,450.00"
                category="Office Supplies"
                status="new"
              />
              <TransactionItem 
                name="Vodacom"
                amount="R 899.00"
                category="Telecommunications"
              />
              <TransactionItem 
                name="Engen"
                amount="R 650.00"
                category="Fuel"
              />
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <div className="text-xs font-semibold text-blue-900">All synced</div>
            </div>
            <div className="text-xs text-blue-700">Last updated: Just now</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function TransactionItem({ name, amount, category, status }: { name: string; amount: string; category: string; status?: 'new' }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border ${
      status === 'new' ? 'bg-teal-50 border-teal-200' : 'bg-gray-50 border-gray-200'
    }`}>
      <div>
        <div className="text-sm font-semibold text-gray-900 flex items-center gap-2">
          {name}
          {status === 'new' && (
            <span className="text-xs bg-teal-500 text-white px-1.5 py-0.5 rounded">New</span>
          )}
        </div>
        <div className="text-xs text-gray-600">{category}</div>
      </div>
      <div className="text-sm font-bold text-gray-900">{amount}</div>
    </div>
  )
}
