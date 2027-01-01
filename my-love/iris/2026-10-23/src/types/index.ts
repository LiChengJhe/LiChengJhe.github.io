export interface FlightDetail {
  direction: '去程' | '回程'
  airline: string
  flightNo: string
  fromCity: string
  fromAirport: string
  toCity: string
  toAirport: string
  departureDate: string
  departureTime: string
  arrivalDate: string
  arrivalTime: string
  seats: string
  baggage: string
  duration: string
  terminal: string
  gate?: string
  statusBadge: string
}

export type ItineraryCategory =
  | 'flight'
  | 'transport'
  | 'food'
  | 'shopping'
  | 'attraction'
  | 'hotel'
  | 'activity'

export interface ItineraryItem {
  id: string
  time: string
  title: string
  description?: string
  category: ItineraryCategory
  icon: string
  cost?: string
  location?: string
  elderTips?: string
  mustTry?: string
  transitInfo?: string
  romanticNote?: string
  image?: string
  images?: string[]
  imageCaption?: string
}

export interface DailyPlan {
  dayNumber: number
  dateStr: string
  weekday: string
  title: string
  subtitle: string
  weatherSummary: string
  transportPass: string
  tags: string[]
  albumUrl?: string
  hasAlternative?: boolean
  planAName?: string
  planBName?: string
  itemsPlanA: ItineraryItem[]
  itemsPlanB?: ItineraryItem[]
}

export interface MemoryHighlight {
  icon: string
  place: string
  text: string
  dayNumber: number
}

export interface BirthdayCoupon {
  id: string
  icon: string
  title: string
  description: string
  expiry: string
  redeemed: boolean
}

export interface NavLinkItem {
  href: string
  icon: string
  label: string
  mobileTitle: string
  mobileDesc: string
  special?: boolean
  badge?: string
  external?: boolean
  variant?: 'default' | 'special' | 'photos' | 'coupon'
}

export interface QuickDayItem {
  day: number
  label: string
  icon: string
  spot: string
  shortTitle: string
}
