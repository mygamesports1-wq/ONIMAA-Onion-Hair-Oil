import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Hero({ amazonUrl }) {
  const [activeImage, setActiveImage] = useState(0)
  const images = ['/hero-main.jpg', '/hero-alt.jpg']

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] lg:min-h-screen flex items-center overflow-hidden pt-24 pb-12 lg:pt-20 lg:pb-0"
    >
      {/* === Background Effects === */}
      <div className="absolute inset-0 pointer-events-none grain">
        {/* Aurora glow blobs */}
        <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary-200/40 via-primary-400/20 to-purple-300/30 rounded-full blur-3xl animate-aurora" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gradient-to-tr from-primary-300/30 via-fuchsia-200/20 to-primary-100/40 rounded-full blur-3xl animate-aurora" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/3 left-1/3 w-[250px] h-[250px] bg-primary-200/20 rounded-full blur-2xl animate-aurora" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating sparkle particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { top: '15%', left: '10%', delay: '0s', size: '6px' },
          { top: '25%', left: '80%', delay: '1s', size: '4px' },
          { top: '60%', left: '15%', delay: '2s', size: '5px' },
          { top: '70%', left: '75%', delay: '0.5s', size: '3px' },
          { top: '40%', left: '50%', delay: '1.5s', size: '4px' },
          { top: '85%', left: '40%', delay: '3s', size: '5px' },
          { top: '10%', left: '60%', delay: '2.5s', size: '3px' },
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute animate-sparkle"
            style={{
              top: particle.top,
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          >
            <div
              className="bg-primary-400/60 rounded-full"
              style={{ width: particle.size, height: particle.size }}
            />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-200 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary-700">100% Natural Ingredients</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight mb-6"
            >
              <span className="text-accent">ONIMAA</span>
              <br />
              <span className="gradient-text">Onion Hair Oil</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg sm:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Natural Hair Growth & Hair Fall Control — powered by the ancient wisdom of Ayurveda, enriched with premium botanical ingredients.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold text-lg rounded-2xl shadow-xl shadow-primary-300/40 hover:shadow-primary-400/60 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                Buy on Amazon
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#benefits"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-primary-200 text-primary-700 font-semibold text-lg rounded-2xl hover:bg-primary-50 hover:border-primary-300 transition-all duration-300"
              >
                Learn More
                <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center gap-6 mt-10 justify-center lg:justify-start"
            >
              {[
                { num: '100%', label: 'Natural' },
                { num: '5000+', label: 'Happy Users' },
                { num: '4.5★', label: 'Rating' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-xl font-bold text-primary-600">{item.num}</p>
                  <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* === Product Image with Effects === */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative flex justify-center items-center order-1 lg:order-2"
          >
            {/* Morphing blob background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 bg-gradient-to-br from-primary-300/50 via-fuchsia-300/30 to-primary-500/40 animate-morph"
              />
            </div>

            {/* Rotating decorative ring - outer */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] animate-spin-slow">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <circle
                    cx="200" cy="200" r="190"
                    fill="none"
                    stroke="url(#ring-gradient)"
                    strokeWidth="1"
                    strokeDasharray="8 12"
                    opacity="0.4"
                  />
                  <defs>
                    <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Rotating decorative ring - inner */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[240px] h-[240px] sm:w-[270px] sm:h-[270px] lg:w-[330px] lg:h-[330px] animate-spin-slow-reverse">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <circle
                    cx="200" cy="200" r="185"
                    fill="none"
                    stroke="url(#ring-gradient-2)"
                    strokeWidth="1.5"
                    strokeDasharray="4 18 12 6"
                    opacity="0.3"
                  />
                  <defs>
                    <linearGradient id="ring-gradient-2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#c084fc" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Main product image with effects */}
            <motion.div
              className="relative z-10 hover-tilt"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Image container with reveal animation */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-300/30 animate-reveal">
                {/* Active image */}
                <motion.img
                  key={activeImage}
                  src={images[activeImage]}
                  alt="ONIMAA Onion Hair Oil - Premium Natural Hair Growth Oil"
                  className="relative z-10 w-56 sm:w-64 lg:w-72 xl:w-80 aspect-[3/4] object-cover"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  loading="eager"
                />

                {/* Shimmer overlay on image */}
                <div className="absolute inset-0 z-20 shimmer pointer-events-none rounded-[2rem]" />

                {/* Soft vignette */}
                <div className="absolute inset-0 z-20 pointer-events-none rounded-[2rem] bg-gradient-to-t from-black/10 via-transparent to-white/5" />
              </div>

              {/* Image selector dots */}
              <div className="flex justify-center gap-2 mt-4">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`transition-all duration-300 rounded-full ${
                      activeImage === i
                        ? 'w-8 h-2.5 bg-gradient-to-r from-primary-500 to-primary-400 shadow-lg shadow-primary-300/50'
                        : 'w-2.5 h-2.5 bg-primary-200 hover:bg-primary-300'
                    }`}
                    aria-label={`View product image ${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Floating badges around the product */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
              className="absolute top-4 sm:top-8 -right-2 sm:right-0 lg:right-2 glass px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl shadow-lg z-20"
            >
              <p className="text-xs font-semibold text-primary-700">🌿 Ayurvedic</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, type: 'spring' }}
              className="absolute bottom-20 sm:bottom-24 -left-2 sm:left-0 lg:-left-2 glass px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl shadow-lg z-20"
            >
              <p className="text-xs font-semibold text-primary-700">✨ No Chemicals</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6, type: 'spring' }}
              className="absolute bottom-8 sm:bottom-10 -right-2 sm:right-2 glass px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl shadow-lg z-20"
            >
              <p className="text-xs font-semibold text-primary-700">💪 Stronger Hair</p>
            </motion.div>

            {/* Floating leaf particles */}
            {['🍃', '✨', '🌱'].map((emoji, i) => (
              <div
                key={i}
                className="absolute animate-drift text-lg opacity-60 z-20"
                style={{
                  bottom: `${20 + i * 15}%`,
                  left: `${10 + i * 30}%`,
                  animationDelay: `${i * 2}s`,
                  animationDuration: `${5 + i}s`,
                }}
              >
                {emoji}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
