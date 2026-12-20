import { motion, useReducedMotion } from 'motion/react'
import { revealTransition, revealVariants } from '../animations/reveal.js'

export default function Reveal({ children, className = '', delay = 0.20, distance = 48 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      custom={distance}
      variants={revealVariants}
      initial={reduceMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </motion.div>
  )
}
