import confetti from 'canvas-confetti'

const PROPOSAL_PALETTE = ['#d4a373', '#c96b7c', '#f3d5c0', '#fffaf5', '#e6b89c', '#b85d6b']

export function launchProposalCelebration(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  // Initial center burst
  confetti({
    particleCount: 85,
    spread: 75,
    origin: { y: 0.62 },
    colors: PROPOSAL_PALETTE,
    scalar: 1.05,
  })

  // Side champagne & rose petal cannons
  const duration = 2600
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.68 },
      colors: PROPOSAL_PALETTE,
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.68 },
      colors: PROPOSAL_PALETTE,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }

  setTimeout(frame, 260)
}
