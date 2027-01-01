/**
 * 存摺子 ❤️ 鮭魚子 — 七夕互動情書主控模組
 * 負責管理：動畫流程調度、打字機特效、104 封情書隨機抽卡、紀念日時鐘、背景音樂與提示訊息
 */
(function () {
    'use strict';

    /* ==========================================================================
       靜態設定與文本常數 (App Configuration)
       ========================================================================== */

    const APP_CONFIG = {
        anniversaryDate: new Date('2023-02-15T00:00:00'),
        storageKey: 'playContents',
        typewriterIntervalMs: 28,
        treeShiftTargetX: 245,
        treeShiftDurationMs: 1100,
        mainLetterHtml: [
            '在這個特別的日子，我為妳準備了一份特別的「卡片💌」和「禮物🎁」，希望妳會喜歡😘。',
            '卡片記錄了我們認識至今的所有回憶，',
            '妳聽👂這是我們第一次約會看電影「鈴芽之旅的主題音樂🎵」，再看看妳剛剛打開的「愛心禮物盒❤️」，它代表打開我們彼此的「心門❤️」，',
            '同時也是代表著動畫一開始出現的「愛心種子❤️」，種下它，讓它在我們心中發芽茁壯，相信我們的愛情能夠像「愛心樹❤️」一樣堅韌穩固而強大。',
            '禮物盒內的三顆愛心，對應在愛心樹上的「愛心樹葉❤️」，三顆愛心代表「我愛妳❤️」，三顆愛心裡面分別放了三顆金莎，代表「很重要，所以說三次我愛妳❤️」，',
            '而動畫的愛心樹葉總共有999片，代表「我對妳的愛是天長地久」。',
            '最後我撿起落下的愛心樹葉，將它們變成一枚「愛心四葉草戒指💍」送給妳。<br/><br/>',
            'P.S. 我藏了一個「小彩蛋👫🏻」等著妳來發現😉。'
        ].join(''),
        treeOptions: {
            width: 1100,
            height: 680,
            seed: {
                x: 530,
                y: 340,
                color: '#be123c',
                scale: 2
            },
            branch: [
                [535, 680, 570, 250, 500, 200, 30, 100, [
                    [540, 500, 455, 417, 340, 400, 13, 100, [
                        [450, 435, 434, 430, 394, 395, 2, 40]
                    ]],
                    [550, 445, 600, 356, 680, 345, 12, 100, [
                        [578, 400, 648, 409, 661, 426, 3, 80]
                    ]],
                    [539, 281, 537, 248, 534, 217, 2, 40],
                    [546, 397, 413, 247, 328, 244, 9, 80, [
                        [427, 286, 383, 253, 371, 205, 2, 40],
                        [498, 345, 435, 315, 395, 330, 4, 60]
                    ]],
                    [546, 357, 608, 252, 678, 221, 6, 100, [
                        [590, 293, 646, 277, 648, 271, 2, 80]
                    ]]
                ]]
            ],
            bloom: {
                num: 999,
                width: 1080,
                height: 650
            },
            footer: {
                width: 1020,
                height: 4,
                speed: 14
            }
        }
    };

    /* ==========================================================================
       通用工具函式 (Utilities)
       ========================================================================== */

    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const nextAnimationFrame = () =>
        new Promise((resolve) => requestAnimationFrame(resolve));

    /**
     * Fisher-Yates 洗牌演算法（取代 Lodash _.shuffle）
     * @template T
     * @param {T[]} items
     * @returns {T[]}
     */
    function shuffleArray(items) {
        const result = items.slice();
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }

    /** 三次方緩出函數 (Ease Out Cubic) */
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function padZero(value) {
        return String(value).padStart(2, '0');
    }

    /* ==========================================================================
       非侵入式溫馨提示 (ToastNotifier)
       ========================================================================== */

    class ToastNotifier {
        constructor() {
            this.toastEl = document.getElementById('app-toast');
            this.messageEl = document.getElementById('toast-message');
            this.closeBtn = document.getElementById('toast-close');
            this.liveRegion = document.getElementById('sr-live-region');
            this.hideTimer = null;
            this.supportsPopover =
                Boolean(this.toastEl) &&
                typeof this.toastEl.showPopover === 'function';

            if (this.closeBtn) {
                this.closeBtn.addEventListener('click', () => this.hide());
            }
        }

        /**
         * 顯示提示訊息，支援 Popover Top-Layer 與無障礙朗讀
         * @param {string} message
         * @param {number} [durationMs=3400]
         */
        show(message, durationMs = 3400) {
            if (!this.toastEl || !this.messageEl) return;

            this.messageEl.textContent = message;
            this.announce(message);

            if (this.supportsPopover) {
                try {
                    if (!this.toastEl.matches(':popover-open')) {
                        this.toastEl.showPopover();
                    }
                } catch {
                    this.toastEl.classList.add('is-visible');
                }
            } else {
                this.toastEl.classList.add('is-visible');
            }

            clearTimeout(this.hideTimer);
            this.hideTimer = setTimeout(() => {
                // 若焦點停留在提示框內，暫緩自動關閉以符合無障礙原則
                if (this.toastEl.contains(document.activeElement)) {
                    return;
                }
                this.hide();
            }, durationMs);
        }

        hide() {
            clearTimeout(this.hideTimer);
            if (!this.toastEl) return;

            if (this.supportsPopover) {
                try {
                    if (this.toastEl.matches(':popover-open')) {
                        this.toastEl.hidePopover();
                    }
                } catch {
                    this.toastEl.classList.remove('is-visible');
                }
            }
            this.toastEl.classList.remove('is-visible');
        }

        announce(text) {
            if (typeof document.ariaNotify === 'function') {
                document.ariaNotify(text);
                return;
            }
            if (this.liveRegion) {
                this.liveRegion.textContent = '';
                requestAnimationFrame(() => {
                    this.liveRegion.textContent = text;
                });
            }
        }
    }

    /* ==========================================================================
       背景音樂控制器 (MusicController)
       ========================================================================== */

    class MusicController {
        /**
         * @param {HTMLAudioElement} audioEl
         * @param {HTMLButtonElement} toggleBtn
         * @param {ToastNotifier} toast
         */
        constructor(audioEl, toggleBtn, toast) {
            this.audio = audioEl;
            this.toggleBtn = toggleBtn;
            this.toast = toast;
            this.isPlaying = false;

            if (this.toggleBtn) {
                this.toggleBtn.addEventListener('click', () => this.toggle());
            }

            if (this.audio) {
                this.audio.addEventListener('play', () => this.syncUi(true));
                this.audio.addEventListener('pause', () => this.syncUi(false));
            }
        }

        async playSilently() {
            if (!this.audio) return;
            try {
                await this.audio.play();
            } catch {
                // 若瀏覽器仍限制自動播放，使用者可透過右上角按鈕手動開啟
                this.syncUi(false);
            }
        }

        async toggle() {
            if (!this.audio) return;
            if (this.audio.paused) {
                try {
                    await this.audio.play();
                } catch {
                    this.toast.show('無法播放背景音樂，請確認瀏覽器音訊權限 🎵');
                }
            } else {
                this.audio.pause();
            }
        }

        syncUi(playing) {
            this.isPlaying = playing;
            if (!this.toggleBtn) return;

            this.toggleBtn.classList.toggle('is-playing', playing);
            this.toggleBtn.setAttribute('aria-label', playing ? '暫停背景音樂' : '播放背景音樂');
            const label = this.toggleBtn.querySelector('.tool-label');
            if (label) {
                label.textContent = playing ? '暫停音樂' : '播放音樂';
            }
        }
    }

    /* ==========================================================================
       情書打字機特效 (Typewriter)
       ========================================================================== */

    class Typewriter {
        /**
         * @param {HTMLElement} targetEl
         */
        constructor(targetEl) {
            this.targetEl = targetEl;
            this.timerId = null;
            this.isWriting = false;
        }

        stop() {
            if (this.timerId !== null) {
                clearInterval(this.timerId);
                this.timerId = null;
            }
            this.isWriting = false;
        }

        /**
         * 寫入 HTML 文本，支援即時模式與打字機逐字模式
         * @param {string} htmlContent
         * @param {boolean} animated
         */
        render(htmlContent, animated = true) {
            this.stop();

            if (!animated || prefersReducedMotion()) {
                this.targetEl.innerHTML = htmlContent;
                this.targetEl.scrollTop = 0;
                return;
            }

            this.isWriting = true;
            this.targetEl.innerHTML = '';
            this.targetEl.scrollTop = 0;

            let progress = 0;
            const total = htmlContent.length;

            this.timerId = setInterval(() => {
                if (htmlContent.charAt(progress) === '<') {
                    const closingIndex = htmlContent.indexOf('>', progress);
                    progress = closingIndex !== -1 ? closingIndex + 1 : progress + 1;
                } else {
                    progress += 1;
                }

                if (progress >= total) {
                    this.targetEl.innerHTML = htmlContent;
                    this.stop();
                    return;
                }

                this.targetEl.innerHTML =
                    htmlContent.slice(0, progress) +
                    '<span class="typewriter-cursor" aria-hidden="true"></span>';

                // 隨著文字書寫自動平滑捲動至底部
                this.targetEl.scrollTop = this.targetEl.scrollHeight;
            }, APP_CONFIG.typewriterIntervalMs);
        }
    }

    /* ==========================================================================
       104 封隱藏情書牌組 (LoveLetterDeck)
       ========================================================================== */

    class LoveLetterDeck {
        /**
         * @param {string[]} letters
         * @param {string} storageKey
         */
        constructor(letters, storageKey) {
            this.letters = Array.isArray(letters) ? letters : [];
            this.storageKey = storageKey;
        }

        createFreshDeck() {
            const shuffled = shuffleArray(this.letters);
            const total = shuffled.length;

            const letterEntries = shuffled.map((text, index) => {
                const number = total - index + 1;
                return {
                    badge: `第 ${number} / ${total + 1} 封`,
                    html: `${text}<br/><br/>😘 給鮭魚子的第 ${number} 封情書 💌`
                };
            });

            return [
                {
                    badge: '終極小考題 ✨',
                    html: '哇～鮭魚子實在太厲害啦！竟然能全部看完！！愛妳 ❤️<br/><br/>現在存摺子出考題，如果答對會有小禮物喔 😘<br/><br/>請問存摺子一共寫了多少封情書給鮭魚子？'
                },
                ...letterEntries,
                {
                    badge: '彩蛋序章 💌',
                    html: '存摺子寫了很多情書給鮭魚子，等鮭魚子看完所有的情書，存摺子會出一個考題，如果答對會有小禮物喔 😘'
                }
            ];
        }

        loadDeck() {
            try {
                const raw = localStorage.getItem(this.storageKey);
                if (!raw) return this.createFreshDeck();

                const parsed = JSON.parse(raw);
                if (!Array.isArray(parsed) || parsed.length === 0) {
                    return this.createFreshDeck();
                }

                // 相容舊版純字串陣列格式
                return parsed.map((item) =>
                    typeof item === 'string'
                        ? { badge: '隱藏情書 💌', html: item }
                        : item
                );
            } catch {
                return this.createFreshDeck();
            }
        }

        saveDeck(deck) {
            try {
                localStorage.setItem(this.storageKey, JSON.stringify(deck));
            } catch {
                // 無痕模式或儲存空間受限時靜默略過
            }
        }

        drawNext() {
            const deck = this.loadDeck();
            const nextCard = deck.pop();
            this.saveDeck(deck);
            return nextCard;
        }
    }

    /* ==========================================================================
       認識紀念日時鐘 (AnniversaryClock)
       ========================================================================== */

    class AnniversaryClock {
        /**
         * @param {HTMLElement} containerEl
         * @param {Date} startDate
         */
        constructor(containerEl, startDate) {
            this.containerEl = containerEl;
            this.startDate = startDate;
            this.timerId = null;
        }

        start() {
            this.stop();
            this.render();
            this.timerId = setInterval(() => this.render(), 1000);
        }

        stop() {
            if (this.timerId !== null) {
                clearInterval(this.timerId);
                this.timerId = null;
            }
        }

        render() {
            const diffSeconds = Math.max(
                0,
                Math.floor((Date.now() - this.startDate.getTime()) / 1000)
            );

            const days = Math.floor(diffSeconds / 86400);
            const hours = padZero(Math.floor((diffSeconds % 86400) / 3600));
            const minutes = padZero(Math.floor((diffSeconds % 3600) / 60));
            const seconds = padZero(diffSeconds % 60);

            this.containerEl.innerHTML = [
                `<span class="clock-unit">第 <strong class="clock-digit">${days}</strong> 天</span>`,
                `<span class="clock-unit"><strong class="clock-digit">${hours}</strong> 小時</span>`,
                `<span class="clock-unit"><strong class="clock-digit">${minutes}</strong> 分</span>`,
                `<span class="clock-unit"><strong class="clock-digit">${seconds}</strong> 秒</span>`
            ].join('');
        }
    }

    /* ==========================================================================
       應用程式主控器 (LoveTreeApp)
       ========================================================================== */

    class LoveTreeApp {
        constructor() {
            this.stageEl = document.getElementById('stage');
            this.canvas = document.getElementById('canvas');
            this.seedTrigger = document.getElementById('seed-trigger');
            this.contentOverlay = document.getElementById('content-overlay');
            this.letterBody = document.getElementById('letter-body');
            this.letterBadge = document.getElementById('letter-badge');
            this.clockEl = document.getElementById('clock');

            this.nextTypewriterBtn = document.getElementById('next-letter-typewriter');
            this.nextInstantBtn = document.getElementById('next-letter-instant');
            this.motionToggleBtn = document.getElementById('motion-toggle');
            this.replayBtn = document.getElementById('replay-btn');

            this.toast = new ToastNotifier();
            this.music = new MusicController(
                document.getElementById('bg-music'),
                document.getElementById('music-toggle'),
                this.toast
            );
            this.typewriter = new Typewriter(this.letterBody);
            this.deck = new LoveLetterDeck(window.LOVE_LETTERS, APP_CONFIG.storageKey);
            this.clock = new AnniversaryClock(this.clockEl, APP_CONFIG.anniversaryDate);

            this.tree = null;
            this.runToken = 0;
            this.petalsPaused = false;

            this.bindControls();
            this.startJourney();
        }

        isStackedLayout() {
            return window.matchMedia('(max-width: 960px)').matches;
        }

        getTargetTreeOffsetX() {
            return this.isStackedLayout() ? 0 : APP_CONFIG.treeShiftTargetX;
        }

        bindControls() {
            this.nextTypewriterBtn?.addEventListener('click', () => {
                this.showNextEasterEggLetter(true);
            });

            this.nextInstantBtn?.addEventListener('click', () => {
                this.showNextEasterEggLetter(false);
            });

            this.motionToggleBtn?.addEventListener('click', () => {
                this.petalsPaused = !this.petalsPaused;
                this.syncMotionButton();
            });

            this.replayBtn?.addEventListener('click', () => {
                this.startJourney();
            });

            // 螢幕寬度跨過桌機/行動斷點時，即時調整愛心樹置中或右移，無需重新整理頁面
            window.addEventListener('resize', () => {
                if (this.stageEl?.dataset.phase === 'revealed' && this.tree) {
                    this.tree.renderShiftFrame(this.getTargetTreeOffsetX());
                }
            });
        }

        syncMotionButton() {
            if (!this.motionToggleBtn) return;
            const label = this.motionToggleBtn.querySelector('.tool-label');
            if (label) {
                label.textContent = this.petalsPaused ? '繼續飄落' : '暫停飄落';
            }
            this.motionToggleBtn.setAttribute(
                'aria-label',
                this.petalsPaused ? '繼續花瓣飄落動畫' : '暫停花瓣飄落動畫'
            );
        }

        showNextEasterEggLetter(useTypewriter) {
            if (this.typewriter.isWriting) {
                this.toast.show('親愛的鮭魚子別著急 🤣 存摺子還沒寫完情書捏 😘');
                return;
            }

            const card = this.deck.drawNext();
            if (!card) return;

            if (this.letterBadge) {
                this.letterBadge.textContent = card.badge;
            }
            this.typewriter.render(card.html, useTypewriter);
        }

        /**
         * 啟動或重播完整的七夕愛心樹動畫流程
         */
        async startJourney() {
            const currentRun = ++this.runToken;
            this.typewriter.stop();
            this.clock.stop();
            this.petalsPaused = prefersReducedMotion();
            this.syncMotionButton();

            this.contentOverlay.hidden = true;
            this.motionToggleBtn.hidden = true;
            this.replayBtn.hidden = true;
            this.seedTrigger.hidden = false;
            this.stageEl.dataset.phase = 'idle';

            this.tree = new window.LoveTree(this.canvas, APP_CONFIG.treeOptions);

            // 階段一：等待點擊呼吸發光的愛心種子
            const clicked = await this.waitForSeedInteraction(currentRun);
            if (!clicked || currentRun !== this.runToken) return;

            this.seedTrigger.hidden = true;
            this.canvas.classList.remove('is-interactive');
            this.stageEl.dataset.phase = 'growing';

            // 使用者點擊愛心後順勢播放背景音樂
            this.music.playSilently();

            if (prefersReducedMotion()) {
                this.tree.completeTreeInstantly(this.getTargetTreeOffsetX());
                this.revealLetterAndClock();
                return;
            }

            // 階段二：愛心縮小並落入土壤
            while (this.tree.seed.canShrink()) {
                if (currentRun !== this.runToken) return;
                this.tree.renderSeedShrinkStep();
                await nextAnimationFrame();
            }

            while (this.tree.seed.canDrop()) {
                if (currentRun !== this.runToken) return;
                this.tree.renderSeedDropStep();
                await nextAnimationFrame();
            }

            // 階段三：樹幹枝椏生長
            while (this.tree.canGrow()) {
                if (currentRun !== this.runToken) return;
                this.tree.growStep(2);
                await nextAnimationFrame();
            }

            // 階段四：999 片愛心花瓣綻放
            while (this.tree.canBloom()) {
                if (currentRun !== this.runToken) return;
                this.tree.bloomStep(6);
                await nextAnimationFrame();
            }

            // 階段五：桌機版平滑向右平移騰出左側信紙空間；手機版保持置中
            await this.animateTreeShift(currentRun);
            if (currentRun !== this.runToken) return;

            // 階段六：展現七夕情書卡片、紀念日時鐘與飄落花瓣
            this.revealLetterAndClock();
            this.runFallingPetalsLoop(currentRun);
        }

        /**
         * 待機狀態：繪製呼吸發光的愛心，直到使用者點擊畫布愛心或按鍵觸發
         * @param {number} runId
         * @returns {Promise<boolean>}
         */
        waitForSeedInteraction(runId) {
            return new Promise((resolve) => {
                let resolved = false;
                let phase = 0;

                const cleanup = () => {
                    this.canvas.removeEventListener('pointermove', onPointerMove);
                    this.canvas.removeEventListener('click', onCanvasClick);
                    this.seedTrigger.removeEventListener('click', onTriggerClick);
                };

                const finish = (activated) => {
                    if (resolved) return;
                    resolved = true;
                    cleanup();
                    resolve(activated);
                };

                const onPointerMove = (event) => {
                    const pt = this.tree.toLogicalPoint(event.clientX, event.clientY);
                    const hovered = this.tree.seed.hitTest(pt.x, pt.y);
                    this.canvas.classList.toggle('is-interactive', hovered);
                };

                const onCanvasClick = (event) => {
                    const pt = this.tree.toLogicalPoint(event.clientX, event.clientY);
                    if (this.tree.seed.hitTest(pt.x, pt.y)) {
                        finish(true);
                    }
                };

                const onTriggerClick = () => finish(true);

                this.canvas.addEventListener('pointermove', onPointerMove);
                this.canvas.addEventListener('click', onCanvasClick);
                this.seedTrigger.addEventListener('click', onTriggerClick);

                const renderIdleLoop = () => {
                    if (resolved) return;
                    if (runId !== this.runToken) {
                        finish(false);
                        return;
                    }
                    phase += prefersReducedMotion() ? 0 : 0.055;
                    this.tree.renderSeedIdle(phase);
                    requestAnimationFrame(renderIdleLoop);
                };

                renderIdleLoop();
            });
        }

        /**
         * 以緩出曲線將愛心樹平滑右移至指定位置（行動版目標位移為 0，直接略過）
         * @param {number} runId
         */
        async animateTreeShift(runId) {
            const targetX = this.getTargetTreeOffsetX();
            if (targetX === 0) {
                this.tree.renderShiftFrame(0);
                return;
            }

            const startTime = performance.now();
            const duration = APP_CONFIG.treeShiftDurationMs;

            while (true) {
                if (runId !== this.runToken) return;
                const elapsed = performance.now() - startTime;
                const progress = Math.min(1, elapsed / duration);
                this.tree.renderShiftFrame(targetX * easeOutCubic(progress));

                if (progress >= 1) break;
                await nextAnimationFrame();
            }
        }

        revealLetterAndClock() {
            this.stageEl.dataset.phase = 'revealed';
            this.contentOverlay.hidden = false;
            this.motionToggleBtn.hidden = false;
            this.replayBtn.hidden = false;

            if (this.letterBadge) {
                this.letterBadge.textContent = '七夕主信';
            }

            this.typewriter.render(APP_CONFIG.mainLetterHtml, true);
            this.clock.start();
        }

        /**
         * 持續飄落花瓣主迴圈（可隨時透過右上角按鈕暫停/繼續）
         * @param {number} runId
         */
        runFallingPetalsLoop(runId) {
            const tick = () => {
                if (runId !== this.runToken) return;
                if (!this.petalsPaused) {
                    this.tree.renderFallingPetalsFrame();
                }
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }
    }

    /* ==========================================================================
       啟動點 (Bootstrap)
       ========================================================================== */

    document.addEventListener('DOMContentLoaded', () => {
        new LoveTreeApp();
    });
})();
