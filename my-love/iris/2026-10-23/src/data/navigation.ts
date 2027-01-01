import type { NavLinkItem, QuickDayItem } from '../types'

export const GOOGLE_PHOTOS_ALBUM_URL = 'https://photos.app.goo.gl/ndwb8ckgNhVuNw7j9'

export const desktopNavLinks: Pick<NavLinkItem, 'href' | 'icon' | 'label' | 'special'>[] = [
  { href: '#flight', icon: '✈️', label: '機票禮物' },
  { href: '#itinerary', icon: '📅', label: '行程導覽' },
  { href: '#birthday-card', icon: '💌', label: '10/23 生日卡片', special: true },
]

export const mobileNavLinks: NavLinkItem[] = [
  {
    href: '#birthday-card',
    icon: '💌',
    label: '10/23 生日卡片',
    mobileTitle: '10/23 承哲手寫生日卡片',
    mobileDesc: '給最在乎的彥伃 • 藏在心底的真情告白',
    badge: '精選',
    variant: 'special',
  },
  {
    href: '#flight',
    icon: '✈️',
    label: '機票禮物',
    mobileTitle: '機票驚喜與航班資訊',
    mobileDesc: '台灣虎航 IT210 / IT213 舒適飛行紀錄',
    variant: 'default',
  },
  {
    href: '#itinerary',
    icon: '📅',
    label: '行程導覽',
    mobileTitle: '每日精華行程導覽',
    mobileDesc: '關西 6 天 5 夜自由行完整足跡與攻略',
    variant: 'default',
  },
  {
    href: GOOGLE_PHOTOS_ALBUM_URL,
    icon: '📸',
    label: '雲端相簿',
    mobileTitle: 'Google 雲端原圖相簿',
    mobileDesc: '點擊開啟高畫質珍貴旅程照片回憶',
    external: true,
    variant: 'photos',
  },
  {
    href: '#birthday-card',
    icon: '💍',
    label: '甜蜜約定券',
    mobileTitle: '專屬甜蜜約定券',
    mobileDesc: '承諾下一次兩人專屬海外浪漫之旅',
    variant: 'coupon',
  },
]

export const quickDays: QuickDayItem[] = [
  { day: 1, label: 'Day 01', icon: '🛍️', spot: '心齋橋漫步', shortTitle: '心齋橋商圈漫步' },
  { day: 2, label: 'Day 02', icon: '🎮', spot: '任天堂博物館', shortTitle: '沉浸任天堂博物館' },
  { day: 3, label: 'Day 03', icon: '🌊', spot: '天橋立伊根', shortTitle: '天橋立與伊根舟屋' },
  { day: 4, label: 'Day 04', icon: '🏡', spot: '琵琶湖草屋', shortTitle: '琵琶湖與童話草屋' },
  { day: 5, label: 'Day 05', icon: '🏰', spot: '環球影城USJ', shortTitle: '奇幻冒險全日遊' },
  { day: 6, label: 'Day 06', icon: '🛫', spot: '南海特急返台', shortTitle: '南海特急直達返台' },
]

export const dayShortTitleMap: Record<number, string> = Object.fromEntries(
  quickDays.map((item) => [item.day, item.shortTitle])
)
