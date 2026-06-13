import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    avatar: '👩🏻',
    rating: 5,
    title: 'Incredible results in just 3 weeks!',
    review:
      'I was skeptical at first, but ONIMAA has completely transformed my hair. My hair fall has reduced by 80% and I can see new baby hairs growing. The oil has a pleasant herbal smell and feels very light on the scalp.',
    date: 'Verified Purchase',
  },
  {
    name: 'Rahul Patel',
    location: 'Delhi, India',
    avatar: '👨🏻',
    rating: 5,
    title: 'Best onion oil I have ever used',
    review:
      'I have tried many onion hair oils before but ONIMAA stands out. The quality of ingredients is clearly superior. My hair feels thicker, stronger, and has a natural shine now. Highly recommend for anyone dealing with hair thinning.',
    date: 'Verified Purchase',
  },
  {
    name: 'Anita Desai',
    location: 'Bangalore, India',
    avatar: '👩🏽',
    rating: 5,
    title: 'My whole family uses it now!',
    review:
      'Started using ONIMAA for my postpartum hair loss and the results were amazing. Now my husband and mother-in-law also use it regularly. It is gentle, effective, and the packaging is beautiful. Worth every penny!',
    date: 'Verified Purchase',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group"
    >
      <div className="relative p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-100/40 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
        {/* Quote icon */}
        <div className="absolute top-6 right-6 text-primary-100 group-hover:text-primary-200 transition-colors">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
          </svg>
        </div>

        {/* Rating */}
        <StarRating rating={testimonial.rating} />

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mt-4 mb-3 font-display">{testimonial.title}</h3>

        {/* Review */}
        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">{testimonial.review}</p>

        {/* Author */}
        <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-xl">
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
            <p className="text-xs text-gray-400">{testimonial.location}</p>
          </div>
          <span className="ml-auto text-xs bg-green-50 text-green-600 px-2.5 py-1 rounded-full font-medium">
            ✓ {testimonial.date}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const headingRef = useRef(null)
  const isHeadingInView = useInView(headingRef, { once: true, margin: '-50px' })

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-primary-50/20 to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
            Customer Love
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-5">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Thousands of happy customers trust ONIMAA for their hair care journey.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
