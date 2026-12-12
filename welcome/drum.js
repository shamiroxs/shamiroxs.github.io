import { createRing } from './ring.js';
import { clamp, isMobile, isKeyboardFocus } from './helpers.js';

/* Vertical drum: one row per category, each row holds its own ring */

export function createDrum(ctx) {
    let ROW_H = 384; // set per screen size in setRows
    const ROW_GAP = 28;
    const DRUM_MIN = 5;      // fewer rows than this render as a plain stack
    const AUTO_SECONDS = 6;  // idle time before advancing to the next row

    const wrap = document.createElement('div');
    wrap.className = 'portfolio-drum-wrap';
    const stage = document.createElement('div');
    stage.className = 'portfolio-drum-stage';
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', 'Category drum');
    const drumEl = document.createElement('div');
    drumEl.className = 'portfolio-drum';
    stage.appendChild(drumEl);
    const nav = document.createElement('div');
    nav.className = 'portfolio-drum-nav';
    wrap.appendChild(stage);
    wrap.appendChild(nav);

    let rows = [];
    let dots = [];
    let key = '';
    let n = 0;
    let step = 60;
    let radius = 0;
    let angle = 0;
    let vel = 0;
    let snapTarget = null;
    let needSnap = false;
    let flat = true;
    let hover = false;
    let focused = false;
    let dragging = false;
    let justDragged = false;
    let pausedUntil = 0;
    let idle = 0;
    let wheelLock = 0;
    let activeIdx = -1;
    let userDriven = false; // auto-advance stays silent; user movement plays the snap
    const mod = (a, m) => ((a % m) + m) % m;

    function paint() {
        if (flat) return;
        drumEl.style.transform = `translateZ(${-radius}px) rotateX(${angle}deg)`;
        for (const r of rows) {
            const on = Math.cos(((r.angle + angle) * Math.PI) / 180) > 0.3;
            if (r.on !== on) {
                r.on = on;
                r.el.style.pointerEvents = on ? 'auto' : 'none';
                r.ring.setVisible(on);
            }
        }
        const idx = mod(Math.round(angle / step), n);
        if (idx !== activeIdx) {
            if (activeIdx !== -1 && userDriven) ctx.snap.play();
            activeIdx = idx;
            dots.forEach((d, j) => d.classList.toggle('is-active', j === idx));
        }
    }

    function nudge(dir, auto = false) {
        if (flat || !rows.length) return;
        userDriven = !auto;
        vel = 0;
        needSnap = false;
        idle = 0;
        snapTarget = (Math.round((snapTarget ?? angle) / step) + dir) * step;
        pausedUntil = performance.now() + 2500;
    }

    function goTo(i) {
        if (flat) return;
        userDriven = true;
        vel = 0;
        needSnap = false;
        idle = 0;
        const k = Math.round((angle - i * step) / 360);
        snapTarget = i * step + 360 * k;
        pausedUntil = performance.now() + 2500;
    }

    function makeBtn(text, label, onClick) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'portfolio-drum-btn';
        b.textContent = text;
        b.title = label;
        b.setAttribute('aria-label', label);
        b.addEventListener('click', onClick);
        nav.appendChild(b);
        return b;
    }

    function setRows(data) {
        const newKey = `${ctx.getQuery().trim() ? 'q' : ''}${isMobile() ? 'm' : 'd'}|` + data.map((r) => `${r.category}:${r.items.length}`).join('|');
        if (newKey === key) return;
        key = newKey;

        drumEl.textContent = '';
        nav.textContent = '';
        rows = [];
        dots = [];
        n = data.length;
        flat = n < DRUM_MIN; // too few categories for a drum: plain stack
        angle = 0;
        vel = 0;
        snapTarget = null;
        needSnap = false;
        activeIdx = -1;
        stage.classList.toggle('is-flat', flat);
        nav.classList.toggle('is-gone', flat);
        if (!n) return;

        const searching = Boolean(ctx.getQuery().trim());
        const mobile = isMobile();
        ROW_H = mobile ? 340 : 384;
        const ringH = mobile ? 284 : 322;
        stage.style.height = flat ? '' : `${Math.round(ROW_H * 1.67)}px`;
        step = 360 / n;
        radius = flat ? 0 : Math.round((ROW_H + ROW_GAP) / 2 / Math.tan(Math.PI / n));

        data.forEach((r, i) => {
            const row = document.createElement('div');
            row.className = 'portfolio-drum-row';

            const head = document.createElement('div');
            head.className = 'portfolio-drum-head';
            const title = document.createElement('h2');
            title.className = 'portfolio-section-title';
            title.textContent = r.category;
            const tag = document.createElement('span');
            tag.className = 'portfolio-status-tag';
            tag.textContent = `${r.items.length} item${r.items.length === 1 ? '' : 's'}`;
            head.appendChild(title);
            head.appendChild(tag);

            // Each row holds its own horizontal ring (spins around Y),
            // while the drum itself spins around X.
            const ring = createRing(ctx, {
                ariaLabel: `${r.category} gallery`,
                isCircle: r.isCircle,
                direction: i % 2 === 0 ? 1 : -1
            });
            const ringFlat = flat && searching;
            ring.setItems(r.items, ringFlat);
            if (!ringFlat) ring.stage.style.height = `${ringH}px`;
            if (!flat) {
                row.style.height = `${ROW_H}px`;
                row.style.marginTop = `${-ROW_H / 2}px`;
            }

            row.appendChild(head);
            row.appendChild(ring.stage);
            if (!ringFlat) {
                [['is-left', '‹', 'left', -1], ['is-right', '›', 'right', 1]].forEach(([cls, glyph, side, dir]) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = `portfolio-drum-side ${cls}`;
                    b.style.top = `${mobile ? 176 : 196}px`;
                    b.textContent = glyph;
                    b.setAttribute('aria-label', `Rotate ${r.category} ${side}`);
                    b.addEventListener('click', () => ring.nudge(dir));
                    row.appendChild(b);
                });
            }
            if (!flat) row.style.transform = `rotateX(${-i * step}deg) translateZ(${radius}px)`;
            drumEl.appendChild(row);
            rows.push({ el: row, angle: -i * step, on: undefined, ring });
        });

        if (!flat) {
            makeBtn('▲', 'Previous row', () => nudge(-1));
            data.forEach((r, i) => {
                const b = makeBtn('', r.category, () => goTo(i));
                b.classList.add('is-dot');
                dots.push(b);
            });
            makeBtn('▼', 'Next row', () => nudge(1));
            paint();
        }
    }

    function update(dt) {
        for (const r of rows) r.ring.update(dt);
        if (flat || !rows.length || dragging) return;

        if (snapTarget !== null) {
            angle += (snapTarget - angle) * Math.min(1, dt * 7);
            if (Math.abs(snapTarget - angle) < 0.05) {
                angle = snapTarget;
                snapTarget = null;
            }
        } else if (Math.abs(vel) > 8) {
            angle += vel * dt;
            vel *= Math.exp(-4 * dt);
            needSnap = true;
        } else if (vel !== 0 || needSnap) {
            vel = 0;
            needSnap = false;
            snapTarget = Math.round(angle / step) * step; // always come to rest on a row
        } else {
            const canAuto =
                !hover && !focused && !ctx.prefersReduced && ctx.shared.speed > 0 && performance.now() >= pausedUntil;
            if (canAuto) {
                idle += dt * ctx.shared.speed;
                //if (idle > AUTO_SECONDS) nudge(1, true);
            } else {
                idle = 0;
            }
        }
        paint();
    }

    // ---- vertical drag spins the drum
    let pid = null;
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let lastT = 0;
    let moved = false;
    let dragVel = 0;

    stage.addEventListener('pointerdown', (e) => {
        if (flat || (e.pointerType === 'mouse' && e.button !== 0)) return;
        pid = e.pointerId;
        startX = e.clientX;
        startY = lastY = e.clientY;
        lastT = performance.now();
        moved = false;
        justDragged = false;
        dragVel = 0;
    });

    stage.addEventListener('pointermove', (e) => {
        if (pid !== e.pointerId) return;
        if (!moved) {
            const dy = Math.abs(e.clientY - startY);
            const dx = Math.abs(e.clientX - startX);
            if (dy > 6 && dy > dx) {
                moved = true;
                dragging = true;
                userDriven = true;
                snapTarget = null;
                vel = 0;
                stage.setPointerCapture?.(pid);
                stage.classList.add('is-dragging');
            } else {
                return;
            }
        }
        const now = performance.now();
        const dtS = Math.max((now - lastT) / 1000, 0.001);
        // dragging down brings the previous row down to the front
        const dDeg = -(e.clientY - lastY) * (180 / (Math.PI * Math.max(radius, 1)));
        angle += dDeg;
        dragVel = dragVel * 0.6 + (dDeg / dtS) * 0.4;
        lastY = e.clientY;
        lastT = now;
        paint();
    });

    const endDrag = (e) => {
        if (pid !== e.pointerId) return;
        pid = null;
        if (!moved) return;
        dragging = false;
        vel = clamp(dragVel, -500, 500);
        needSnap = true;
        pausedUntil = performance.now() + 1500;
        justDragged = true;
        setTimeout(() => { justDragged = false; }, 60);
        stage.classList.remove('is-dragging');
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener('click', (e) => {
        if (justDragged) {
            e.preventDefault();
            e.stopPropagation();
            justDragged = false;
        }
    }, true);

    stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });

    // Wheel over the drum steps one row at a time (page scrolls normally elsewhere)
    stage.addEventListener('wheel', (e) => {
        if (flat || e.ctrlKey || Math.abs(e.deltaY) < 4) return;
        e.preventDefault();
        const now = performance.now();
        if (now < wheelLock) return;
        wheelLock = now + 450;
        nudge(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });

    stage.addEventListener('keydown', (e) => {
        if (flat) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); nudge(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); nudge(-1); }
    });

    // Keyboard focus brings that row to the front
    stage.addEventListener('focusin', (e) => {
        if (!isKeyboardFocus(e.target)) return;
        focused = true;
        if (flat) return;
        const rowEl = e.target.closest('.portfolio-drum-row');
        const i = rows.findIndex((r) => r.el === rowEl);
        if (i >= 0) goTo(i);
    });
    stage.addEventListener('focusout', () => { focused = false; });

    return {
        wrap,
        setRows,
        update,
        invalidate() { key = ''; }
    };
}
