const heroPhotos = [
  new URL('../assets/hero/1.png', import.meta.url).href,
  new URL('../assets/hero/1.jpg', import.meta.url).href
];

const memoryPhotoFiles = [
  '3.png', '1.jpg', '1.png', '2.jpg', '2.png', '3.jpg',
  '4.jpg', '4.png', '5.jpg', '5.png', '6.png',
  '7.jpg', '7.png', '8.png', '9.png', '11.png',
  '12.png', '13.png', '14.png', '15.png', '16.png',
  '17.png', '18.png', '19.png'
];

export const HERO_PHOTOS = [
  ...heroPhotos,
  ...memoryPhotoFiles.map((file) => new URL(`../assets/memories/${file}`, import.meta.url).href)
];

export const HERO_DATES = {
  knownSince: new Date('2023-02-18T00:00:00'),
  togetherSince: new Date('2023-04-23T00:00:00')
};

export const HERO_COPY = {
  eyebrow: 'Happy Birthday · 2025.10.23',
  title: 'Happy Birthday to You',
  subtitleLines: [
    '有妳在，每一天都是紀念日。',
    '我們就像狸貓和河童，彼此陪伴、感情深厚。',
    '謝謝妳，讓我的世界變得溫柔又浪漫，',
    '妳的陪伴，讓平凡的時光都閃閃發亮。',
    '願往後的日子，我都能牽著妳的手，把愛與幸福寫進我們的故事裡。'
  ],
  visualCaption: '妳的笑容，是我心裡最溫柔的風景。'
};
