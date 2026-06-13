import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ingredients = [
  {
    name: 'Onion',
    emoji: '🧅',
    color: 'from-amber-100 to-amber-200',
    hoverColor: 'from-amber-400 to-amber-500',
    description: 'Rich in sulfur, boosts collagen production and promotes thicker hair growth.',
  },
  {
    name: 'Bhringraj',
    emoji: '🌿',
    color: 'from-green-100 to-green-200',
    hoverColor: 'from-green-400 to-green-500',
    description: 'Known as the "King of Herbs" for hair, prevents premature graying and hair loss.',
  },
  {
    name: 'Amla',
    emoji: '🫒',
    color: 'from-lime-100 to-lime-200',
    hoverColor: 'from-lime-400 to-lime-500',
    description: 'Packed with Vitamin C and antioxidants, strengthens follicles and adds shine.',
  },
  {
    name: 'Kalonji',
    emoji: '🌰',
    color: 'from-stone-100 to-stone-200',
    hoverColor: 'from-stone-400 to-stone-500',
    description: 'Black seed oil revitalizes damaged hair and stimulates new hair growth.',
  },
  {
    name: 'Castor Oil',
    emoji: '💧',
    color: 'from-yellow-100 to-yellow-200',
    hoverColor: 'from-yellow-400 to-yellow-500',
    description: 'Deeply moisturizes scalp, reduces split ends, and thickens hair naturally.',
  },
]

function IngredientCard({ ingredient, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, type: 'spring', stiffness: 100 }}
      className="group"
    >
      <div className="relative p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-3 text-center overflow-hidden">
        {/* Hover background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${ingredient.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

        <div className="relative z-10">
          <div className="text-5xl sm:text-6xl mb-4 group-hover:scale-125 transition-transform duration-500">
            {ingredient.emoji}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 font-display">{ingredient.name}</h3>
          <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-700 transition-colors">
            {ingredient.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Ingredients() {
  const headingRef = useRef(null)
  const isHeadingInView = useInView(headingRef, { once: true, margin: '-50px' })

  return (
    <section id="ingredients" className="py-24 sm:py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
            Pure & Natural
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-5">
            Key <span className="gradient-text">Ingredients</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            A potent blend of time-tested Ayurvedic herbs and oils, each selected for its proven hair care benefits.
          </p>
        </motion.div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {ingredients.map((ingredient, index) => (
            <IngredientCard key={ingredient.name} ingredient={ingredient} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
