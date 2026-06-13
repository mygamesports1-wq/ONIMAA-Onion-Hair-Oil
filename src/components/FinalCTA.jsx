import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

/* Animated counter component */
function AnimatedNumber({ target, suffix = '' }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, target, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.floor(v)),
    })
    return controls.stop
  }, [isInView, target])

  return <span ref={ref}>{display}{suffix}</span>
}

export default function FinalCTA({ amazonUrl }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-300, 300], [3, -3])
  const rotateY = useTransform(mouseX, [-300, 300], [-3, 3])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100/50 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-200/30 rounded-full blur-3xl animate-aurora" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary-300/20 rounded-full blur-3xl animate-aurora" style={{ animationDelay: '4s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 1200 }}
        >
          <motion.div
            className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden"
            style={{ rotateX, rotateY }}
            transition={{ type: 'spring', stiffness: 150, damping: 25 }}
          >
            {/* Dark card background with layered gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-[#1a1730] to-primary-900" />

            {/* Animated mesh gradient overlay */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-gradient-to-bl from-primary-500/40 via-fuchsia-500/20 to-transparent rounded-full blur-3xl animate-aurora" />
              <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-gradient-to-tr from-primary-400/30 via-violet-500/20 to-transparent rounded-full blur-3xl animate-aurora" style={{ animationDelay: '3s' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-primary-600/15 rounded-full blur-2xl animate-morph" />
            </div>

            {/* Subtle grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />

            {/* Floating light orbs */}
            <div className="absolute top-6 right-10 w-2 h-2 bg-primary-400/60 rounded-full animate-sparkle" />
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-fuchsia-400/50 rounded-full animate-sparkle" style={{ animationDelay: '1.5s' }} />
            <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-violet-400/40 rounded-full animate-sparkle" style={{ animationDelay: '2.5s' }} />
            <div className="absolute bottom-10 right-1/3 w-1 h-1 bg-primary-300/60 rounded-full animate-sparkle" style={{ animationDelay: '0.8s' }} />

            {/* Content */}
            <div className="relative z-10 p-6 sm:p-10 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                {/* Product Image with effects */}
                <motion.div
                  initial={{ opacity: 0, x: -40, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                  transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
                  className="flex justify-center"
                >
                  <div className="relative group">
                    {/* Pulsing glow ring behind image */}
                    <div className="absolute -inset-3 sm:-inset-4 rounded-[2rem] bg-gradient-to-br from-primary-500/30 via-fuchsia-500/20 to-primary-400/30 blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-700 animate-morph" />

                    {/* Rotating border ring */}
                    <div className="absolute -inset-1.5 rounded-[1.8rem] animate-spin-slow overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-conic from-primary-500 via-transparent via-30% to-primary-500 opacity-40" 
                        style={{
                          background: 'conic-gradient(from 0deg, #7c3aed 0%, transparent 30%, transparent 70%, #7c3aed 100%)',
                        }}
                      />
                    </div>

                    {/* Image */}
                    <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl shadow-black/30">
                      <motion.img
                        src="/cta-product.jpg"
                        alt="ONIMAA Onion Hair Oil with natural ingredients"
                        className="w-60 sm:w-72 lg:w-80 aspect-[3/4] object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        loading="lazy"
                      />

                      {/* Shimmer sweep */}
                      <div className="absolute inset-0 shimmer pointer-events-none" />

                      {/* Bottom gradient fade */}
                      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/10 transition-colors duration-500 pointer-events-none" />
                    </div>

                    {/* Floating ingredient badges */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 1, type: 'spring' }}
                      className="absolute -left-3 sm:-left-6 top-1/4 glass-dark px-3 py-2 rounded-xl shadow-lg z-20"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🧅</span>
                        <span className="text-xs font-semibold text-primary-300">Onion Extract</span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 1.2, type: 'spring' }}
                      className="absolute -right-3 sm:-right-6 top-1/2 glass-dark px-3 py-2 rounded-xl shadow-lg z-20"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🌿</span>
                        <span className="text-xs font-semibold text-primary-300">Bhringraj</span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.4, type: 'spring' }}
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-dark px-3 py-2 rounded-xl shadow-lg z-20"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">💧</span>
                        <span className="text-xs font-semibold text-primary-300">100% Natural</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* CTA Content */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-center lg:text-left"
                >
                  {/* Eyebrow badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-6"
                  >
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-primary-300">Limited Time Offer</span>
                  </motion.div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
                    Ready for Your
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-fuchsia-300 to-primary-400">
                      Hair Transformation?
                    </span>
                  </h2>

                  <p className="text-gray-400 text-base sm:text-lg mb-8 leading-relaxed max-w-md mx-auto lg:mx-0">
                    Join thousands of happy customers who have transformed their hair with ONIMAA. Start your journey to healthier, stronger hair today.
                  </p>

                  {/* Stats row with animated counters */}
                  <div className="flex items-center gap-4 sm:gap-6 justify-center lg:justify-start mb-8">
                    <div className="text-center px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-2xl sm:text-3xl font-bold text-white">
                        ₹<AnimatedNumber target={299} />
                      </p>
                      <p className="text-xs text-gray-400 mt-1">Starting at</p>
                    </div>
                    <div className="text-center px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-2xl sm:text-3xl font-bold text-primary-300">
                        <AnimatedNumber target={5000} suffix="+" />
                      </p>
                      <p className="text-xs text-gray-400 mt-1">Happy Users</p>
                    </div>
                    <div className="text-center px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-2xl sm:text-3xl font-bold text-fuchsia-300">
                        4.5★
                      </p>
                      <p className="text-xs text-gray-400 mt-1">Rating</p>
                    </div>
                  </div>

                  {/* CTA Button with animated border */}
                  <div className="relative inline-block group">
                    {/* Animated glow behind button */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-fuchsia-500 to-primary-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition-opacity duration-500 animate-aurora" />

                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-primary-600 via-primary-500 to-fuchsia-500 text-white font-bold text-lg rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                      </svg>
                      Order Now on Amazon
                      <motion.svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </motion.svg>
                    </a>
                  </div>

                  {/* Trust signals */}
                  <div className="flex items-center gap-4 sm:gap-6 justify-center lg:justify-start mt-6">
                    {[
                      { icon: '🔒', text: 'Secure Checkout' },
                      { icon: '🚚', text: 'Free Delivery' },
                      { icon: '↩️', text: '30-Day Returns' },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-1.5">
                        <span className="text-sm">{item.icon}</span>
                        <span className="text-xs text-gray-500">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
