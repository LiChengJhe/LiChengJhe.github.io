/**
 * 愛心樹 (Love Tree) Canvas 動畫引擎
 * 負責繪製心形種子、地平線、樹幹枝椏生長、999 片愛心花瓣綻放、平滑平移與飄落動畫
 */
(function (global) {
    'use strict';

    /* ==========================================================================
       常數與浪漫色盤 (Constants & Romantic Palette)
       ========================================================================== */

    const LOGICAL_WIDTH = 1100;
    const LOGICAL_HEIGHT = 680;
    const TREE_BARK_COLOR = '#432825';
    const TREE_BARK_SHADOW = 'rgba(67, 40, 37, 0.25)';
    const GROUND_COLOR = '#6b423e';

    /** 溫潤浪漫的玫瑰、櫻粉、珊瑚與暖金點綴色盤 */
    const BLOSSOM_PALETTE = [
        '#be123c', // 深玫紅
        '#e11d48', // 緋紅
        '#f43f5e', // 薔薇粉紅
        '#fb7185', // 珊瑚粉
        '#fda4af', // 櫻花粉
        '#fecdd3', // 淺櫻粉
        '#d94662', // 莓果紅
        '#f59e8b', // 蜜桃粉
        '#e8798a', // 煙燻玫瑰
        '#f3b6a4'  // 暖杏粉
    ];

    /* ==========================================================================
       數學與幾何工具函式 (Math & Geometry Utilities)
       ========================================================================== */

    /**
     * 產生 [min, max] 區間的隨機整數
     * @param {number} min
     * @param {number} max
     * @returns {number}
     */
    function randomInt(min, max) {
        return min + Math.floor(Math.random() * (max - min + 1));
    }

    /**
     * 產生 [min, max) 區間的隨機浮點數
     * @param {number} min
     * @param {number} max
     * @returns {number}
     */
    function randomFloat(min, max) {
        return min + Math.random() * (max - min);
    }

    /**
     * 從陣列中隨機挑選一個元素
     * @template T
     * @param {T[]} list
     * @returns {T}
     */
    function randomItem(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    /**
     * 二次貝茲曲線插值 (Quadratic Bézier Curve)
     * @param {Point[]} controlPoints [起點, 控制點, 終點]
     * @param {number} t 參數 0 ~ 1
     * @returns {Point}
     */
    function quadraticBezier(controlPoints, t) {
        const inv = 1 - t;
        const p1 = controlPoints[0].mul(inv * inv);
        const p2 = controlPoints[1].mul(2 * t * inv);
        const p3 = controlPoints[2].mul(t * t);
        return p1.add(p2).add(p3);
    }

    /**
     * 判斷座標 (x, y) 是否位於心形隱函數內部
     * 方程式: (x^2 + y^2 - 1)^3 - x^2 * y^3 < 0
     * @param {number} x
     * @param {number} y
     * @param {number} radius 縮放半徑
     * @returns {boolean}
     */
    function isInsideHeart(x, y, radius) {
        const nx = x / radius;
        const ny = y / radius;
        const nx2 = nx * nx;
        const ny2 = ny * ny;
        const term = nx2 + ny2 - 1;
        return term * term * term - nx2 * ny2 * ny < 0;
    }

    /* ==========================================================================
       二維座標點 (Point)
       ========================================================================== */

    class Point {
        /**
         * @param {number} [x=0]
         * @param {number} [y=0]
         */
        constructor(x = 0, y = 0) {
            this.x = x;
            this.y = y;
        }

        clone() {
            return new Point(this.x, this.y);
        }

        add(other) {
            return new Point(this.x + other.x, this.y + other.y);
        }

        sub(other) {
            return new Point(this.x - other.x, this.y - other.y);
        }

        mul(factor) {
            return new Point(this.x * factor, this.y * factor);
        }

        div(factor) {
            return new Point(this.x / factor, this.y / factor);
        }
    }

    /* ==========================================================================
       心形曲線幾何模型 (HeartShape)
       ========================================================================== */

    /**
     * 預先計算標準心形參數曲線點集，供種子與所有花瓣共用
     * x = 16 * sin^3(t)
     * y = 13 * cos(t) - 5 * cos(2t) - 2 * cos(3t) - cos(4t)
     */
    class HeartShape {
        constructor() {
            /** @type {Point[]} */
            this.points = [];
            for (let i = 10; i < 30; i += 0.2) {
                const t = i / Math.PI;
                const x = 16 * Math.pow(Math.sin(t), 3);
                const y =
                    13 * Math.cos(t) -
                    5 * Math.cos(2 * t) -
                    2 * Math.cos(3 * t) -
                    Math.cos(4 * t);
                this.points.push(new Point(x, y));
            }
        }

        get length() {
            return this.points.length;
        }

        /**
         * 取得心形路徑上的第 index 個點（可指定縮放）
         * @param {number} index
         * @param {number} [scale=1]
         * @returns {Point}
         */
        get(index, scale = 1) {
            return this.points[index].mul(scale);
        }

        /**
         * 在指定畫布上下文中繪製心形路徑
         * @param {CanvasRenderingContext2D} ctx
         * @param {number} [scale=1]
         */
        tracePath(ctx, scale = 1) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            for (let i = 0; i < this.points.length; i++) {
                const p = this.points[i];
                ctx.lineTo(p.x * scale, -p.y * scale);
            }
            ctx.closePath();
        }
    }

    /* ==========================================================================
       愛心種子元件 (Seed)
       ========================================================================== */

    class Seed {
        /**
         * @param {LoveTree} tree
         * @param {Point} position
         * @param {number} scale
         * @param {string} color
         * @param {HeartShape} figure
         */
        constructor(tree, position, scale, color, figure) {
            this.tree = tree;
            this.position = position.clone();
            this.initialPosition = position.clone();
            this.scale = scale;
            this.dropScale = 0.42;
            this.color = color;
            this.figure = figure;
        }

        /**
         * 繪製待機中的呼吸發光愛心種子與指引文字
         * @param {CanvasRenderingContext2D} ctx
         * @param {number} [pulsePhase=0]
         */
        drawIdle(ctx, pulsePhase = 0) {
            const pulse = 1 + Math.sin(pulsePhase) * 0.06;
            const currentScale = this.scale * pulse;
            const { x, y } = this.position;

            ctx.save();
            ctx.translate(x, y);

            // 柔和外光暈
            const haloRadius = 46 * pulse;
            const halo = ctx.createRadialGradient(0, -4, 4, 0, -4, haloRadius);
            halo.addColorStop(0, 'rgba(225, 29, 72, 0.24)');
            halo.addColorStop(0.6, 'rgba(244, 63, 94, 0.08)');
            halo.addColorStop(1, 'rgba(244, 63, 94, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(0, -4, haloRadius, 0, Math.PI * 2);
            ctx.fill();

            // 愛心本體（帶微立體漸層）
            const heartGrad = ctx.createLinearGradient(-20, -30, 20, 30);
            heartGrad.addColorStop(0, '#f43f5e');
            heartGrad.addColorStop(0.55, this.color);
            heartGrad.addColorStop(1, '#9f1239');

            ctx.shadowColor = 'rgba(190, 18, 60, 0.35)';
            ctx.shadowBlur = 16;
            ctx.shadowOffsetY = 6;
            ctx.fillStyle = heartGrad;
            this.figure.tracePath(ctx, currentScale);
            ctx.fill();
            ctx.restore();

            this.drawHintLabel(ctx);
        }

        /**
         * 繪製種子旁的優雅指引線與提示文字
         * @param {CanvasRenderingContext2D} ctx
         */
        drawHintLabel(ctx) {
            const { x, y } = this.position;
            ctx.save();
            ctx.translate(x, y);

            ctx.strokeStyle = 'rgba(159, 18, 57, 0.55)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(22, 18);
            ctx.lineTo(44, 40);
            ctx.lineTo(186, 40);
            ctx.stroke();

            ctx.fillStyle = '#9f1239';
            ctx.font = "500 15px 'Noto Serif TC', 'PingFang TC', serif";
            ctx.fillText('觸碰存摺子的 💗', 50, 32);
            ctx.restore();
        }

        /**
         * 繪製縮小或墜落階段的種子
         * @param {CanvasRenderingContext2D} ctx
         * @param {number} [scaleOverride]
         */
        drawSolid(ctx, scaleOverride) {
            const drawScale = scaleOverride ?? this.scale;
            ctx.save();
            ctx.translate(this.position.x, this.position.y);
            ctx.fillStyle = this.color;
            ctx.shadowColor = 'rgba(190, 18, 60, 0.28)';
            ctx.shadowBlur = 8;
            this.figure.tracePath(ctx, drawScale);
            ctx.fill();
            ctx.restore();
        }

        /**
         * 幾何碰撞檢測：判斷邏輯座標是否在愛心種子可點擊範圍內
         * @param {number} x
         * @param {number} y
         * @returns {boolean}
         */
        hitTest(x, y) {
            const dx = x - this.position.x;
            const dy = y - this.position.y;
            // 涵蓋愛心本體與右側提示文字區域，讓觸控與滑鼠點擊更順手
            const inHeartRadius = dx * dx + dy * dy <= 52 * 52;
            const inLabelBox = dx >= 15 && dx <= 195 && dy >= 10 && dy <= 52;
            return inHeartRadius || inLabelBox;
        }

        canShrink() {
            return this.scale > 0.25;
        }

        shrink(factor = 0.94) {
            this.scale *= factor;
        }

        canDrop() {
            return this.position.y < this.tree.height + 16;
        }

        drop(dy = 4.5) {
            this.position = this.position.add(new Point(0, dy));
        }
    }

    /* ==========================================================================
       底部地平線元件 (GroundLine)
       ========================================================================== */

    class GroundLine {
        /**
         * @param {LoveTree} tree
         * @param {number} maxWidth
         * @param {number} thickness
         * @param {number} speed
         */
        constructor(tree, maxWidth, thickness, speed) {
            this.tree = tree;
            this.origin = new Point(tree.seed.initialPosition.x, tree.height - thickness / 2 - 4);
            this.maxWidth = maxWidth;
            this.thickness = thickness;
            this.speed = speed;
            this.currentLength = 0;
        }

        step() {
            if (this.currentLength < this.maxWidth) {
                this.currentLength = Math.min(this.maxWidth, this.currentLength + this.speed);
            }
        }

        /**
         * 繪製柔和漸隱的底部地平線
         * @param {CanvasRenderingContext2D} ctx
         */
        draw(ctx) {
            if (this.currentLength <= 0) return;

            const half = this.currentLength / 2;
            const { x, y } = this.origin;

            ctx.save();
            const grad = ctx.createLinearGradient(x - half, y, x + half, y);
            grad.addColorStop(0, 'rgba(107, 66, 62, 0)');
            grad.addColorStop(0.15, 'rgba(107, 66, 62, 0.55)');
            grad.addColorStop(0.5, GROUND_COLOR);
            grad.addColorStop(0.85, 'rgba(107, 66, 62, 0.55)');
            grad.addColorStop(1, 'rgba(107, 66, 62, 0)');

            ctx.strokeStyle = grad;
            ctx.lineWidth = this.thickness;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(x - half, y);
            ctx.lineTo(x + half, y);
            ctx.stroke();
            ctx.restore();
        }
    }

    /* ==========================================================================
       樹幹枝椏元件 (Branch)
       ========================================================================== */

    class Branch {
        /**
         * @param {LoveTree} tree
         * @param {Point} p1 起點
         * @param {Point} p2 控制點
         * @param {Point} p3 終點
         * @param {number} radius 初始半徑
         * @param {number} steps 生長步數
         * @param {Array} [children=[]] 次級樹枝定義
         */
        constructor(tree, p1, p2, p3, radius, steps = 100, children = []) {
            this.tree = tree;
            this.controlPoints = [p1, p2, p3];
            this.radius = radius;
            this.steps = steps;
            this.currentStep = 0;
            this.tStep = 1 / Math.max(1, steps - 1);
            this.children = children;
        }

        /**
         * 向前生長一步並繪製到離屏樹幹畫布
         * @param {CanvasRenderingContext2D} ctx
         */
        grow(ctx) {
            if (this.currentStep <= this.steps) {
                const pos = quadraticBezier(this.controlPoints, this.currentStep * this.tStep);
                this.drawSegment(ctx, pos);
                this.currentStep += 1;
                this.radius *= 0.97;
            } else {
                this.tree.removeBranch(this);
                this.tree.addBranches(this.children);
            }
        }

        /**
         * @param {CanvasRenderingContext2D} ctx
         * @param {Point} pos
         */
        drawSegment(ctx, pos) {
            ctx.save();
            ctx.beginPath();
            ctx.fillStyle = TREE_BARK_COLOR;
            ctx.shadowColor = TREE_BARK_SHADOW;
            ctx.shadowBlur = 2.5;
            ctx.arc(pos.x, pos.y, Math.max(0.6, this.radius), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    /* ==========================================================================
       愛心花瓣元件 (Bloom)
       ========================================================================== */

    class Bloom {
        /**
         * @param {LoveTree} tree
         * @param {Point} position
         * @param {HeartShape} figure
         * @param {object} [options]
         */
        constructor(tree, position, figure, options = {}) {
            this.tree = tree;
            this.position = position;
            this.figure = figure;
            this.color = options.color || randomItem(BLOSSOM_PALETTE);
            this.alpha = options.alpha ?? randomFloat(0.45, 0.96);
            this.angle = options.angle ?? randomFloat(0, Math.PI * 2);
            this.scale = options.scale ?? 0.1;
            this.targetScale = options.targetScale ?? randomFloat(0.72, 1.08);
            this.targetPlace = options.place || null;
            this.speed = options.speed || 240;
            this.spin = options.spin ?? randomFloat(-0.035, 0.045);
        }

        /**
         * 綻放階段：由小至大畫在離屏畫布上
         * @param {CanvasRenderingContext2D} ctx
         */
        bloomStep(ctx) {
            this.draw(ctx);
            this.scale += 0.12;
            if (this.scale > this.targetScale) {
                this.tree.removeBloom(this);
            }
        }

        /**
         * 繪製單片愛心花瓣
         * @param {CanvasRenderingContext2D} ctx
         */
        draw(ctx) {
            ctx.save();
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.translate(this.position.x, this.position.y);
            ctx.scale(this.scale, this.scale);
            ctx.rotate(this.angle);
            this.figure.tracePath(ctx, 1);
            ctx.fill();
            ctx.restore();
        }

        /**
         * 飄落階段：朝目標點緩慢飄飛並旋轉
         * @param {CanvasRenderingContext2D} ctx
         */
        driftStep(ctx) {
            const { height } = this.tree;
            if (this.position.x < -30 || this.position.y > height + 30) {
                this.tree.removeFallingPetal(this);
                return;
            }

            this.draw(ctx);
            const delta = this.targetPlace.sub(this.position).div(Math.max(12, this.speed));
            this.position = this.position.add(delta);
            this.angle += this.spin;
            this.speed = Math.max(16, this.speed - 0.85);
        }
    }

    /* ==========================================================================
       愛心樹主體類別 (LoveTree)
       ========================================================================== */

    class LoveTree {
        /**
         * @param {HTMLCanvasElement} canvas
         * @param {object} options
         */
        constructor(canvas, options = {}) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.width = options.width || LOGICAL_WIDTH;
            this.height = options.height || LOGICAL_HEIGHT;
            this.options = options;

            // 高解析度 (HiDPI) 縮放比，上限 2 以兼顧畫質與效能
            this.dpr = Math.min(window.devicePixelRatio || 1, 2);
            this.configureCanvasResolution(this.canvas, this.ctx);

            // 離屏畫布：承載已長成的樹幹與 999 片花瓣，平移與飄落時重繪零失真
            this.treeBuffer = document.createElement('canvas');
            this.treeCtx = this.treeBuffer.getContext('2d');
            this.configureCanvasResolution(this.treeBuffer, this.treeCtx);

            this.heartFigure = new HeartShape();
            this.treeOffsetX = 0;

            this.initSeed();
            this.initGround();
            this.initBranches();
            this.initBlossoms();
        }

        /**
         * 設定畫布的實體像素尺寸與邏輯座標變換
         * @param {HTMLCanvasElement} targetCanvas
         * @param {CanvasRenderingContext2D} targetCtx
         */
        configureCanvasResolution(targetCanvas, targetCtx) {
            targetCanvas.width = Math.round(this.width * this.dpr);
            targetCanvas.height = Math.round(this.height * this.dpr);
            targetCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        }

        /**
         * 將滑鼠/觸控的視窗座標換算為畫布邏輯座標 (0..1100, 0..680)
         * @param {number} clientX
         * @param {number} clientY
         * @returns {Point}
         */
        toLogicalPoint(clientX, clientY) {
            const rect = this.canvas.getBoundingClientRect();
            const scaleX = this.width / rect.width;
            const scaleY = this.height / rect.height;
            return new Point(
                (clientX - rect.left) * scaleX,
                (clientY - rect.top) * scaleY
            );
        }

        initSeed() {
            const cfg = this.options.seed || {};
            const pos = new Point(cfg.x ?? this.width / 2 - 20, cfg.y ?? this.height / 2);
            this.seed = new Seed(
                this,
                pos,
                cfg.scale ?? 2,
                cfg.color ?? '#e11d48',
                this.heartFigure
            );
        }

        initGround() {
            const cfg = this.options.footer || {};
            this.ground = new GroundLine(
                this,
                cfg.width ?? 1040,
                cfg.height ?? 4,
                cfg.speed ?? 12
            );
        }

        initBranches() {
            this.branches = [];
            this.addBranches(this.options.branch || []);
        }

        initBlossoms() {
            const cfg = this.options.bloom || {};
            const count = cfg.num ?? 999;
            const bloomW = cfg.width ?? 1080;
            const bloomH = cfg.height ?? 650;
            const radius = 240;

            /** @type {Bloom[]} */
            this.bloomsQueue = [];
            /** @type {Bloom[]} */
            this.activeBlooms = [];
            /** @type {Bloom[]} */
            this.fallingPetals = [];

            for (let i = 0; i < count; i++) {
                this.bloomsQueue.push(this.createHeartCanopyBloom(bloomW, bloomH, radius));
            }
        }

        clearMainCanvas() {
            this.ctx.clearRect(0, 0, this.width, this.height);
        }

        /** 將離屏樹幹與花冠合成到主畫布（可帶水平位移） */
        compositeTreeToMain() {
            this.ctx.drawImage(
                this.treeBuffer,
                this.treeOffsetX,
                0,
                this.width,
                this.height
            );
        }

        addBranches(branchDefinitions) {
            for (const def of branchDefinitions) {
                const p1 = new Point(def[0], def[1]);
                const p2 = new Point(def[2], def[3]);
                const p3 = new Point(def[4], def[5]);
                const radius = def[6];
                const steps = def[7];
                const children = def[8] || [];
                this.branches.push(new Branch(this, p1, p2, p3, radius, steps, children));
            }
        }

        removeBranch(branch) {
            const idx = this.branches.indexOf(branch);
            if (idx !== -1) this.branches.splice(idx, 1);
        }

        removeBloom(bloom) {
            const idx = this.activeBlooms.indexOf(bloom);
            if (idx !== -1) this.activeBlooms.splice(idx, 1);
        }

        removeFallingPetal(petal) {
            const idx = this.fallingPetals.indexOf(petal);
            if (idx !== -1) this.fallingPetals.splice(idx, 1);
        }

        /**
         * 在心形樹冠範圍內隨機建立一片愛心花瓣
         */
        createHeartCanopyBloom(width, height, radius, options = {}) {
            while (true) {
                const x = randomInt(20, width - 20);
                const y = randomInt(20, height - 20);
                if (isInsideHeart(x - width / 2, height - (height - 40) / 2 - y, radius)) {
                    return new Bloom(this, new Point(x, y), this.heartFigure, options);
                }
            }
        }

        /* ----------------------------------------------------------------------
           各階段繪製方法 (Phase Renderers)
           ---------------------------------------------------------------------- */

        /** 階段一（待機）：呼吸發光的愛心種子 */
        renderSeedIdle(pulsePhase) {
            this.clearMainCanvas();
            this.seed.drawIdle(this.ctx, pulsePhase);
        }

        /** 階段一（縮小）：愛心縮小成種子 */
        renderSeedShrinkStep() {
            this.clearMainCanvas();
            this.seed.drawSolid(this.ctx, this.seed.dropScale);
            this.seed.drawSolid(this.ctx, this.seed.scale);
            this.seed.shrink(0.93);
        }

        /** 階段一（墜落）：種子落入土地並展開地平線 */
        renderSeedDropStep() {
            this.clearMainCanvas();
            this.seed.drawSolid(this.ctx, this.seed.dropScale);
            this.seed.drop(5.5);
            this.ground.step();
            this.ground.draw(this.ctx);
        }

        /** 階段二：樹幹枝椏生長 */
        canGrow() {
            return this.branches.length > 0;
        }

        growStep(iterations = 2) {
            for (let step = 0; step < iterations && this.branches.length > 0; step++) {
                // 複製當下陣列，避免 grow 過程中新增/移除影響迴圈
                const current = this.branches.slice();
                for (const branch of current) {
                    branch.grow(this.treeCtx);
                }
            }
            this.ground.step();
            this.clearMainCanvas();
            this.compositeTreeToMain();
            this.ground.draw(this.ctx);
        }

        /** 階段三：999 片愛心花朵綻放 */
        canBloom() {
            return this.bloomsQueue.length > 0 || this.activeBlooms.length > 0;
        }

        bloomStep(batchSize = 5) {
            const nextBatch = this.bloomsQueue.splice(0, batchSize);
            this.activeBlooms.push(...nextBatch);

            const current = this.activeBlooms.slice();
            for (const bloom of current) {
                bloom.bloomStep(this.treeCtx);
            }

            this.clearMainCanvas();
            this.compositeTreeToMain();
            this.ground.draw(this.ctx);
        }

        /**
         * 立即完成整棵樹的生長與綻放（供 prefers-reduced-motion 或快速模式使用）
         */
        completeTreeInstantly(finalOffsetX = 245) {
            while (this.canGrow()) {
                const current = this.branches.slice();
                for (const branch of current) {
                    branch.grow(this.treeCtx);
                }
            }
            while (this.canBloom()) {
                const nextBatch = this.bloomsQueue.splice(0, 50);
                this.activeBlooms.push(...nextBatch);
                const current = this.activeBlooms.slice();
                for (const bloom of current) {
                    bloom.bloomStep(this.treeCtx);
                }
            }
            this.ground.currentLength = this.ground.maxWidth;
            this.treeOffsetX = finalOffsetX;
            this.clearMainCanvas();
            this.compositeTreeToMain();
            this.ground.draw(this.ctx);
        }

        /** 階段四：整棵愛心樹平滑向右移動 */
        renderShiftFrame(offsetX) {
            this.treeOffsetX = offsetX;
            this.ground.step();
            this.clearMainCanvas();
            this.compositeTreeToMain();
            this.ground.draw(this.ctx);
        }

        /** 階段五：花瓣隨風飄落動畫 */
        renderFallingPetalsFrame() {
            this.clearMainCanvas();
            this.compositeTreeToMain();
            this.ground.draw(this.ctx);

            const current = this.fallingPetals.slice();
            for (const petal of current) {
                petal.driftStep(this.ctx);
            }

            // 維持畫面中有柔和、不擁擠的飄落花瓣
            if (this.fallingPetals.length < 7 && Math.random() < 0.08) {
                const cfg = this.options.bloom || {};
                const bloomW = cfg.width ?? 1080;
                const bloomH = cfg.height ?? 650;
                const spawn = this.createHeartCanopyBloom(bloomW, bloomH, 230, {
                    alpha: randomFloat(0.65, 0.95),
                    scale: randomFloat(0.65, 0.95),
                    place: new Point(randomInt(-80, 520), this.height + 60),
                    speed: randomInt(160, 260)
                });
                // 依照樹的最終位移偏移生成點，讓花瓣自然從樹冠飄出
                spawn.position = spawn.position.add(new Point(this.treeOffsetX, 0));
                this.fallingPetals.push(spawn);
            }
        }
    }

    /* ==========================================================================
       導出至全域命名空間 (Exports)
       ========================================================================== */

    global.Point = Point;
    global.LoveTree = LoveTree;
})(window);
