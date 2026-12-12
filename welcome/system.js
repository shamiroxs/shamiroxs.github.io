import { createBody } from './body.js';
import { clamp, isMobile, isKeyboardFocus, AUTO_DEG_PER_SEC } from './helpers.js';

/* One solar system: a star in the middle and the row's items orbiting it.
   The orbit is a tilted 3D ring (spins around Y); every body is counter-rotated
   each frame so it always faces the viewer, like a billboard. */

const TILT = 16; // degrees the orbit plane is tipped towards the viewer

const STARS = [
    { core: '#ffd27a', soft: 'rgba(255, 190, 90, 0.55)', glow: 'rgba(255, 190, 90, 0.10)' },
    { core: '#ff9a6b', soft: 'rgba(255, 120, 80, 0.55)', glow: 'rgba(255, 120, 80, 0.10)' },
    { core: '#8fb8ff', soft: 'rgba(110, 160, 255, 0.55)', glow: 'rgba(110, 160, 255, 0.10)' },
    { core: '#c9a7ff', soft: 'rgba(170, 120, 255, 0.55)', glow: 'rgba(170, 120, 255, 0.10)' },
    { core: '#7affc8', soft: 'rgba(80, 230, 170, 0.50)', glow: 'rgba(80, 230, 170, 0.09)' },
    { core: '#ffe28a', soft: 'rgba(255, 220, 120, 0.55)', glow: 'rgba(255, 220, 120, 0.10)' }
];

const dims = () =>
    isMobile()
        ? { R: 98, persp: 560, h: 250, star: 40 }
        : { R: 205, persp: 900, h: 340, star: 72 };

export function createSystem(ctx, { ariaLabel, cuboid, direction, index }) {
    const star = STARS[index % STARS.length];
    const D = dims();

    const stage = document.createElement('div');
    stage.className = 'portfolio-sys-stage';
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', ariaLabel);
    stage.style.height = `${D.h}px`;
    stage.style.perspective = `${D.persp}px`;
    stage.style.setProperty('--r', `${D.R}px`);
    stage.style.setProperty('--s', `${D.star}px`);
    stage.style.setProperty('--star', star.core);
    stage.style.setProperty('--star-soft', star.soft);
    stage.style.setProperty('--star-glow', star.glow);

    const sys = document.createElement('div');
    sys.className = 'portfolio-sys';
    sys.style.transform = `rotateX(${-TILT}deg)`;

    const orbit = document.createElement('div');
    orbit.className = 'portfolio-orbit';
    const sun = document.createElement('div');
    sun.className = 'portfolio-star';
    sun.style.transform = `rotateX(${TILT}deg)`; // faces the viewer
    const ringEl = document.createElement('div');
    ringEl.className = 'portfolio-sys-ring';

    sys.append(orbit, sun, ringEl);
    stage.appendChild(sys);

    let slots = [];
    let step = 360;
    let angle = 0;       // degrees
    let vel = 0;         // extra velocity from drag / wheel (deg/s)
    let autoCur = 0;     // smoothed auto-orbit (deg/s)
    let snapTarget = null;
    let hover = false;
    let focused = false;
    let dragging = false;
    let justDragged = false;
    let pausedUntil = 0;
    let visible = true;

    function paint() {
        ringEl.style.transform = `rotateY(${angle}deg)`;
        for (const s of slots) {
            s.body.style.transform = `rotateY(${-(angle + s.angle)}deg) rotateX(${TILT}deg)`;
        }
    }

    function setItems(list) {
        ringEl.textContent = '';
        slots = [];
        angle = 0;
        vel = 0;
        autoCur = 0;
        snapTarget = null;
        if (!list.length) return;

        step = 360 / list.length;
        list.forEach((project, i) => {
            const slot = document.createElement('div');
            slot.className = 'portfolio-sys-slot';
            slot.style.transform = `rotateY(${i * step}deg) translateZ(${D.R}px)`;
            const body = createBody(ctx, project, { cuboid, index: i });
            slot.appendChild(body);
            ringEl.appendChild(slot);
            slots.push({ el: slot, body, angle: i * step });
        });
        paint();
    }

    function nudge(dir) {
        if (!slots.length) return;
        vel = 0;
        snapTarget = (Math.round((snapTarget ?? angle) / step) - dir) * step;
        pausedUntil = performance.now() + 2200;
    }

    function update(dt) {
        if (!visible || !slots.length || dragging) return;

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

    // ---- pointer: drag sideways to push the bodies around the orbit
    let pid = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastT = 0;
    let moved = false;
    let dragVel = 0;

    stage.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pid = e.pointerId;
        startX = lastX = e.clientX;
        startY = e.clientY;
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
            Math.abs(e.clientX - startX) > Math.abs(e.clientY - startY)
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
        const dDeg = (e.clientX - lastX) * (180 / (Math.PI * D.R));
        angle += dDeg;
        dragVel = dragVel * 0.6 + (dDeg / dtS) * 0.4;
        lastX = e.clientX;
        lastT = now;
        paint();
    });

    const endDrag = (e) => {
        if (pid !== e.pointerId) return;
        pid = null;
        if (!moved) return;
        dragging = false;
        vel = clamp(dragVel, -420, 420);
        autoCur = 0;
        pausedUntil = performance.now() + 1400;
        justDragged = true;
        setTimeout(() => { justDragged = false; }, 60);
        stage.classList.remove('is-dragging');
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // A drag must never count as a click on a body
    stage.addEventListener('click', (e) => {
        if (justDragged) {
            e.preventDefault();
            e.stopPropagation();
            justDragged = false;
        }
    }, true);

    stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });

    // Horizontal wheel / shift+wheel pushes the orbit; plain vertical wheel turns the drum
    stage.addEventListener('wheel', (e) => {
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!d) return;
        e.preventDefault();
        snapTarget = null;
        vel = clamp(vel - d * 0.6, -320, 320);
    }, { passive: false });

    // Keyboard focus swings that body round to the front
    stage.addEventListener('focusin', (e) => {
        if (!isKeyboardFocus(e.target)) return; // mouse/touch focus must not move the orbit mid-click
        focused = true;
        const slotEl = e.target.closest('.portfolio-sys-slot');
        const s = slots.find((x) => x.el === slotEl);
        if (!s) return;
        const k = Math.round((angle + s.angle) / 360);
        snapTarget = 360 * k - s.angle;
    });
    stage.addEventListener('focusout', () => { focused = false; });

    return {
        stage,
        setItems,
        update,
        nudge,
        setVisible(v) { visible = v; }
    };
}
