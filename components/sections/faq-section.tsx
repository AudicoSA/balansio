'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export default function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const faqs = [
    {
      question: "How does Balansio's AI categorization work?",
      answer: "Our AI uses advanced machine learning algorithms trained specifically on South African business transactions. When you upload a receipt or invoice, our system extracts key information using OCR technology, then categorizes it based on patterns learned from millions of transactions. The system becomes more accurate over time as it learns from your specific business patterns."
    },
    {
      question: "Is my financial data secure?",
      answer: "Absolutely. We use bank-grade 256-bit encryption for all data transmission and storage. Your data is stored in secure, ISO 27001 certified data centers. We're also fully POPIA compliant and never share your data with third parties. All our staff sign strict confidentiality agreements."
    },
    {
      question: "How long does setup take?",
      answer: "Most businesses are up and running within 24 hours. After you sign up, we'll schedule a quick 30-minute onboarding call to connect your Xero account, set up your WhatsApp integration, and configure your preferences. You can start capturing receipts immediately after that."
    },
    {
      question: "What if I need to cancel?",
      answer: "You can cancel anytime with no penalties or long-term contracts. Simply let us know, and we'll process your cancellation immediately. You'll retain access until the end of your current billing period. We also offer a 30-day money-back guarantee if you're not satisfied with the service."
    },
    {
      question: "Do you integrate with accounting software other than Xero?",
      answer: "Currently, we're focused on providing the best possible Xero integration. However, we're actively working on integrations with QuickBooks and Sage. If you use different accounting software, contact us – we may be able to provide a custom integration for Enterprise clients."
    },
    {
      question: "Can Balansio help with SARS compliance?",
      answer: "Yes! Balansio automatically checks that your transactions meet SARS requirements, including proper VAT calculations and documentation. Our Professional and Enterprise plans include monthly compliance checks by qualified CA(SA) accountants who review your books and flag any potential issues before they become problems."
    },
    {
      question: "What happens if the AI makes a mistake?",
      answer: "While our AI is highly accurate (95%+ categorization accuracy), you have full control. Every transaction can be reviewed and corrected in your dashboard. When you make corrections, the AI learns from them and becomes more accurate for your specific business. Plus, our Professional and Enterprise plans include monthly reviews by real CA(SA) accountants."
    },
    {
      question: "How does the WhatsApp integration work?",
      answer: "After setup, you'll receive a dedicated WhatsApp number for Balansio. Simply take a photo of any receipt or invoice and send it via WhatsApp – just like messaging a friend. Our system processes it within seconds, extracts all relevant information, and adds it to your books. You'll get a confirmation message with the details."
    },
    {
      question: "Can I manage multiple businesses with one account?",
      answer: "Yes, on our Enterprise plan. You can manage multiple business entities, each with their own Xero integration and separate books. This is perfect for business owners with multiple companies, franchises, or investment properties. Contact our sales team for a custom quote."
    },
    {
      question: "What kind of support do you offer?",
      answer: "All plans include email support with response times under 2 hours during business hours. Professional plans get priority support, and Enterprise clients get 24/7 phone support plus a dedicated account manager. We also offer monthly CA(SA) consultations on Professional and quarterly reviews on Enterprise plans."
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
            FAQ
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Balansio and AI-powered bookkeeping
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-left text-lg font-semibold text-navy-900 hover:text-teal-600 py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">
            Still have questions?
          </p>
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
            className="btn-primary"
          >
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  )
}
