import { photoNarrativeByFile } from '../data/storyGraph';

const heroImageMap = import.meta.glob('../assets/hero/*', {
  eager: true,
  import: 'default'
});

const memoryImageMap = import.meta.glob('../assets/memories/*', {
  eager: true,
  import: 'default'
});

/**
 * Resolve an image URL from src/assets/hero by filename.
 */
export function resolveHeroImage(fileName) {
  if (!fileName) return '';
  return heroImageMap[`../assets/hero/${fileName}`] || '';
}

/**
 * Resolve an image URL from src/assets/memories by filename.
 */
export function resolveMemoryImage(fileName) {
  if (!fileName) return '';
  return memoryImageMap[`../assets/memories/${fileName}`] || '';
}

/**
 * Return the ordered list of highlight photos (hero cover first, followed by
 * memory photos in story order).
 */
export function getHighlightPhotos() {
  const heroPhotos = [resolveHeroImage('1.png')].filter(Boolean);
  const memoryPhotos = Object.keys(photoNarrativeByFile)
    .map((fileName) => resolveMemoryImage(fileName))
    .filter(Boolean);

  return [...heroPhotos, ...memoryPhotos];
}
