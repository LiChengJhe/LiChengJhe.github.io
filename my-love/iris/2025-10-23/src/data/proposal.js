export const PROPOSAL_STEPS = Object.freeze([
  { id: 'letter', label: '打開心裡話' },
  { id: 'courage', label: '收集勇氣' },
  { id: 'proposal', label: '我要跟妳說' }
]);

export const PROPOSAL_COPY = {
  eyebrow: 'A Question From My Heart',
  title: '在這個屬於我們的時刻',
  subtitle: '想邀請妳一起走向下一段旅程。跟著小小的互動，慢慢揭開我準備的驚喜吧。',
  letterBody:
    '親愛的妳，謝謝妳一直陪在我身邊，讓我每天都覺得很幸福。這些話一直放在心裡，今天想好好說給妳聽。',
  proposalLead:
    '從遇見妳開始，世界都變得溫柔。未來的每一天，我都想牽著妳的手，陪妳看盡人間美好。願意和我一起，寫下屬於我們的幸福故事嗎？',
  question: '妳願意嫁給我，陪我一起白頭偕老嗎？',
  yesReply: '從今以後，讓我們一起牽手到白頭，陪妳走過每一個春夏秋冬。',
  gentleReply: '沒關係～ 因為我相信，妳的心早就和我一起悄悄許下幸福的約定。'
};

export function getCourageMessage(value) {
  const level = Number(value) || 0;
  if (level === 0) return '不管怎樣我都會在妳身邊，現在只差一點點勇氣。';
  if (level <= 25) return '一點一點累積勇氣，像愛慢慢在心裡發芽。';
  if (level <= 50) return '每次想到彼此，心裡的勇氣就會悄悄冒出來。';
  if (level <= 75) return '再靠近一點，我們的心就能緊緊相依。';
  if (level < 100) return '只差一步，讓我們一起牽手跨過這道心門。';
  return '勇氣滿滿，妳的眼神早已給我答案。';
}
