export const revealVariants = {
  hidden: (distance) => ({ opacity: 0, y: distance }),
  visible: { opacity: 1, y: 0 },
}

export const revealTransition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
}
