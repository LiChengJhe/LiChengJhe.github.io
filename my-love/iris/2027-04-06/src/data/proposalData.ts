import type { ArchiveLink, MemoryItem, NavItem, StoryMilestone, VowItem } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { id: 'story', label: '我們的故事' },
  { id: 'memories', label: '珍藏回憶' },
  { id: 'letter', label: '求婚手寫信' },
  { id: 'proposal', label: '求婚時刻' },
]

export const RELATIONSHIP_DATES = {
  knownSince: '2023-02-18',
  togetherSince: '2023-04-23',
  proposalDate: '2027-04-06',
} as const

export const HERO_DATA = {
  eyebrow: '2027 · 04 · 06',
  title: '彥伃，嫁給我好嗎？',
  englishSubtitle: 'From our first message to forever',
  lead: '從 2023 年日本的一則訊息、九芎湖落下的油桐花，到一起看過的東京星火與關西海風——我們像狸貓和河童一樣並肩走過一千多個日子。今天，我想正式牽起妳的手，把接下來的餘生都交給妳。',
  photos: [
    { src: './images/hero-1.jpg', alt: '承哲與彥伃的甜蜜合影' },
    { src: './images/hero-2.png', alt: '承哲與彥伃的珍藏合照' },
  ],
  caption: '妳的笑容，始終是我心裡最溫柔的歸屬。',
}

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'first-message',
    date: '2023.02.18',
    chapter: 'Chapter 01',
    title: '一則剛剛好的訊息，把妳帶進我的世界',
    description:
      '那時我人在日本旅行，透過 Pairs 和妳聊上了天。為了找一個自然又不唐突的理由見妳，我主動幫妳代購 Yosistamp；原本只是小小的藉口，卻成了我這輩子最幸運的起點。',
    quote: '「從那天開始，偶然慢慢走成了我們的每一天。」',
    image: './images/story-start.jpg',
    imageAlt: '2023 年 2 月相遇起點紀念照',
  },
  {
    id: 'tung-blossom',
    date: '2023.04.23',
    chapter: 'Chapter 02',
    title: '九芎湖油桐花下，成為我們',
    description:
      '花瓣落下來的時候，妳站在油桐花樹下回頭看我，那一幕像春天親手寫好的情書。這一天我們牽起了手，把原本安靜的喜歡，正式說成了屬於彼此的開始。',
    quote: '「花開得正好，而我們從這天開始成為我們。」',
    image: './images/story-tung-blossom.png',
    imageAlt: '九芎湖油桐花樹下的笑顏',
    imagePosition: '60% 15%',
  },
  {
    id: 'first-year-holidays',
    date: '2023.08 – 12',
    chapter: 'Chapter 03',
    title: '第一個七夕、生日與聖誕節',
    description:
      '在一起的第一年，我學著把每一份想念寫進專屬網頁裡。從七夕的浪漫、十月為妳許下的生日心願，到十二月並肩過聖誕，每個節日都因為有妳而有了溫度。',
    quote: '「平凡的日子，只要身邊是妳，就會自己發亮。」',
    image: './images/story-qixi-2023.png',
    imageAlt: '2023 年七夕專屬回憶',
    archiveUrl: 'https://lichengjhe.github.io/my-love/iris/2023-08-22/index.html',
    archiveLabel: '重溫 2023 七夕頁',
  },
  {
    id: 'tokyo-trip',
    date: '2024',
    chapter: 'Chapter 04',
    title: '淺草和服與東京迪士尼的童話',
    description:
      '穿上和服漫步在異鄉街頭，又在迪士尼像孩子一樣大笑奔跑。那趟旅行讓我深深確定：不管去世界哪一個角落，只要牽著妳的手，每一步都踏實又幸福。',
    quote: '「和服下的笑顏，是旅途中最美的風景。」',
    image: './images/memory-asakusa.png',
    imageAlt: '淺草和服之旅合影',
  },
  {
    id: 'second-anniversary',
    date: '2025.04.23',
    chapter: 'Chapter 05',
    title: '交往兩週年，把心動收進相簿',
    description:
      '走過兩年時光，我們一起烘焙、攀岩、逛燈會、在王品牛排燭光下笑得像小朋友，也在史努比路跑的賽道上並肩流汗。我們像狸貓與河童，越來越默契，也越來越離不開彼此。',
    quote: '「每一張照片、每一句話，都只為陪妳到永遠。」',
    image: './images/story-anniversary-2025.png',
    imageAlt: '2025 年交往兩週年紀念',
    archiveUrl: 'https://lichengjhe.github.io/my-love/iris/2025-04-23/index.html',
    archiveLabel: '重溫兩週年紀念頁',
  },
  {
    id: 'kansai-journey',
    date: '2026.10.23',
    chapter: 'Chapter 06',
    title: '關西初秋之旅，與那句溫柔的約定',
    description:
      '我們一起走過宇治茶香、任天堂博物館、海之京都伊根舟屋、琵琶湖山頂露台與環球影城的夜色。那次在關西，我悄悄把戒指的心意告訴了妳，也向妳承諾會用更多行動讓妳感到安心踏實。',
    quote: '「我知道妳有妳的步調，我願意一直陪妳走到準備好的那一天。」',
    image: './images/kansai-biwako.jpg',
    imageAlt: '2026 年關西琵琶湖山頂露台回憶',
    archiveUrl: 'https://lichengjhe.github.io/my-love/iris/2026-10-23/dist/index.html',
    archiveLabel: '重溫 2026 關西生日頁',
  },
  {
    id: 'proposal-day',
    date: '2027.04.06',
    chapter: 'Chapter 07 · Today',
    title: '今天，我想再次拿出戒指問妳',
    description:
      '四年的時間，足以把心動釀成篤定。謝謝妳陪我走過所有日常與遠行，也教會我如何溫柔地愛一個人。今天的我比過去任何一天都更確定——我想娶妳回家。',
    quote: '「這一次，換我用餘生回答所有關於幸福的問題。」',
    image: './images/kansai-usj-night.jpg',
    imageAlt: '環球影城城堡夜色煙火',
  },
]

export const MEMORY_CATEGORY_LABELS: Record<Exclude<MemoryItem['category'], never>, string> = {
  daily: '日常約會',
  celebration: '節日慶祝',
  travel: '日本旅行',
}

export const MEMORY_YEAR_META: Record<MemoryItem['year'], { title: string; subtitle: string }> = {
  '2023': {
    title: '2023 · 相遇與心動',
    subtitle: '從第一次約會、油桐花牽手，到第一個浪漫七夕',
  },
  '2024': {
    title: '2024 · 並肩看世界',
    subtitle: '一起穿上淺草和服、奔向東京迪士尼，也收下四季日常',
  },
  '2025': {
    title: '2025 · 兩週年與默契',
    subtitle: '兩週年的心跳、燭光生日笑容，與並肩奔跑的青春',
  },
  '2026': {
    title: '2026 · 關西初秋浪漫',
    subtitle: '宇治茶香、伊根海風、琵琶湖與環球影城的難忘旅程',
  },
}

export const MEMORIES: MemoryItem[] = [
  // 2023
  {
    id: 'baking',
    title: '小日子烘焙坊的午後',
    year: '2023',
    date: '2023.04.01',
    location: '第一次一起做蛋糕',
    category: 'daily',
    caption: '從攪拌、入模到裝飾，邊忙邊笑，烤出了「以後還想再一起來」的甜蜜期待。',
    image: './images/memory-baking.jpg',
    alt: '小日子烘焙坊一起做蛋糕的合影',
  },
  {
    id: 'xpark',
    title: 'XPark 的藍色光影',
    year: '2023',
    date: '2023.04.16',
    location: '桃園 XPark 水族館',
    category: 'daily',
    caption: '在水光流動的玻璃世界裡，妳終於願意和我拍下合照，那份心動我一直記在心裡。',
    image: './images/memory-xpark.png',
    alt: 'XPark 水族館合影',
  },
  {
    id: 'tung-blossom-memory',
    title: '九芎湖油桐花 · 交往紀念日',
    year: '2023',
    date: '2023.04.23',
    location: '九芎湖雲夢山丘',
    category: 'celebration',
    caption: '花瓣落下來的那天，我們牽起了手，正式寫下「我們」的第一頁。',
    image: './images/story-tung-blossom.png',
    alt: '九芎湖油桐花樹下的笑顏',
    objectPosition: '60% 15%',
  },
  {
    id: 'qixi-2023',
    title: '第一個專屬七夕',
    year: '2023',
    date: '2023.08.22',
    location: '七夕情人節紀念',
    category: 'celebration',
    caption: '屬於我們的第一個七夕，把思念與祝福悄悄藏進專屬網頁裡。',
    image: './images/story-qixi-2023.png',
    alt: '2023 年七夕專屬紀念圖',
  },

  // 2024
  {
    id: 'asakusa',
    title: '淺草和服漫步',
    year: '2024',
    date: '2024',
    location: '日本東京 · 淺草',
    category: 'travel',
    caption: '和服下的笑顏，是旅途中最美的風景。漫步異鄉街頭，彼此的陪伴讓每一步都踏實。',
    image: './images/memory-asakusa.png',
    alt: '穿著和服在淺草街頭的合影',
  },
  {
    id: 'disney',
    title: '東京迪士尼的夢',
    year: '2024',
    date: '2024',
    location: '日本東京 · 迪士尼樂園',
    category: 'travel',
    caption: '在童話國度裡像孩子一樣歡笑奔跑，把快樂與夢想都收藏進彼此心底。',
    image: './images/memory-disney.png',
    alt: '東京迪士尼快樂瞬間',
  },
  {
    id: 'sakura',
    title: '櫻花樹下的我們',
    year: '2024',
    date: '2024',
    location: '春日花見',
    category: 'daily',
    caption: '櫻花飄落時，妳的笑容比花還燦爛。愛如春日花雨，輕輕落在我們肩上。',
    image: './images/memory-sakura.png',
    alt: '櫻花樹下合影',
  },
  {
    id: 'teamlab',
    title: 'TeamLab 光影倒影',
    year: '2024',
    date: '2024',
    location: '光影藝術展',
    category: 'daily',
    caption: '光影交織的空間裡，鏡面反射著同樣的笑意，把繽紛與溫暖收進心底。',
    image: './images/memory-teamlab.png',
    alt: 'TeamLab 光影展覽合影',
  },

  // 2025
  {
    id: 'anniversary-2025',
    title: '交往兩週年紀念',
    year: '2025',
    date: '2025.04.23',
    location: '兩週年專屬紀念',
    category: 'celebration',
    caption: '兩年的擁抱與陪伴，把未來的每一次冒險都打包進同頻的心跳裡。',
    image: './images/story-anniversary-2025.png',
    alt: '2025 年交往兩週年紀念照',
  },
  {
    id: 'wang-steak',
    title: '王品牛排的燭光笑顏',
    year: '2025',
    date: '2025.10',
    location: '生日燭光晚餐',
    category: 'celebration',
    caption: '端上寫著生日祝福的小甜點時，妳笑得像小朋友一樣發光，是我見過最美的風景。',
    image: './images/memory-wang-steak.png',
    alt: '王品牛排慶生合影',
  },
  {
    id: 'snoopy-run',
    title: '史努比路跑的青春腳步',
    year: '2025',
    date: '2025',
    location: '史努比主題路跑',
    category: 'daily',
    caption: '不是為了成績，而是為了和妳並肩奔跑，記住這段笑著流汗的青春回憶。',
    image: './images/memory-snoopy-run.png',
    alt: '史努比路跑合影',
  },

  // 2026
  {
    id: 'uji',
    title: '京都宇治平等院',
    year: '2026',
    date: '2026.10',
    location: '日本京都 · 宇治',
    category: 'travel',
    caption: '阿字池倒映著千年鳳凰堂，但我眼裡最好看的風景，始終是身邊微笑的妳。',
    image: './images/kansai-uji.jpg',
    alt: '京都宇治平等院鳳凰堂',
  },
  {
    id: 'ine',
    title: '海之京都 · 伊根舟屋',
    year: '2026',
    date: '2026.10',
    location: '日本京都 · 伊根灣',
    category: 'travel',
    caption: '微涼海風與成群海鷗環繞，妳依偎在我身邊的溫度好真實、好溫暖。',
    image: './images/kansai-ine.jpg',
    alt: '伊根灣遊覽船風景',
  },
  {
    id: 'biwako',
    title: '琵琶湖山頂露台',
    year: '2026',
    date: '2026.10',
    location: '日本滋賀 · 琵琶湖',
    category: 'travel',
    caption: '站在 1,100 公尺的山頂俯瞰湛藍湖面，只要身邊是妳，處處都是最美的風景。',
    image: './images/kansai-biwako.jpg',
    alt: '滋賀琵琶湖山頂露台風景',
  },
  {
    id: 'lacollina',
    title: '近江八幡童話草屋',
    year: '2026',
    date: '2026.10',
    location: '日本滋賀 · La Collina',
    category: 'travel',
    caption: '在童話般的草屋前幫妳捕捉仙氣滿滿的美照，只要身邊是妳，處處都是童話。',
    image: './images/kansai-lacollina.jpg',
    alt: 'La Collina 近江八幡童話草屋',
  },
  {
    id: 'mario',
    title: '超級任天堂世界',
    year: '2026',
    date: '2026.10',
    location: '大阪環球影城 USJ',
    category: 'travel',
    caption: '一起敲磚塊收集金幣、像小孩一樣歡呼，和妳在一起永遠不會無聊。',
    image: './images/kansai-mario.jpg',
    alt: '環球影城瑪利歐世界碧姬公主城堡',
  },
  {
    id: 'usj-night',
    title: '魔法城堡夜色 · 生日慶典',
    year: '2026',
    date: '2026.10.23',
    location: '大阪環球影城 · 活米村',
    category: 'celebration',
    caption: '在 10/23 生日夜色裡牽緊妳的手，默默許下心願：往後的每一場冒險，我都會保護妳。',
    image: './images/kansai-usj-night.jpg',
    alt: '霍格華茲城堡夜間煙火',
  },
]

export const PROPOSAL_LETTER = {
  envelopeTitle: '致我最愛的彥伃',
  envelopeHint: '輕點火漆印章，拆開 2027.04.06 的求婚信',
  salutation: '親愛的彥伃：',
  paragraphs: [
    '還記得 2023 年 2 月，我在日本傳給妳的那則訊息嗎？那時候的我只是想找個理由見妳，卻沒想到這一見，就讓妳成了我生命裡最重要的人。',
    '從九芎湖油桐花落下的那天起，我們一起走過了將近四年的春夏秋冬。我們像狸貓和河童一樣，有說不完的日常默契，一起在烘焙坊做蛋糕、在 XPark 拍下第一張合照、在東京與關西留下數不清的笑聲。',
    '謝謝妳總是那麼善良、貼心，在我累的時候給我最溫暖的擁抱；也謝謝妳教會我，真正的愛不是計算，而是把彼此放進心裡、溫柔地珍惜。',
    '去年秋天在關西，我曾對妳說過，我會用更多的愛和行動讓妳感到安心踏實，等到我再次拿出戒指的那一天。今天，2027 年 4 月 6 日，我想站在妳面前，非常認真、也非常篤定地告訴妳：',
    '未來的路還很長，無論晴天雨天、無論平凡的柴米油鹽還是下一次只屬於我們兩個人的遠行，我都想當妳最可靠的靠山、專屬司機與提袋大臣，陪妳慢慢變老。',
  ],
  closing: '謝謝妳出現在我的生命裡。這一次，讓我牽著妳的手，走進我們的下一個篇章吧。',
  signatureRole: '永遠愛妳的',
  signatureName: '承哲 (Cheng-Jhe)',
  signatureDate: '2027 年 4 月 6 日',
}

export const LIFELONG_VOWS: VowItem[] = [
  {
    number: '01',
    title: '把妳放在心上第一順位',
    detail: '無論生活多忙碌，妳的感受與笑容永遠是我最在意的事，永遠溫柔以待、認真傾聽。',
  },
  {
    number: '02',
    title: '專屬司機、提袋大臣與可靠靠山',
    detail: '上山下海我都陪妳去，遇到任何風雨我都在妳前面，讓妳可以一直安心做那個愛笑的女孩。',
  },
  {
    number: '03',
    title: '一起把世界走成我們的回憶',
    detail: '從日常散步到兩人專屬的海外旅行，把每一個紀念日與平凡午後，都過成最幸福的故事。',
  },
]

export const PROPOSAL_MOMENT = {
  eyebrow: 'The Question · 2027.04.06',
  promptBeforeOpen: '準備好了嗎？輕輕打開這只只屬於妳的戒指盒。',
  openBoxLabel: '打開戒指盒',
  questionHeading: '彥伃，妳願意嫁給我嗎？',
  questionSub: 'Will you marry me, and spend every season of our lives together?',
  yesButton: '我願意！Yes, I Do 💍',
  hesitateButton: '讓我再考慮一下下…',
  hesitateReplies: [
    '沒關係，我願意一直等妳，順便再幫妳多挑一隻自嘲熊 🐻',
    '好啦，那今天先牽緊手，明天我再溫柔問一次，問到妳點頭為止 💛',
    '提醒一下：專屬司機兼提袋大臣的終身保固名額，永遠只留給彥伃喔 🚗',
    '妳看，我們連油桐花跟關西的海鷗都幫忙作證了，真的不按左邊那顆嗎？✨',
  ],
  acceptedTitle: 'She Said Yes!',
  acceptedSubtitle: '從 2027 年 4 月 6 日起，我們的名字正式寫進同一個未來。',
  acceptedQuote: '「往後餘生，請多指教，我的未婚妻。」',
  replayFireworks: '再放一次慶祝煙火 ✨',
}

export const ARCHIVE_LINKS: ArchiveLink[] = [
  { date: '2023.08.22', label: '七夕', url: 'https://lichengjhe.github.io/my-love/iris/2023-08-22/index.html' },
  { date: '2023.10.23', label: '生日', url: 'https://lichengjhe.github.io/my-love/iris/2023-10-23/index.html' },
  { date: '2023.12.25', label: '聖誕', url: 'https://lichengjhe.github.io/my-love/iris/2023-12-25/index.html' },
  { date: '2025.04.23', label: '兩週年', url: 'https://lichengjhe.github.io/my-love/iris/2025-04-23/index.html' },
  { date: '2025.10.23', label: '生日特輯', url: 'https://lichengjhe.github.io/my-love/iris/2025-10-23/dist/index.html' },
  { date: '2026.04.23', label: '三週年', url: 'https://lichengjhe.github.io/my-love/iris/2026-04-23/dist/index.html' },
  { date: '2026.10.23', label: '關西之旅', url: 'https://lichengjhe.github.io/my-love/iris/2026-10-23/dist/index.html' },
]
