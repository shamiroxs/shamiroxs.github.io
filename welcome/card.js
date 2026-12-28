/* 3D planet bodies: cubes for games/web apps, spheres for everything else */

const CUBE_TYPES = new Set(['game', 'games', 'web app', 'webapp', 'web-app', 'app']);

function isCubeType(type) {
    return CUBE_TYPES.has(String(type ?? '').trim().toLowerCase());
}

function attachPlanetMotion(bodyEl, isCube) {
    let spinDeg = 0;
    let rafId = 0;
    let lastT = performance.now();
    let hovering = false;

    const tick = (now) => {
        const dt = Math.min((now - lastT) / 1000, 0.05);
        lastT = now;
        const speed = hovering ? 34 : 11;
        spinDeg = (spinDeg + speed * dt) % 360;
        const mapOffsetPct = (spinDeg / 360) * 100;
        bodyEl.style.setProperty('--map-x', `${mapOffsetPct.toFixed(2)}%`);
        rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
        const rect = bodyEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const maxTilt = isCube ? 22 : 18;
        bodyEl.style.setProperty('--tilt-y', `${((nx - 0.5) * maxTilt * 2).toFixed(2)}deg`);
        bodyEl.style.setProperty('--tilt-x', `${((0.5 - ny) * maxTilt * 2).toFixed(2)}deg`);
        bodyEl.style.setProperty('--light-x', `${(nx * 100).toFixed(1)}%`);
        bodyEl.style.setProperty('--light-y', `${(ny * 100).toFixed(1)}%`);
    };

    const onEnter = () => {
        hovering = true;
    };

    const onLeave = () => {
        hovering = false;
        bodyEl.style.setProperty('--tilt-x', '-14deg');
        bodyEl.style.setProperty('--tilt-y', '0deg');
        bodyEl.style.setProperty('--light-x', '32%');
        bodyEl.style.setProperty('--light-y', '24%');
    };

    bodyEl.addEventListener('pointerenter', onEnter);
    bodyEl.addEventListener('pointermove', onMove);
    bodyEl.addEventListener('pointerleave', onLeave);

    rafId = requestAnimationFrame(tick);

    // Clean up RAF if element is ever removed from DOM
    const observer = new MutationObserver(() => {
        if (!bodyEl.isConnected) {
            cancelAnimationFrame(rafId);
            observer.disconnect();
        }
    });
    if (bodyEl.parentNode) {
        observer.observe(bodyEl.parentNode, { childList: true });
    }
}

function buildFallback(name) {
    return `<div class="planet-fallback" aria-hidden="true">${String(name || '?').slice(0, 2).toUpperCase()}</div>`;
}

function buildCubeMesh(project, mediaUrl) {
    const faceMedia = mediaUrl
        ? `<img src="${mediaUrl}" alt="" draggable="false" loading="eager" onerror="this.replaceWith(Object.assign(document.createElement('div'), { className: 'planet-fallback', textContent: '✦' }))">`
        : buildFallback(project.name);

    return `
        <div class="planet-cube">
            <div class="planet-cube__face planet-cube__face--top">${faceMedia}</div>
            <div class="planet-cube__face planet-cube__face--front">${faceMedia}</div>
            <div class="planet-cube__face planet-cube__face--back">${faceMedia}</div>
            <div class="planet-cube__face planet-cube__face--right">${faceMedia}</div>
            <div class="planet-cube__face planet-cube__face--left">${faceMedia}</div>
            <div class="planet-cube__face planet-cube__face--bottom">${faceMedia}</div>
        </div>
    `;
}

function buildSphereMesh(project, mediaUrl) {
    const surfaceContent = mediaUrl
        ? `<img
            class="planet-sphere__map"
            src="${mediaUrl}"
            alt=""
            draggable="false"
            loading="eager"
            onerror="this.replaceWith(Object.assign(document.createElement('div'), { className: 'planet-fallback', textContent: '✦' }))"
        >`
        : buildFallback(project.name);

    return `
        <div class="planet-sphere">
            <div class="planet-sphere__surface">
                ${surfaceContent}
            </div>
            <div class="planet-sphere__atmosphere" aria-hidden="true"></div>
        </div>
    `;
}

export function createCard(ctx, project, isCircle, isClone) {
    const isCube = isCubeType(project.type);
    const isBalloon = Boolean(project.enter);
    const exploreKey = `${project.type}:${project.name}`;

    const wrapper = document.createElement('div');
    wrapper.className = `portfolio-planet ${isCube ? 'portfolio-planet--cube' : 'portfolio-planet--sphere'} ${
        isCircle ? 'portfolio-planet--circle' : ''
    } ${isBalloon ? 'portfolio-planet--balloon' : ''}`;
    wrapper.dataset.key = exploreKey;

    const link = document.createElement('a');
    link.className = 'portfolio-planet__hit';
    link.draggable = false;

    if (isBalloon) {
        link.href = '#enter';
        link.setAttribute('aria-label', "Enter Shamir's Balloon");
    } else {
        link.href = project.url;
        link.target = project.url.startsWith('mailto:') ? '_self' : '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', project.name);
    }

    if (isClone) {
        link.setAttribute('aria-hidden', 'true');
        link.tabIndex = -1;
    }

    const mediaUrl = project.image || '';
    const meshMarkup = isCube ? buildCubeMesh(project, mediaUrl) : buildSphereMesh(project, mediaUrl);

    link.innerHTML = `
        <div class="portfolio-planet__viewport">
            <div class="portfolio-planet__orbit-shadow" aria-hidden="true"></div>
            <div class="portfolio-planet__body">
                ${meshMarkup}
            </div>
        </div>
        <span class="portfolio-planet__label">${project.name}</span>
        <span class="portfolio-seen-badge" ${ctx.exploredSet.has(exploreKey) ? '' : 'hidden'}>Explored</span>
    `;

    link.addEventListener('click', (event) => {
        ctx.markExplored(exploreKey);
        if (isBalloon) {
            event.preventDefault();
            ctx.exitToBalloon();
        }
    });

    if (isBalloon) {
        link.addEventListener('pointerenter', () => { ctx.shared.wind = 2.4; });
        link.addEventListener('pointerleave', () => { ctx.shared.wind = 1; });
    }

    const bodyEl = link.querySelector('.portfolio-planet__body');
    if (bodyEl) {
        attachPlanetMotion(bodyEl, isCube);
    }

    wrapper.appendChild(link);
    return wrapper;
}
