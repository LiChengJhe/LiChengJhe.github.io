const DEFAULT_SYMBOLS = ['♥', '♡', '✦', '❀', '❥'];

/**
 * Generates an evenly distributed set of subtle decorative particles.
 * Uses deterministic spacing with gentle variance so particles never clump awkwardly.
 */
export function createParticles(count = 10, symbols = DEFAULT_SYMBOLS) {
  return Array.from({ length: count }, (_, index) => {
    const slot = ((index + 0.5) / count) * 88 + 6;
    const jitter = ((index * 17) % 9) - 4;

    return {
      id: index,
      left: Math.min(94, Math.max(6, slot + jitter)),
      delay: ((index * 1.9) % 9).toFixed(1),
      duration: (14 + ((index * 3.7) % 10)).toFixed(1),
      size: 14 + ((index * 5) % 12),
      opacity: (0.22 + ((index * 7) % 18) / 100).toFixed(2),
      drift: -24 + ((index * 19) % 48),
      symbol: symbols[index % symbols.length]
    };
  });
}
