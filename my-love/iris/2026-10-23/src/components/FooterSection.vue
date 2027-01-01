<template>
  <footer class="footer-section">
    <div class="container footer-content">
      <div class="footer-seal" aria-hidden="true">🌸</div>

      <h3 class="footer-title font-serif">
        2026 關西浪漫之旅 • 彥伃 10/23 生日特別紀念
      </h3>

      <p class="footer-romantic-quote font-serif">
        「每一次啟程都是因為愛，願這趟關西之旅，在妳心裡留下永恆閃耀的溫暖回憶。」
      </p>

      <div class="footer-credits">
        <span class="credit-badge">💖 承哲 ＆ 彥伃 的甜蜜旅行專屬網頁</span>
        <span class="credit-badge">💑 甜蜜同遊：彥伃 (壽星公主) • 承哲 (專屬領隊)</span>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          © 2026 Kansai Journey • Designed with Love by 承哲 for 彥伃
        </p>
        <button type="button" class="back-to-top-btn" @click="scrollToTop">
          ↑ 回到頂部
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.footer-section {
  background: linear-gradient(180deg, var(--bg-washi), #eee4d6);
  border-top: 1px solid var(--border-subtle);
  padding: 4rem 0 2.75rem;
  margin-top: 3rem;
  text-align: center;
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
}

.footer-seal {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--primary-maple-soft);
  border: 1px solid rgba(181, 56, 46, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.footer-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
}

.footer-romantic-quote {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 600px;
  line-height: 1.85;
}

.footer-credits {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin: 0.35rem 0;
}

.credit-badge {
  font-size: 0.83rem;
  font-weight: 600;
  padding: 0.34rem 0.9rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid var(--border-subtle);
  color: var(--kyoto-indigo);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding-top: 1.75rem;
  border-top: 1px dashed rgba(154, 120, 96, 0.3);
  margin-top: 1.25rem;
  gap: 0.85rem;
}

.copyright {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.back-to-top-btn {
  background: #ffffff;
  border: 1px solid rgba(181, 56, 46, 0.28);
  color: var(--primary-maple);
  padding: 0.4rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.back-to-top-btn:hover {
  background: var(--primary-maple);
  color: #ffffff;
}
</style>
