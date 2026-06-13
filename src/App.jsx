import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Benefits from './components/Benefits.jsx'
import Ingredients from './components/Ingredients.jsx'
import HowToUse from './components/HowToUse.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'
import FloatingBuyButton from './components/FloatingBuyButton.jsx'

const AMAZON_URL = 'https://www.amazon.in/dp/B0GP134P27?ref=cm_sw_r_cso_cp_apan_dp_C81YTG7ES6QN5DAA68QS'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-white text-gray-900 font-body overflow-hidden">
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar amazonUrl={AMAZON_URL} />
            <main>
              <Hero amazonUrl={AMAZON_URL} />
              <Benefits />
              <Ingredients />
              <HowToUse />
              <Testimonials />
              <FAQ />
              <FinalCTA amazonUrl={AMAZON_URL} />
            </main>
            <Footer />
            <FloatingBuyButton amazonUrl={AMAZON_URL} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
