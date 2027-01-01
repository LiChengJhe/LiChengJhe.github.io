import type { ItineraryCategory, ItineraryItem } from '../types'

const ICON_NAME_MAP: Record<string, string> = {
  PlaneLanding: '🛬',
  PlaneTakeoff: '🛫',
  Plane: '✈️',
  Train: '🚆',
  Bus: '🚌',
  Ship: '🚢',
  Hotel: '🏨',
  Utensils: '🍱',
  Coffee: '☕',
  ShoppingBag: '🛍️',
  Landmark: '⛩️',
  Gamepad2: '🎮',
  Castle: '🏰',
  Wand: '🪄',
  Ghost: '👻',
  Biohazard: '🧟',
  Home: '🏡',
}

const CATEGORY_ICON_MAP: Record<ItineraryCategory, string> = {
  flight: '✈️',
  transport: '🚆',
  food: '🍲',
  shopping: '🛍️',
  attraction: '⛩️',
  hotel: '🏨',
  activity: '🎮',
}

const LEADING_EMOJI_RE =
  /^(\p{Extended_Pictographic}+|[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}])/u

export function resolveItemIcon(item: ItineraryItem): string {
  const emojiMatch = item.title?.trim().match(LEADING_EMOJI_RE)
  if (emojiMatch) {
    return emojiMatch[0]
  }
  return ICON_NAME_MAP[item.icon] ?? CATEGORY_ICON_MAP[item.category] ?? '📍'
}
