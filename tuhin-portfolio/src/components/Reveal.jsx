import { motion, useReducedMotion } from 'motion/react'
import { revealTransition, revealVariants } from '../animations/reveal.js'

export default function Reveal({ children, className = '', delay = 0.20 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </motion.div>
  )
}
