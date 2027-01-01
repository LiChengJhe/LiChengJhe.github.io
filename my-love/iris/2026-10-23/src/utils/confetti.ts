import confetti from 'canvas-confetti'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function triggerHeartBurst(originX = 0.5, originY = 0.65) {
  if (prefersReducedMotion()) return

  confetti({
    particleCount: 28,
    spread: 65,
    origin: { x: originX, y: originY },
    colors: ['#d45672', '#f28ca0', '#b5382e', '#d99b38'],
    ticks: 180,
    gravity: 0.85,
    scalar: 1.05,
  })
}
