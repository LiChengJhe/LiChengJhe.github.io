<template>
  <section id="flight" class="flight-section">
    <div class="container">
      <!-- Section Header -->
      <div class="section-title-wrap">
        <span class="section-tag">Birthday Special Gift</span>
        <h2 class="section-title">專屬生日機票禮物 • 登機證</h2>
        <p class="section-desc">
          承哲送給彥伃的 10/23 生日特別獻禮 • 台灣虎航 桃園 (TPE) ⇄ 關西 (KIX) 浪漫起飛
        </p>
      </div>

      <!-- Gift Dedication Card -->
      <div class="gift-banner glass-card">
        <div class="gift-seal" aria-hidden="true">🎁</div>
        <div class="gift-content">
          <div class="gift-badge-row">
            <span class="badge badge-maple">承哲專屬心意</span>
            <span class="badge badge-gold">10/23 彥伃生日禮物</span>
            <span class="badge badge-blush">兩人浪漫同行</span>
          </div>
          <h3 class="gift-title font-serif">
            「親愛的彥伃，這趟旅行的來回機票是送給妳的生日禮物！」
          </h3>
          <p class="gift-text">
            承哲特別贊助彥伃的台灣虎航來回機票作為 10/23 專屬生日禮物（去程 28A/B、回程 28E/F 舒適座位含 20kg 托運），兩人一同展開 6 天 5 夜浪漫甜蜜的關西秋日之旅。
          </p>
          <div class="gift-footer-action">
            <div class="traveler-tags">
              <span class="traveler-tag">👸 彥伃（壽星公主）</span>
              <span class="traveler-tag">🤴 承哲（專屬領隊 / 贊助機票）</span>
            </div>
            <a href="#birthday-card" class="btn btn-blush-soft btn-sm">
              <span>💌 閱讀承哲手寫生日卡片</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Direction Tabs -->
      <div class="flight-tabs" role="tablist" aria-label="航班方向切換">
        <button
          v-for="flight in flightDetails"
          :key="flight.direction"
          type="button"
          role="tab"
          class="flight-tab-btn"
          :class="{ active: activeDirection === flight.direction }"
          :aria-selected="activeDirection === flight.direction"
          @click="activeDirection = flight.direction"
        >
          <span aria-hidden="true">{{ flight.direction === '去程' ? '🛫' : '🛬' }}</span>
          <span>{{ flight.direction }} • {{ flight.flightNo }}</span>
          <span class="tab-route">
            {{ flight.direction === '去程' ? 'TPE → KIX' : 'KIX → TPE' }}
          </span>
        </button>
      </div>

      <!-- Boarding Pass Ticket -->
      <div v-if="activeFlight" class="boarding-pass-wrapper">
        <article class="boarding-pass" aria-label="專屬登機證">
          <!-- Top Accent Bar -->
          <div class="pass-top-ribbon" aria-hidden="true"></div>

          <div class="pass-body-row">
            <!-- Left Main Section -->
            <div class="pass-main">
              <header class="pass-header">
                <div class="airline-brand">
                  <span class="airline-emblem" aria-hidden="true">🐯</span>
                  <div>
                    <h4 class="airline-name">{{ activeFlight.airline }}</h4>
                    <span class="flight-type">
                      BOARDING PASS • 登機證（{{ activeFlight.direction }}）
                    </span>
                  </div>
                </div>
                <div class="pass-status">
                  <span class="status-dot" aria-hidden="true"></span>
                  <span>{{ activeFlight.statusBadge }}</span>
                </div>
              </header>

              <!-- Route Overview -->
              <div class="pass-route">
                <div class="route-city">
                  <div class="city-code font-display">
                    {{ activeFlight.direction === '去程' ? 'TPE' : 'KIX' }}
                  </div>
                  <div class="city-name">{{ activeFlight.fromCity }}</div>
                  <div class="airport-name">{{ activeFlight.fromAirport }}</div>
                  <div class="time-large font-display">{{ activeFlight.departureTime }}</div>
                  <div class="date-tag">{{ activeFlight.departureDate }}</div>
                </div>

                <div class="route-middle">
                  <div class="flight-duration">{{ activeFlight.duration }}</div>
                  <div class="flight-track" aria-hidden="true">
                    <span class="track-line"></span>
                    <span class="plane-icon-mid">✈️</span>
                    <span class="track-line"></span>
                  </div>
                  <div class="flight-number-tag font-display">{{ activeFlight.flightNo }}</div>
                </div>

                <div class="route-city text-right">
                  <div class="city-code font-display">
                    {{ activeFlight.direction === '去程' ? 'KIX' : 'TPE' }}
                  </div>
                  <div class="city-name">{{ activeFlight.toCity }}</div>
                  <div class="airport-name">{{ activeFlight.toAirport }}</div>
                  <div class="time-large font-display">{{ activeFlight.arrivalTime }}</div>
                  <div class="date-tag">{{ activeFlight.arrivalDate }}</div>
                </div>
              </div>

              <!-- Flight Metadata Grid -->
              <dl class="pass-info-grid">
                <div class="info-cell">
                  <dt class="info-label">PASSENGER / 乘客</dt>
                  <dd class="info-value font-display is-maple">YEN-YU / 彥伃 (壽星)</dd>
                  <dd class="info-sub">同行：CHENG-JHE / 承哲</dd>
                </div>
                <div class="info-cell">
                  <dt class="info-label">SEAT / 指定座位</dt>
                  <dd class="info-value font-display is-gold">{{ activeFlight.seats }}</dd>
                  <dd class="info-sub">舒適連座 / 靠窗風景</dd>
                </div>
                <div class="info-cell">
                  <dt class="info-label">BAGGAGE / 行李</dt>
                  <dd class="info-value">{{ activeFlight.baggage }}</dd>
                  <dd class="info-sub">20kg 托運已含入</dd>
                </div>
                <div class="info-cell">
                  <dt class="info-label">TERMINAL / 航廈</dt>
                  <dd class="info-value">{{ activeFlight.terminal }}（第一航廈）</dd>
                  <dd class="info-sub">起飛前 2.5 小時開櫃</dd>
                </div>
              </dl>
            </div>

            <!-- Perforated Tear Line -->
            <div class="pass-divider" aria-hidden="true">
              <div class="cutout cutout-top"></div>
              <div class="dashed-line"></div>
              <div class="cutout cutout-bottom"></div>
            </div>

            <!-- Right Ticket Stub -->
            <aside class="pass-stub">
              <div class="stub-header">
                <span class="stub-logo font-display">KANSAI 2026</span>
                <span class="stub-gift-tag">BIRTHDAY GIFT</span>
              </div>

              <div class="stub-content">
                <div class="stub-flight-no font-display">{{ activeFlight.flightNo }}</div>
                <div class="stub-route-code">
                  {{ activeFlight.direction === '去程' ? 'TPE → KIX' : 'KIX → TPE' }}
                </div>

                <div class="stub-detail">
                  <div class="stub-label">PASSENGERS</div>
                  <div class="stub-val">彥伃 &amp; 承哲</div>
                </div>

                <div class="stub-detail">
                  <div class="stub-label">DEPARTURE</div>
                  <div class="stub-val">
                    {{ activeFlight.departureDate.split(' ')[0] }} {{ activeFlight.departureTime }}
                  </div>
                </div>

                <div class="stub-detail">
                  <div class="stub-label">SEATS</div>
                  <div class="stub-val font-display">
                    {{ activeFlight.seats.split(' ')[0] }}
                  </div>
                </div>
              </div>

              <div class="barcode-wrap" aria-hidden="true">
                <div class="barcode-lines"></div>
                <div class="barcode-number">TIGER-IRIS-1023-2026</div>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { flightDetails } from '../data/flights'

const activeDirection = ref<'去程' | '回程'>('去程')

const activeFlight = computed(
  () => flightDetails.find((f) => f.direction === activeDirection.value) ?? flightDetails[0]
)
</script>

<style scoped>
.flight-section {
  padding: 5rem 0;
  scroll-margin-top: 5.5rem;
}

/* Gift Banner */
.gift-banner {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  padding: 1.85rem;
  margin-bottom: 2.5rem;
  border-left: 4px solid var(--primary-maple);
  background: linear-gradient(135deg, #fffefb, #fdf6eb);
}

@media (min-width: 768px) {
  .gift-banner {
    flex-direction: row;
    align-items: center;
    padding: 2rem 2.4rem;
  }
}

.gift-seal {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-ginkgo), var(--primary-maple));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.85rem;
  box-shadow: 0 10px 24px rgba(181, 56, 46, 0.25);
  flex-shrink: 0;
}

.gift-content {
  flex: 1;
}

.gift-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.65rem;
}

.gift-title {
  font-size: 1.24rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
  margin-bottom: 0.5rem;
  line-height: 1.45;
}

.gift-text {
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 1.1rem;
}

.gift-footer-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.traveler-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.traveler-tag {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.28rem 0.8rem;
  border-radius: var(--radius-full);
  background: var(--primary-maple-soft);
  color: var(--primary-maple-dark);
  border: 1px solid rgba(181, 56, 46, 0.16);
}

/* Direction Tabs */
.flight-tabs {
  display: flex;
  justify-content: center;
  gap: 0.85rem;
  margin-bottom: 2rem;
}

.flight-tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.4rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.9);
  color: var(--text-secondary);
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.flight-tab-btn:hover {
  color: var(--primary-maple);
  border-color: rgba(181, 56, 46, 0.35);
}

.flight-tab-btn.active {
  background: var(--primary-maple);
  color: #ffffff;
  border-color: var(--primary-maple);
  box-shadow: 0 8px 20px rgba(181, 56, 46, 0.28);
}

.tab-route {
  font-size: 0.78rem;
  opacity: 0.9;
  background: rgba(0, 0, 0, 0.12);
  padding: 0.14rem 0.5rem;
  border-radius: var(--radius-full);
}

.flight-tab-btn:not(.active) .tab-route {
  background: var(--bg-washi-warm);
  color: var(--text-secondary);
}

/* Boarding Pass */
.boarding-pass-wrapper {
  max-width: 980px;
  margin: 0 auto;
}

.boarding-pass {
  background: #ffffff;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  border: 1px solid var(--border-subtle);
}

.pass-top-ribbon {
  height: 6px;
  background: linear-gradient(90deg, var(--primary-maple), var(--accent-ginkgo), var(--accent-blush));
}

.pass-body-row {
  display: flex;
  flex-direction: column;
}

@media (min-width: 860px) {
  .pass-body-row {
    flex-direction: row;
  }
}

.pass-main {
  flex: 1;
  padding: 2rem;
}

.pass-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding-bottom: 1.35rem;
  border-bottom: 1px dashed rgba(154, 120, 96, 0.28);
  margin-bottom: 1.75rem;
}

.airline-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.airline-emblem {
  font-size: 1.85rem;
}

.airline-name {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
}

.flight-type {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent-ginkgo-dark);
}

.pass-status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-matcha);
  background: var(--accent-matcha-soft);
  padding: 0.3rem 0.78rem;
  border-radius: var(--radius-full);
}

.status-dot {
  width: 7px;
  height: 7px;
  background: var(--accent-matcha);
  border-radius: 50%;
}

/* Route */
.pass-route {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.85rem;
}

.route-city {
  flex: 1;
  min-width: 0;
}

.text-right {
  text-align: right;
}

.city-code {
  font-size: 2.35rem;
  font-weight: 900;
  color: var(--primary-maple);
  line-height: 1;
  letter-spacing: 0.02em;
}

.city-name {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--kyoto-indigo);
  margin-top: 0.25rem;
}

.airport-name {
  font-size: 0.75rem;
  color: var(--text-muted);
  line-height: 1.35;
}

.time-large {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--text-main);
  margin-top: 0.45rem;
}

.date-tag {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-ginkgo-dark);
}

.route-middle {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 1rem;
  flex-shrink: 0;
}

.flight-duration {
  font-size: 0.76rem;
  color: var(--text-muted);
  margin-bottom: 0.35rem;
  white-space: nowrap;
}

.flight-track {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.track-line {
  width: 34px;
  height: 1.5px;
  background: rgba(181, 56, 46, 0.35);
}

.plane-icon-mid {
  font-size: 1.1rem;
}

.flight-number-tag {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--primary-maple-dark);
  margin-top: 0.4rem;
}

/* Info Grid */
.pass-info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem 1.5rem;
  background: var(--bg-washi);
  padding: 1.2rem 1.35rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
}

@media (min-width: 540px) {
  .pass-info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.info-cell {
  min-width: 0;
}

.info-label {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  margin-bottom: 0.2rem;
}

.info-value {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--text-main);
  word-break: break-word;
}

.info-value.is-maple {
  color: var(--primary-maple);
}

.info-value.is-gold {
  color: var(--accent-ginkgo-dark);
}

.info-sub {
  font-size: 0.72rem;
  color: var(--text-secondary);
  margin-top: 0.15rem;
}

/* Perforation */
.pass-divider {
  position: relative;
  width: 24px;
  display: none;
  align-items: center;
  justify-content: center;
}

@media (min-width: 860px) {
  .pass-divider {
    display: flex;
  }
}

.cutout {
  position: absolute;
  width: 24px;
  height: 24px;
  background: var(--bg-washi);
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
}

.cutout-top {
  top: -13px;
}

.cutout-bottom {
  bottom: -13px;
}

.dashed-line {
  height: 100%;
  border-left: 2px dashed rgba(154, 120, 96, 0.32);
}

/* Stub */
.pass-stub {
  width: 100%;
  background: linear-gradient(180deg, #fbf7f1, #f3eadc);
  padding: 1.85rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-top: 1px dashed rgba(154, 120, 96, 0.32);
}

@media (min-width: 860px) {
  .pass-stub {
    width: 256px;
    border-top: none;
  }
}

.stub-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.15rem;
}

.stub-logo {
  font-weight: 800;
  font-size: 0.85rem;
  letter-spacing: 0.06em;
  color: var(--primary-maple);
}

.stub-gift-tag {
  font-size: 0.64rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  background: var(--accent-blush);
  color: #ffffff;
  padding: 0.16rem 0.55rem;
  border-radius: var(--radius-full);
}

.stub-flight-no {
  font-size: 1.45rem;
  font-weight: 900;
  color: var(--kyoto-indigo);
}

.stub-route-code {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--primary-maple);
  margin-bottom: 1rem;
}

.stub-detail {
  margin-bottom: 0.72rem;
}

.stub-label {
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.stub-val {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--text-main);
}

/* Barcode */
.barcode-wrap {
  margin-top: 1.15rem;
  text-align: center;
}

.barcode-lines {
  height: 34px;
  background: repeating-linear-gradient(
    90deg,
    #2a2422 0px,
    #2a2422 2px,
    transparent 2px,
    transparent 4px,
    #2a2422 4px,
    #2a2422 7px,
    transparent 7px,
    transparent 9px,
    #2a2422 9px,
    #2a2422 11px,
    transparent 11px,
    transparent 14px
  );
  border-radius: 3px;
  opacity: 0.88;
}

.barcode-number {
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  color: var(--text-muted);
  margin-top: 0.35rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

@media (max-width: 640px) {
  .flight-section {
    padding: 3.5rem 0;
  }

  .gift-banner {
    padding: 1.25rem 1.1rem;
  }

  .flight-tabs {
    flex-direction: column;
    gap: 0.5rem;
  }

  .flight-tab-btn {
    width: 100%;
    justify-content: center;
  }

  .pass-main {
    padding: 1.35rem 1rem;
  }

  .pass-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .city-code {
    font-size: 1.7rem;
  }

  .time-large {
    font-size: 1.25rem;
  }

  .route-middle {
    padding: 0 0.35rem;
  }

  .track-line {
    width: 18px;
  }
}
</style>
