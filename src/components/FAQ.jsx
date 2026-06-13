import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'

const faqs = [
  {
    question: 'Is ONIMAA Onion Hair Oil suitable for both men and women?',
    answer:
      'Yes, absolutely! ONIMAA Onion Hair Oil is formulated to be gentle yet effective for all hair types. It works equally well for men and women of all ages. The natural ingredients are carefully balanced to suit every scalp type.',
  },
  {
    question: 'How often should I use the oil for best results?',
    answer:
      'For optimal results, we recommend using ONIMAA Onion Hair Oil 2-3 times per week. Apply it before bedtime and wash it off the next morning. Consistent use for 4-6 weeks will show visible improvement in hair thickness and reduced hair fall.',
  },
  {
    question: 'When will I start seeing hair growth results?',
    answer:
      'Most users notice a significant reduction in hair fall within 2-3 weeks of regular use. Visible new hair growth typically becomes apparent within 4-8 weeks. For the best long-term results, we recommend continuous use for at least 3 months.',
  },
  {
    question: 'Does this oil have a strong onion smell?',
    answer:
      'No! Unlike raw onion extracts, ONIMAA uses a specially processed onion seed oil that retains all the beneficial properties without the pungent smell. The oil has a mild, pleasant herbal fragrance that most users find soothing.',
  },
  {
    question: 'Can I use it with other hair products?',
    answer:
      'Yes, ONIMAA Onion Hair Oil is compatible with all hair care products. We recommend using a mild, sulfate-free shampoo when washing the oil off. Avoid using chemical-heavy products immediately after oiling for maximum benefit.',
  },
]

function FAQItem({ faq, index }) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div
        className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
          isOpen
            ? 'border-primary-200 bg-primary-50/50 shadow-lg shadow-primary-100/30'
            : 'border-gray-100 bg-white hover:border-primary-100 hover:shadow-md'
        }`}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-6 text-left"
        >
          <span className={`font-semibold pr-4 transition-colors ${isOpen ? 'text-primary-700' : 'text-gray-900'}`}>
            {faq.question}
          </span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isOpen ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-500'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-6 pb-6">
                <p className="text-gray-500 leading-relaxed text-sm">{faq.answer}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function FAQ() {
  const headingRef = useRef(null)
  const isHeadingInView = useInView(headingRef, { once: true, margin: '-50px' })

  return (
    <section id="faq" className="py-24 sm:py-32 relative bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-5">
            Frequently <span className="gradient-text">Asked</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Everything you need to know about ONIMAA Onion Hair Oil.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
