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

    /* ---------- OPTION 3: 3D ring gallery ---------- */
    .portfolio-ring-stage {
        position: relative;
        height: 370px;
        perspective: 1300px;
        perspective-origin: 50% 40%;
        touch-action: pan-y;
        cursor: default;
        user-select: none;
        -webkit-user-select: none;
    }
    .portfolio-ring-stage.is-dragging { cursor: default; }
    .portfolio-ring { position: absolute; inset: 0; transform-style: preserve-3d; }
    .portfolio-ring-slot { position: absolute; top: 14px; left: 50%; transform-style: preserve-3d; }
    .portfolio-ring-slot, .portfolio-ring-slot * { backface-visibility: hidden; -webkit-backface-visibility: hidden; }

    /* Search results: a flat, wrapping row instead of a ring */
    .portfolio-ring-stage.is-flat { height: auto; cursor: default; touch-action: auto; padding: 14px 0 6px; }
    .portfolio-ring-stage.is-flat .portfolio-ring { position: relative; display: flex; flex-wrap: wrap; gap: 18px; transform: none !important; }
    .portfolio-ring-stage.is-flat .portfolio-ring-slot { position: relative; top: 0; left: 0; margin-left: 0 !important; transform: none !important; }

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
        height: 384px;
        margin-top: -192px;
        padding: 12px 22px 0 22px;
        border-radius: 22px;
        background: linear-gradient(180deg, rgba(20, 28, 46, 0.55), rgba(12, 18, 30, 0.4));
        border: 1px solid rgba(157, 187, 255, 0.12);
        transform-style: preserve-3d;
    }
    .portfolio-drum-row .portfolio-ring-stage:not(.is-flat) { height: 322px; }
    .portfolio-drum-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
    .portfolio-drum-strip { display: flex; justify-content: center; align-items: flex-start; gap: 16px; transform-style: preserve-3d; }
    .portfolio-drum-slot { position: relative; flex: 0 0 auto; transform-style: preserve-3d; }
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
    .portfolio-drum-stage.is-flat .portfolio-drum-strip { flex-wrap: wrap; justify-content: flex-start; }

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
    @media (max-width: 640px) {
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

    /* ---------- OPTION 2: layered 3D card ---------- */
    .portfolio-card {
        --tilt-x: 0deg;
        --tilt-y: 0deg;
        --spot-x: 50%;
        --spot-y: 50%;
        --px: 0;
        --py: 0;
        position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        border-radius: 18px;
        background:
            radial-gradient(240px circle at var(--spot-x) var(--spot-y), rgba(157, 187, 255, 0.18), transparent 65%),
            linear-gradient(180deg, rgba(26, 34, 56, 0.86), rgba(14, 20, 34, 0.86));
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #ffffff;
        text-decoration: none;
        cursor: pointer;
        -webkit-user-drag: none;
        transform-style: preserve-3d;
        transform: rotateX(calc(var(--tilt-x) + var(--gyro-x))) rotateY(calc(var(--tilt-y) + var(--gyro-y))) translateY(0) translateZ(0);
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.24s ease;
    }
    .portfolio-card, .portfolio-card * { cursor: pointer; }
    .portfolio-card:hover,
    .portfolio-card:focus-visible {
        border-color: rgba(145, 181, 255, 0.65);
        box-shadow: 0 14px 28px rgba(0, 0, 0, 0.35);
        outline: none;
    }
    .portfolio-card--balloon { border-color: rgba(145, 181, 255, 0.36); }
    .portfolio-card--balloon:hover { box-shadow: 0 16px 34px rgba(79, 125, 243, 0.28); }

    .portfolio-media-wrap {
        overflow: hidden;
        background: #141c2c;
        transform: translate3d(calc(var(--px) * 3px), calc(var(--py) * 2px), 6px);
    }
    .portfolio-card--rect .portfolio-media-wrap { width: 100%; height: 146px; border-radius: 17px 17px 0 0; }
    .portfolio-card--circle { align-items: center; text-align: center; padding-top: 22px; }
    .portfolio-card--circle .portfolio-media-wrap {
        width: 108px;
        height: 108px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 2px solid rgba(157, 187, 255, 0.35);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        transform: translate3d(calc(var(--px) * 6px), calc(var(--py) * 5px), 38px);
    }
    .portfolio-image,
    .portfolio-no-image { width: 100%; height: 100%; object-fit: cover; display: block; }
    .portfolio-image {
        transform: scale(1.1) translate(calc(var(--px) * -4px), calc(var(--py) * -3px));
        transition: transform 0.24s ease-out;
        -webkit-user-drag: none;
    }
    .portfolio-no-image { display: flex; align-items: center; justify-content: center; font-size: 32px; background: linear-gradient(135deg, #1d3557, #101522); }

    .portfolio-card-content {
        padding: 15px 16px 18px;
        display: flex;
        flex-direction: column;
        flex: 1;
        width: 100%;
        transform-style: preserve-3d;
    }
    .portfolio-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        transform: translate3d(calc(var(--px) * 5px), calc(var(--py) * 3px), 22px);
    }
    .portfolio-card--circle .portfolio-card-top { justify-content: center; }
    .portfolio-type { color: #8fb2ff; font-size: 9.5px; letter-spacing: 2px; font-family: 'Orbitron', sans-serif; font-weight: 600; }
    .portfolio-seen-badge {
        font-size: 9.5px;
        color: #8ad8b0;
        background: rgba(138, 216, 176, 0.12);
        border: 1px solid rgba(138, 216, 176, 0.25);
        padding: 1px 6px;
        border-radius: 999px;
    }
    .portfolio-card-title {
        font-size: 17px;
        font-weight: 700;
        margin: 6px 0 4px;
        line-height: 1.3;
        color: #ffffff;
        transform: translate3d(calc(var(--px) * 8px), calc(var(--py) * 5px), 36px);
    }
    .portfolio-description {
        font-size: 12.5px;
        color: #9ea9be;
        line-height: 1.4;
        min-height: 35px;
        word-break: break-word;
        transform: translate3d(calc(var(--px) * 4px), calc(var(--py) * 3px), 14px);
    }
    .portfolio-card-footer {
        margin-top: auto;
        padding-top: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        transform: translate3d(calc(var(--px) * 6px), calc(var(--py) * 4px), 28px);
    }
    .portfolio-card--circle .portfolio-card-footer { justify-content: center; flex-wrap: wrap; }
    .portfolio-open { display: inline-block; font-size: 11px; font-weight: 600; color: #b2c9ff; letter-spacing: 1px; }
    .portfolio-peek-btn {
        border: 1px solid rgba(157, 187, 255, 0.25);
        background: rgba(255, 255, 255, 0.05);
        color: #cddbff;
        font-family: inherit;
        font-size: 10.5px;
        padding: 3px 8px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    .portfolio-peek-btn:hover { background: rgba(157, 187, 255, 0.2); color: #ffffff; }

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
        .portfolio-card, .portfolio-image { transition: none; }
    }

    @media (max-width: 640px) {
        #portfolio-screen { padding: 24px 0 44px; }
        .portfolio-container { padding: 0 18px; }
        .portfolio-header { margin-bottom: 24px; }
        .portfolio-heading { margin-top: 16px; }
        .portfolio-controls { padding: 10px; }
        .portfolio-search, .portfolio-search:focus { width: 100%; }
        .portfolio-search-wrap { width: 100%; }
        .portfolio-ring-stage { height: 335px; perspective: 1000px; }
        .portfolio-card { border-radius: 16px; }
        .portfolio-card--rect .portfolio-media-wrap { height: 122px; border-radius: 15px 15px 0 0; }
        .portfolio-card--circle { padding-top: 18px; }
        .portfolio-card--circle .portfolio-media-wrap { width: 92px; height: 92px; }
        .portfolio-card-content { padding: 13px 13px 15px; }
        .portfolio-card-title { font-size: 15.5px; }
    }
    
        
    /* =========================================
       HAMBURGER SOCIAL MENU
    ========================================= */
    
    .portfolio-header {
        position: relative;
    }
    
    /* Top-left hamburger button */
    
    .portfolio-menu-toggle {
        width: 42px;
        height: 42px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 5px;
    
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.13);
        border-radius: 12px;
    
        cursor: pointer;
        transition: background 0.25s ease, border-color 0.25s ease;
        flex-shrink: 0;
        z-index: 102;
    }
    
    .portfolio-menu-toggle:hover {
        background: rgba(255, 255, 255, 0.14);
        border-color: rgba(255, 255, 255, 0.3);
    }
    
    .portfolio-menu-toggle span {
        display: block;
        width: 20px;
        height: 2px;
        background: #fff;
        border-radius: 5px;
    
        transition:
            transform 0.3s ease,
            opacity 0.2s ease,
            width 0.3s ease;
    }
    
    .portfolio-menu-toggle span:nth-child(2) {
        width: 14px;
    }
    
    .portfolio-menu-toggle span:nth-child(3) {
        width: 18px;
    }
    
    /* Hamburger transforms into X */
    
    .portfolio-menu-toggle.is-open span:first-child {
        transform: translateY(7px) rotate(45deg);
    }
    
    .portfolio-menu-toggle.is-open span:nth-child(2) {
        opacity: 0;
    }
    
    .portfolio-menu-toggle.is-open span:last-child {
        width: 20px;
        transform: translateY(-7px) rotate(-45deg);
    }
    
    /* Slightly wider menu panel to comfortably fit avatars + platform icons */
    .portfolio-social-menu {
        position: absolute;
        top: 58px;
        left: 0;
    
        width: 290px;
        max-width: calc(100vw - 40px);
        padding: 22px;
    
        background: rgba(15, 18, 30, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.13);
        border-radius: 16px;
    
        backdrop-filter: blur(22px);
        -webkit-backdrop-filter: blur(22px);
    
        box-shadow: 0 18px 55px rgba(0, 0, 0, 0.4);
    
        z-index: 101;
    
        animation: portfolio-menu-appear 0.22s ease both;
    }
    
    /* Menu row layout */
    .portfolio-menu-link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    
        padding: 8px 9px;
        margin: 0 -9px;
    
        color: rgba(255, 255, 255, 0.85);
        font-size: 13px;
        font-weight: 500;
        text-decoration: none;
    
        border-radius: 10px;
    
        transition:
            color 0.2s ease,
            background 0.2s ease,
            padding 0.2s ease;
    }
    
    .portfolio-menu-link:hover {
        color: #fff;
        background: rgba(122, 166, 255, 0.22);
        padding-left: 13px;
    }
    
    .portfolio-menu-link-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
    }
    
    .portfolio-menu-avatar {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        object-fit: cover;
        flex-shrink: 0;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.06);
    }
    
    .portfolio-menu-title {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    
    .portfolio-menu-link-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
    }
    
    .portfolio-menu-platform-icon {
        color: rgba(255, 255, 255, 0.55);
        transition: color 0.2s ease;
    }
    
    .portfolio-menu-link:hover .portfolio-menu-platform-icon {
        color: #fff;
    }
    
    .portfolio-menu-arrow {
        color: rgba(255, 255, 255, 0.35);
        font-size: 13px;
        transition: transform 0.2s ease, color 0.2s ease;
    }
    
    .portfolio-menu-link:hover .portfolio-menu-arrow {
        color: #fff;
        transform: translate(2px, -2px);
    }
    
    @media (max-width: 640px) {
        .portfolio-social-menu {
            width: 268px;
            top: 54px;
        }
    
        .portfolio-menu-toggle {
            width: 40px;
            height: 40px;
        }
    }

    .portfolio-planet {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 12px 6px;
    }
    
    .portfolio-planet__hit {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        color: inherit;
        width: 100%;
        cursor: pointer;
        user-select: none;
    }
    
    .portfolio-planet__viewport {
        --planet-size: clamp(128px, 16vw, 184px);
        position: relative;
        width: var(--planet-size);
        height: var(--planet-size);
        perspective: 720px;
        display: grid;
        place-items: center;
    }
    
    .portfolio-planet__orbit-shadow {
        position: absolute;
        bottom: -10px;
        width: 72%;
        height: 18px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.55), transparent 72%);
        filter: blur(6px);
        transform: translateZ(-20px);
        pointer-events: none;
    }
    
    .portfolio-planet__body {
        --tilt-x: -14deg;
        --tilt-y: 0deg;
        --light-x: 32%;
        --light-y: 24%;
        --planet-spin: 0deg;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transform: rotateX(var(--tilt-x)) rotateY(var(--tilt-y));
        transition: transform 180ms ease-out;
    }
    
    /* ---- CUBE (Games & Web Apps) ---- */
    .portfolio-planet--cube .planet-cube {
        --half: calc(var(--planet-size) * 0.42);
        position: relative;
        width: calc(var(--half) * 2);
        height: calc(var(--half) * 2);
        margin: auto;
        transform-style: preserve-3d;
        transform: rotateY(var(--planet-spin));
    }
    
    .planet-cube__face {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.45);
        backface-visibility: hidden;
    }
    
    .planet-cube__face img,
    .planet-cube__face .planet-fallback {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
    
    .planet-cube__face--top    { transform: rotateX(90deg) translateZ(var(--half)); box-shadow: inset 0 0 18px rgba(255, 255, 255, 0.22); }
    .planet-cube__face--bottom { transform: rotateX(-90deg) translateZ(var(--half)); filter: brightness(0.45); }
    .planet-cube__face--front  { transform: translateZ(var(--half)); filter: brightness(0.92); }
    .planet-cube__face--back   { transform: rotateY(180deg) translateZ(var(--half)); filter: brightness(0.65); }
    .planet-cube__face--right  { transform: rotateY(90deg) translateZ(var(--half)); filter: brightness(0.78); }
    .planet-cube__face--left   { transform: rotateY(-90deg) translateZ(var(--half)); filter: brightness(0.72); }
    
   /* ---- SPHERE / PLANET (All other categories) ---- */
    .portfolio-planet--sphere .planet-sphere {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        overflow: hidden;
        background: radial-gradient(circle at 35% 35%, #5b7cfa, #1b2448);
        box-shadow:
            inset -22px -18px 36px rgba(3, 6, 18, 0.85),
            inset 10px 10px 24px rgba(255, 255, 255, 0.22),
            0 0 28px rgba(120, 175, 255, 0.18);
    }
    
    .planet-sphere__surface {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        overflow: hidden;
        display: grid;
        place-items: center;
        padding: 12%;
        box-sizing: border-box;
    }
    
    .planet-sphere__map,
    .planet-sphere__surface img {
        position: static;
        width: 100%;
        height: 100%;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 50%;
        transform: rotateY(calc(var(--map-progress, 0) * 24deg));
        transition: transform 160ms ease-out;
        filter: contrast(1.06) saturate(1.14);
    }
    
    .planet-sphere__atmosphere {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        pointer-events: none;
        background:
            radial-gradient(circle at var(--light-x, 32%) var(--light-y, 24%), rgba(255, 255, 255, 0.34), transparent 46%),
            radial-gradient(circle at 50% 50%, transparent 62%, rgba(125, 195, 255, 0.32) 92%, rgba(180, 230, 255, 0.55) 100%);
    }
    
    .portfolio-planet__label {
        font-size: 0.9rem;
        font-weight: 600;
        text-align: center;
        letter-spacing: 0.02em;
        max-width: 16ch;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;
