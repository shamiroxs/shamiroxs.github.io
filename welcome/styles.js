/* All CSS for the welcome screen, injected once by index.js */

export const welcomeCss = `
    #portfolio-screen {
        --glow-x: 50%;
        --glow-y: -10%;
        --gyro-x: 0deg;
        --gyro-y: 0deg;
        position: fixed;
        inset: 0;
        z-index: 99999;
        overflow-y: auto;
        overflow-x: hidden;
        background:
            radial-gradient(circle at var(--glow-x) var(--glow-y), rgba(79, 125, 243, 0.26), transparent 52%),
            radial-gradient(circle at 85% 20%, rgba(124, 92, 255, 0.14), transparent 45%),
            #070a11;
        color: #f4f7ff;
        font-family: 'Baloo 2', system-ui, -apple-system, sans-serif;
        opacity: 1;
        transform: scale(1);
        transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        padding: 36px 0 56px;
        box-sizing: border-box;
        -webkit-overflow-scrolling: touch;
    }
    #portfolio-screen.is-exiting { opacity: 0; transform: scale(1.035); }
    #portfolio-screen * { box-sizing: border-box; }

    .portfolio-ambient-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    }

    .portfolio-container {
        position: relative;
        z-index: 1;
        max-width: 1260px;
        margin: 0 auto;
        padding: 0 36px;
    }

    .portfolio-header { margin-bottom: 32px; }
    .portfolio-topbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

    .portfolio-logo {
        display: inline-block;
        font-family: 'Orbitron', sans-serif;
        font-size: 13px;
        letter-spacing: 4px;
        color: #9dbbff;
        font-weight: 700;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(157, 187, 255, 0.08);
        border: 1px solid rgba(157, 187, 255, 0.18);
    }

    .portfolio-discovery-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        letter-spacing: 0.5px;
        color: #c7d8ff;
        padding: 6px 14px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(157, 187, 255, 0.2);
    }
    .portfolio-discovery-dot { width: 7px; height: 7px; border-radius: 50%; background: #7aa6ff; box-shadow: 0 0 8px #7aa6ff; }

    .portfolio-heading {
        font-family: 'Orbitron', sans-serif;
        font-size: clamp(28px, 5vw, 48px);
        margin: 22px 0 10px;
        line-height: 1.24;
        background: linear-gradient(90deg, #ffffff 0%, #a9c6ff 50%, #ffffff 100%);
        background-clip: text;
        -webkit-background-clip: text;
        color: transparent;
    }
    .portfolio-subtitle { color: #9aa7be; font-size: clamp(14px, 2vw, 17px); letter-spacing: 0.4px; max-width: 640px; margin-bottom: 22px; }

    .portfolio-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding: 12px 14px;
        border-radius: 16px;
        background: rgba(17, 24, 39, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.09);
        backdrop-filter: blur(10px);
    }
    .portfolio-filters { display: flex; flex-wrap: wrap; gap: 8px; }
    .portfolio-filter-btn {
        border: 1px solid rgba(157, 187, 255, 0.2);
        background: rgba(255, 255, 255, 0.04);
        color: #b7c6e6;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        padding: 6px 13px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    .portfolio-filter-btn:hover { border-color: rgba(157, 187, 255, 0.5); color: #ffffff; }
    .portfolio-filter-btn.is-active { background: rgba(122, 166, 255, 0.22); border-color: rgba(157, 187, 255, 0.75); color: #ffffff; }

    .portfolio-toolbar-right { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
    .portfolio-search-wrap { position: relative; display: inline-flex; align-items: center; }
    .portfolio-search {
        width: 210px;
        padding: 7px 30px 7px 12px;
        border-radius: 999px;
        border: 1px solid rgba(157, 187, 255, 0.22);
        background: rgba(7, 10, 17, 0.75);
        color: #f4f7ff;
        font-family: inherit;
        font-size: 12.5px;
        outline: none;
        transition: border-color 0.2s ease, width 0.2s ease;
    }
    .portfolio-search:focus { width: 245px; border-color: rgba(157, 187, 255, 0.7); }
    .portfolio-search::placeholder { color: #7987a1; }
    .portfolio-clear-btn {
        position: absolute;
        right: 8px;
        border: none;
        background: transparent;
        color: #9aa7be;
        cursor: pointer;
        font-size: 14px;
        line-height: 1;
        padding: 2px 4px;
        display: none;
    }
    .portfolio-clear-btn.is-visible { display: inline-flex; }

    .portfolio-speed-group {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px;
        border-radius: 999px;
        background: rgba(7, 10, 17, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .portfolio-speed-btn {
        border: none;
        background: transparent;
        color: #9aa7be;
        font-family: inherit;
        font-size: 11px;
        font-weight: 600;
        padding: 4px 9px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    .portfolio-sound-btn {
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(7, 10, 17, 0.65);
        color: #c7d8ff;
        border-radius: 999px;
        font-size: 13px;
        line-height: 1;
        padding: 6px 11px;
        cursor: pointer;
    }
    .portfolio-sound-btn:hover { border-color: rgba(157, 187, 255, 0.5); }
    .portfolio-speed-btn.is-active { background: rgba(157, 187, 255, 0.2); color: #ffffff; }

    .portfolio-section-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
    .portfolio-section-meta { display: inline-flex; align-items: center; gap: 10px; }
    .portfolio-status-tag {
        font-size: 10.5px;
        color: #8fa2c7;
        letter-spacing: 0.6px;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.07);
    }
    .portfolio-nav-group { display: inline-flex; gap: 8px; }
    .portfolio-nav-btn {
        width: 32px;
        height: 32px;
        border-radius: 999px;
        border: 1px solid rgba(157, 187, 255, 0.25);
        background: rgba(255, 255, 255, 0.06);
        color: #dce6fa;
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    }
    .portfolio-nav-btn:hover { background: rgba(157, 187, 255, 0.16); border-color: rgba(157, 187, 255, 0.6); transform: translateY(-1px); }
    .portfolio-nav-btn:active { transform: scale(0.95); }
    .portfolio-section-title { font-family: 'Orbitron', sans-serif; font-size: 14px; letter-spacing: 2px; margin: 0; color: #e1e9fc; text-transform: uppercase; }

    /* ---------- Solar system: one per drum row ---------- */
    .portfolio-sys-stage {
        position: relative;
        touch-action: pan-y;
        cursor: default;
        user-select: none;
        -webkit-user-select: none;
    }
    .portfolio-sys-stage::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse 46% 40% at 50% 42%, var(--star-glow), transparent 72%);
        pointer-events: none;
    }
    .portfolio-sys { position: absolute; left: 50%; top: 42%; width: 0; height: 0; transform-style: preserve-3d; }
    .portfolio-sys-ring,
    .portfolio-sys-slot { position: absolute; left: 0; top: 0; width: 0; height: 0; transform-style: preserve-3d; }
    .portfolio-orbit {
        position: absolute;
        left: calc(var(--r) * -1);
        top: calc(var(--r) * -1);
        width: calc(var(--r) * 2);
        height: calc(var(--r) * 2);
        border-radius: 50%;
        border: 1px dashed rgba(157, 187, 255, 0.3);
        background: radial-gradient(circle, rgba(255, 255, 255, 0.04), transparent 70%);
        transform: rotateX(90deg);
        pointer-events: none;
    }
    .portfolio-star {
        position: absolute;
        left: calc(var(--s) / -2);
        top: calc(var(--s) / -2);
        width: var(--s);
        height: var(--s);
        border-radius: 50%;
        background: radial-gradient(circle at 42% 38%, #ffffff 0, var(--star) 45%, rgba(0, 0, 0, 0) 78%);
        box-shadow: 0 0 calc(var(--s) * 0.5) calc(var(--s) * 0.12) var(--star-soft);
        pointer-events: none;
    }
    .portfolio-star::after {
        content: '';
        position: absolute;
        inset: -70%;
        border-radius: 50%;
        background: radial-gradient(circle, var(--star-soft), transparent 62%);
        animation: portfolio-star-pulse 4.5s ease-in-out infinite;
    }

    /* ---------- Vertical drum: one row per category ---------- */
    .is-gone { display: none !important; }
    .portfolio-drum-wrap { position: relative; margin-top: 36px; }
    .portfolio-drum-stage {
        position: relative;
        height: 640px;
        perspective: 1700px;
        perspective-origin: 50% 50%;
        overflow: hidden;
        touch-action: pan-x;
        cursor: default;
        user-select: none;
        -webkit-user-select: none;
        -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 13%, #000 87%, transparent 100%);
        mask-image: linear-gradient(to bottom, transparent 0, #000 13%, #000 87%, transparent 100%);
    }
    .portfolio-drum-stage.is-dragging { cursor: default; }
    .portfolio-drum { position: absolute; inset: 0; transform-style: preserve-3d; }
    .portfolio-drum-row {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 410px;
        margin-top: -205px;
        padding: 12px 22px 0 22px;
        border-radius: 22px;
        background: linear-gradient(180deg, rgba(20, 28, 46, 0.55), rgba(12, 18, 30, 0.4));
        border: 1px solid rgba(157, 187, 255, 0.12);
        transform-style: preserve-3d;
    }
    .portfolio-drum-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
    .portfolio-drum-row, .portfolio-drum-row * { backface-visibility: hidden; -webkit-backface-visibility: hidden; }

    /* Fewer than 5 rows (filters/search): plain stacked rows, no drum */
    .portfolio-drum-stage.is-flat {
        height: auto;
        overflow: visible;
        cursor: default;
        touch-action: auto;
        -webkit-mask-image: none;
        mask-image: none;
    }
    .portfolio-drum-stage.is-flat .portfolio-drum { position: relative; display: flex; flex-direction: column; gap: 24px; }
    .portfolio-drum-stage.is-flat .portfolio-drum-row { position: relative; top: 0; margin-top: 0; height: auto; padding-bottom: 18px; transform: none !important; }

    .portfolio-drum-nav {
        position: absolute;
        right: 6px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        z-index: 3;
    }
    .portfolio-drum-btn {
        position: relative;
        width: 28px;
        height: 28px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(157, 187, 255, 0.25);
        background: rgba(255, 255, 255, 0.06);
        color: #dce6fa;
        font-size: 11px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s ease, transform 0.2s ease;
    }
    .portfolio-drum-btn:hover { background: rgba(157, 187, 255, 0.18); }
    .portfolio-drum-btn.is-dot { width: 11px; height: 11px; border: none; background: rgba(157, 187, 255, 0.28); }
    .portfolio-drum-btn.is-dot::before { content: ''; position: absolute; inset: -8px; }
    .portfolio-drum-btn.is-dot.is-active { background: #9dbbff; box-shadow: 0 0 10px #7aa6ff; transform: scale(1.3); }
    .portfolio-drum-wrap { padding: 0 44px; }

    /* Per-row prev/next buttons for the ring, on each side of the drum */
    .portfolio-drum-side {
        position: absolute;
        top: 196px;
        z-index: 4;
        width: 42px;
        height: 42px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(157, 187, 255, 0.3);
        background: rgba(12, 18, 30, 0.72);
        color: #dce6fa;
        font-size: 24px;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s ease, border-color 0.2s ease;
    }
    .portfolio-drum-side:hover { background: rgba(157, 187, 255, 0.22); border-color: rgba(157, 187, 255, 0.65); }
    .portfolio-drum-side:active { transform: scale(0.94); }
    .portfolio-drum-side.is-left { left: 14px; }
    .portfolio-drum-side.is-right { right: 14px; }
    @media (max-width: 768px) {
        .portfolio-drum-wrap { padding: 0 24px; margin-top: 26px; }
        .portfolio-drum-stage { perspective: 1300px; }
        .portfolio-drum-row { padding: 10px 12px 0; border-radius: 18px; }
        .portfolio-drum-head { margin-bottom: 10px; }
        .portfolio-drum-nav { right: 1px; gap: 8px; }
        /* Phones: swipe only. No arrows, no item counts, no category filters */
        .portfolio-drum-btn:not(.is-dot) { display: none; }
        .portfolio-drum-side { display: none; }
        .portfolio-drum-head .portfolio-status-tag { display: none; }
        .portfolio-filters { display: none; }
    }

    /* ---------- Celestial bodies ---------- */
    .portfolio-body {
        position: absolute;
        left: -75px;
        top: calc(var(--d) / -2);
        width: 150px;
        display: block;
        text-align: center;
        color: #ffffff;
        text-decoration: none;
        transform-origin: 50% calc(var(--d) / 2);
        -webkit-user-drag: none;
        outline: none;
    }
    .portfolio-body, .portfolio-body * { cursor: pointer; }

    .portfolio-visual {
        position: relative;
        width: var(--d);
        height: var(--d);
        margin: 0 auto;
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .portfolio-body:hover .portfolio-visual,
    .portfolio-body:focus-visible .portfolio-visual { transform: scale(1.1); }
    .portfolio-body:focus-visible .portfolio-visual { outline: 2px solid #9dbbff; outline-offset: 6px; border-radius: 50%; }

    /* Spheres */
    .portfolio-sphere {
        position: relative;
        z-index: 1;
        width: var(--d);
        height: var(--d);
        border-radius: 50%;
        overflow: hidden;
        background: #141c2c;
        box-shadow: 0 0 calc(var(--d) * 0.28) -2px var(--glow);
    }
    .portfolio-sphere-tex {
        position: absolute;
        inset: 0;
        z-index: 0;
        background-color: #1a2540;
        background-size: 200% 100%;
        background-repeat: repeat-x;
        background-position: 0 50%;
        animation: portfolio-tex-spin 40s linear infinite;
    }
    .portfolio-sphere::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 2;
        border-radius: 50%;
        background:
            radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0) 38%),
            radial-gradient(circle at 68% 72%, rgba(0, 0, 12, 0) 35%, rgba(0, 0, 12, 0.72) 100%);
        box-shadow: inset -8px -8px 22px rgba(0, 0, 20, 0.6), inset 3px 3px 10px rgba(255, 255, 255, 0.12);
    }
    .is-gas .portfolio-sphere::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
        background: repeating-linear-gradient(180deg,
            rgba(255, 210, 150, 0) 0 9%, rgba(120, 60, 20, 0.3) 9% 15%,
            rgba(255, 210, 150, 0.12) 15% 22%, rgba(120, 60, 20, 0.22) 22% 26%);
    }
    .is-moon .portfolio-sphere-tex { filter: grayscale(0.85) contrast(1.15) brightness(0.95); }
    .is-dwarf .portfolio-sphere-tex { filter: hue-rotate(40deg) saturate(0.8); }

    .portfolio-planet-ring {
        position: absolute;
        left: 50%;
        top: 50%;
        width: calc(var(--d) * 1.95);
        height: calc(var(--d) * 0.5);
        margin: calc(var(--d) * -0.25) 0 0 calc(var(--d) * -0.975);
        border-radius: 50%;
        border: calc(var(--d) * 0.06) solid rgba(255, 214, 160, 0.55);
        box-shadow: inset 0 0 0 calc(var(--d) * 0.03) rgba(255, 214, 160, 0.18);
        transform: rotate(-18deg);
        pointer-events: none;
    }
    .portfolio-planet-ring.is-back { z-index: 0; }
    .portfolio-planet-ring.is-front { z-index: 2; clip-path: inset(50% 0 0 0); }

    .portfolio-satellite { position: absolute; inset: -26%; z-index: 3; pointer-events: none; animation: portfolio-orbit 9s linear infinite; }
    .portfolio-satellite i {
        position: absolute;
        left: 50%;
        top: 0;
        width: 18%;
        height: 18%;
        margin-left: -9%;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #ffffff, #aab3c7 50%, #3a4256);
        box-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
    }

    /* Cuboids (Games & Web Applications) */
    .portfolio-visual.is-cube { perspective: calc(var(--d) * 5); }
    .portfolio-visual.is-cube::before {
        content: '';
        position: absolute;
        inset: 10%;
        border-radius: 20%;
        box-shadow: 0 0 36px 6px var(--glow);
        opacity: 0.35;
    }
    .is-hero .portfolio-visual.is-cube::before { opacity: 0.65; }
    .portfolio-cube {
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        animation: portfolio-cube-spin 16s linear infinite;
    }
    .portfolio-drum-row .portfolio-cube { backface-visibility: visible; -webkit-backface-visibility: visible; }
    .face {
        position: absolute;
        inset: 0;
        border: 1px solid rgba(157, 187, 255, 0.5);
        background-color: #101828;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        box-shadow: inset 0 0 calc(var(--d) * 0.25) rgba(0, 0, 0, 0.5);
    }
    .f-right, .f-left, .f-top, .f-bottom {
        background-image:
            linear-gradient(145deg, rgba(157, 187, 255, 0.2), rgba(12, 18, 30, 0.9)),
            repeating-linear-gradient(0deg, rgba(157, 187, 255, 0.12) 0 1px, transparent 1px 12px);
    }
    .f-front { transform: translateZ(calc(var(--d) / 2)); }
    .f-back { transform: rotateY(180deg) translateZ(calc(var(--d) / 2)); }
    .f-right { transform: rotateY(90deg) translateZ(calc(var(--d) / 2)); }
    .f-left { transform: rotateY(-90deg) translateZ(calc(var(--d) / 2)); }
    .f-top { transform: rotateX(90deg) translateZ(calc(var(--d) / 2)); }
    .f-bottom { transform: rotateX(-90deg) translateZ(calc(var(--d) / 2)); }

    /* Labels */
    .portfolio-body-label { margin-top: 10px; }
    .portfolio-body-top { display: flex; align-items: center; justify-content: center; gap: 6px; }
    .portfolio-type { color: #8fb2ff; font-size: 9.5px; letter-spacing: 2px; font-family: 'Orbitron', sans-serif; font-weight: 600; }
    .is-hero .portfolio-type { color: #ffb36b; }
    .portfolio-seen-badge {
        font-size: 9.5px;
        color: #8ad8b0;
        background: rgba(138, 216, 176, 0.12);
        border: 1px solid rgba(138, 216, 176, 0.25);
        padding: 0 6px;
        border-radius: 999px;
    }
    .portfolio-body-name {
        font-size: 14px;
        font-weight: 700;
        line-height: 1.25;
        color: #ffffff;
        margin: 3px 0 5px;
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.85);
    }
    .portfolio-body:hover .portfolio-body-name,
    .portfolio-body:focus-visible .portfolio-body-name { color: #b2c9ff; }
    .portfolio-peek-btn {
        border: 1px solid rgba(157, 187, 255, 0.25);
        background: rgba(12, 18, 30, 0.7);
        color: #cddbff;
        font-family: inherit;
        font-size: 10.5px;
        padding: 3px 8px;
        border-radius: 999px;
        transition: all 0.2s ease;
    }
    .portfolio-peek-btn:hover { background: rgba(157, 187, 255, 0.2); color: #ffffff; }

    @keyframes portfolio-tex-spin { to { background-position-x: calc(var(--d) * -2); } }
    @keyframes portfolio-cube-spin {
        from { transform: rotateX(-22deg) rotateY(0deg); }
        to { transform: rotateX(-22deg) rotateY(360deg); }
    }
    @keyframes portfolio-orbit { to { transform: rotate(360deg); } }
    @keyframes portfolio-star-pulse {
        0%, 100% { transform: scale(0.92); opacity: 0.7; }
        50% { transform: scale(1.08); opacity: 1; }
    }
    /* Only the rows facing us animate */
    .portfolio-drum-row:not(.is-live) * { animation-play-state: paused !important; }

    .portfolio-empty-state {
        display: none;
        margin-top: 40px;
        padding: 36px 24px;
        text-align: center;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px dashed rgba(157, 187, 255, 0.25);
        color: #9ea9be;
    }
    .portfolio-empty-state.is-visible { display: block; }
    .portfolio-reset-btn {
        margin-top: 12px;
        border: 1px solid rgba(157, 187, 255, 0.4);
        background: rgba(122, 166, 255, 0.16);
        color: #ffffff;
        font-family: inherit;
        font-size: 13px;
        padding: 7px 16px;
        border-radius: 999px;
        cursor: pointer;
    }

    /* Quick-Peek Modal */
    .portfolio-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 100001;
        background: rgba(4, 7, 13, 0.72);
        backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }
    .portfolio-modal-backdrop.is-open { display: flex; }
    .portfolio-modal {
        width: 100%;
        max-width: 440px;
        border-radius: 20px;
        background: linear-gradient(180deg, #131c2e, #0c121e);
        border: 1px solid rgba(157, 187, 255, 0.3);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        padding: 24px;
        color: #f4f7ff;
    }
    .portfolio-modal-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
    .portfolio-modal-title { font-family: 'Orbitron', sans-serif; font-size: 19px; margin: 4px 0 0; }
    .portfolio-modal-close {
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.06);
        color: #dce6fa;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        font-size: 18px;
        cursor: pointer;
        flex-shrink: 0;
    }
    .portfolio-modal-desc { color: #b7c3d8; font-size: 14px; line-height: 1.5; margin: 14px 0 8px; }
    .portfolio-modal-highlight { color: #8fb2ff; font-size: 13px; line-height: 1.45; margin: 0 0 18px; }
    .portfolio-modal-actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .portfolio-action-primary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 10px 18px;
        border-radius: 999px;
        background: #4f7df3;
        color: #ffffff;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        text-decoration: none;
        border: none;
        cursor: pointer;
    }
    .portfolio-action-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 10px 16px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.07);
        color: #dce6fa;
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        border: 1px solid rgba(157, 187, 255, 0.25);
        cursor: pointer;
    }

    .portfolio-footer {
        margin-top: 56px;
        text-align: center;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding-top: 26px;
        color: #7f8ca3;
        font-size: 12px;
        letter-spacing: 1.2px;
        line-height: 1.7;
    }
    .portfolio-shortcut-hint { display: block; margin-top: 6px; font-size: 11px; color: #647188; letter-spacing: 0.5px; }

    @media (prefers-reduced-motion: reduce) {
        .portfolio-body *, .portfolio-star::after { animation: none !important; }
        .portfolio-visual { transition: none; }
    }

    @media (max-width: 768px) {
        #portfolio-screen { padding: 24px 0 44px; }
        .portfolio-container { padding: 0 18px; }
        .portfolio-header { margin-bottom: 24px; }
        .portfolio-heading { margin-top: 16px; }
        .portfolio-controls { padding: 10px; }
        .portfolio-search, .portfolio-search:focus { width: 100%; }
        .portfolio-search-wrap { width: 100%; }
        .portfolio-body { left: -48px; width: 96px; }
        .portfolio-body-label { margin-top: 6px; }
        .portfolio-body-name { font-size: 11.5px; margin: 2px 0 4px; }
        .portfolio-type { font-size: 8.5px; letter-spacing: 1.5px; }
        .portfolio-peek-btn { font-size: 9.5px; padding: 2px 7px; }
    }
`;
