import { createCard } from './card.js';
import { clamp, getCardWidth, MIN_SLOTS, RING_GAP, AUTO_DEG_PER_SEC, isKeyboardFocus } from './helpers.js';

/* Horizontal 3D ring of cards: drag, wheel, snap and auto-rotate */

export function createRing(ctx, { ariaLabel, isCircle, direction }) {
    const stage = document.createElement('div');
    stage.className = 'portfolio-ring-stage';
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', ariaLabel);
    const ringEl = document.createElement('div');
    ringEl.className = 'portfolio-ring';
    stage.appendChild(ringEl);

    let items = [];
    let flat = false;
    let slots = [];
    let step = 60;
    let radius = 0;
    let cardW = 0;
    let angle = 0;       // degrees
    let vel = 0;         // extra velocity from drag / wheel (deg/s)
    let autoCur = 0;     // smoothed auto-rotation (deg/s)
    let snapTarget = null;
    let hover = false;
    let focused = false;
    let dragging = false;
    let justDragged = false;
    let pausedUntil = 0;
    let visible = true;

    const makeSlot = () => {
        const slot = document.createElement('div');
        slot.className = 'portfolio-ring-slot';
        slot.style.width = `${cardW}px`;
        return slot;
    };

    function updateFacing() {
        for (const s of slots) {
            const c = Math.cos(((s.angle + angle) * Math.PI) / 180);
            const on = c > 0.3;
            if (s.on !== on) {
                s.on = on;
                s.el.style.pointerEvents = on ? 'auto' : 'none';
            }
        }
    }

    function paint() {
        if (flat) return;
        ringEl.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
        updateFacing();
    }

    function build() {
        ringEl.textContent = '';
        slots = [];
        stage.classList.toggle('is-flat', flat);
        angle = 0;
        vel = 0;
        autoCur = 0;
        snapTarget = null;
        cardW = getCardWidth();
        if (!items.length) return;

        if (flat) {
            items.forEach((p) => {
                const slot = makeSlot();
                slot.appendChild(createCard(ctx, p, isCircle, false));
                ringEl.appendChild(slot);
            });
            ringEl.style.transform = '';
            return;
        }

        const count = items.length;
        const n = Math.max(count, MIN_SLOTS);
        step = 360 / n;
        radius = Math.round((cardW + RING_GAP) / 2 / Math.tan(Math.PI / n));

        for (let i = 0; i < n; i += 1) {
            const slot = makeSlot();
            slot.style.marginLeft = `${-cardW / 2}px`;
            slot.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
            slot.appendChild(createCard(ctx, items[i % count], isCircle, i >= count));
            ringEl.appendChild(slot);
            slots.push({ el: slot, angle: i * step, on: undefined });
        }
        paint();
    }

    function setItems(list, flatMode) {
        items = list;
        flat = flatMode;
        build();
    }

    function relayout() {
        if (getCardWidth() === cardW) return;
        const keep = angle;
        build();
        angle = keep;
        paint();
    }

    function nudge(dir) {
        if (flat || !slots.length) return;
        vel = 0;
        snapTarget = (Math.round((snapTarget ?? angle) / step) - dir) * step;
        pausedUntil = performance.now() + 2200;
    }

    function update(dt) {
        if (flat || !visible || !slots.length || dragging) return;

        if (snapTarget !== null) {
            angle += (snapTarget - angle) * Math.min(1, dt * 7);
            if (Math.abs(snapTarget - angle) < 0.05) {
                angle = snapTarget;
                snapTarget = null;
            }
        } else {
            const idle = !hover && !focused && performance.now() >= pausedUntil;
            const target = idle && !ctx.prefersReduced ? direction * AUTO_DEG_PER_SEC * ctx.shared.speed : 0;
            autoCur += (target - autoCur) * Math.min(1, dt * 3);
            angle += (autoCur + vel) * dt;
            vel *= Math.exp(-3 * dt);
            if (Math.abs(vel) < 0.05) vel = 0;
        }
        paint();
    }

    // ---- pointer: drag to spin
    let pid = null;
    let startX = 0;
    let startYr = 0;
    let lastX = 0;
    let lastT = 0;
    let moved = false;
    let dragVel = 0;

    stage.addEventListener('pointerdown', (e) => {
        if (flat || (e.pointerType === 'mouse' && e.button !== 0)) return;
        pid = e.pointerId;
        startX = lastX = e.clientX;
        startYr = e.clientY;
        lastT = performance.now();
        moved = false;
        justDragged = false;
        dragVel = 0;
    });

    stage.addEventListener('pointermove', (e) => {
        if (pid !== e.pointerId) return;
        if (
            !moved &&
            Math.abs(e.clientX - startX) > 6 &&
            Math.abs(e.clientX - startX) > Math.abs(e.clientY - startYr)
        ) {
            moved = true;
            dragging = true;
            snapTarget = null;
            stage.setPointerCapture?.(pid);
            stage.classList.add('is-dragging');
        }
        if (!moved) return;
        const now = performance.now();
        const dtS = Math.max((now - lastT) / 1000, 0.001);
        const dDeg = (e.clientX - lastX) * (180 / (Math.PI * Math.max(radius, 1)));
        angle += dDeg;
        dragVel = dragVel * 0.6 + (dDeg / dtS) * 0.4;
        lastX = e.clientX;
        lastT = now;
        paint();
    });

    const endDrag = (e) => {
        if (pid !== e.pointerId) return;
        pid = null;
        if (moved) {
            dragging = false;
            vel = clamp(dragVel, -420, 420);
            autoCur = 0;
            pausedUntil = performance.now() + 1400;
            justDragged = true;
            setTimeout(() => { justDragged = false; }, 60);
            stage.classList.remove('is-dragging');
        }
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // A drag must never count as a click on a card
    stage.addEventListener('click', (e) => {
        if (justDragged) {
            e.preventDefault();
            e.stopPropagation();
            justDragged = false;
        }
    }, true);

    stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });

    // ---- horizontal wheel / shift+wheel spins; plain vertical wheel still scrolls the page
    stage.addEventListener('wheel', (e) => {
        if (flat) return;
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!d) return;
        e.preventDefault();
        snapTarget = null;
        vel = clamp(vel - d * 0.6, -320, 320);
    }, { passive: false });

    // ---- keyboard focus brings that card to the front
    stage.addEventListener('focusin', (e) => {
        if (!isKeyboardFocus(e.target)) return;
        focused = true;
        const slotEl = e.target.closest('.portfolio-ring-slot');
        const s = slots.find((x) => x.el === slotEl);
        if (!s || flat) return;
        const k = Math.round((angle + s.angle) / 360);
        snapTarget = 360 * k - s.angle;
    });
    stage.addEventListener('focusout', () => { focused = false; });

    return {
        stage,
        setItems,
        relayout,
        update,
        nudge,
        setVisible(v) { visible = v; }
    };
}
