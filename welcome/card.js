/* A single project card: layered 3D depth, pointer tilt, explore tracking */

function attachCardTilt(cardEl) {
    const onMove = (e) => {
        const rect = cardEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        cardEl.style.setProperty('--tilt-y', `${((nx - 0.5) * 9).toFixed(2)}deg`);
        cardEl.style.setProperty('--tilt-x', `${((0.5 - ny) * 9).toFixed(2)}deg`);
        cardEl.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`);
        cardEl.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`);
        // -1..1, drives the per-layer parallax offsets
        cardEl.style.setProperty('--px', ((nx - 0.5) * 2).toFixed(3));
        cardEl.style.setProperty('--py', ((ny - 0.5) * 2).toFixed(3));
    };
    const resetTilt = () => {
        ['--tilt-x', '--tilt-y'].forEach((p) => cardEl.style.setProperty(p, '0deg'));
        ['--spot-x', '--spot-y'].forEach((p) => cardEl.style.setProperty(p, '50%'));
        ['--px', '--py'].forEach((p) => cardEl.style.setProperty(p, '0'));
    };
    cardEl.addEventListener('pointermove', onMove);
    cardEl.addEventListener('pointerleave', resetTilt);
}

export function createCard(ctx, project, isCircle, isClone) {
    const card = document.createElement('a');
    const isBalloon = Boolean(project.enter);
    const exploreKey = `${project.type}:${project.name}`;

    card.className = `portfolio-card ${isCircle ? 'portfolio-card--circle' : 'portfolio-card--rect'} ${
        isBalloon ? 'portfolio-card--balloon' : ''
    }`;
    card.dataset.key = exploreKey;
    card.draggable = false;

    if (isBalloon) {
        card.href = '#enter';
        card.setAttribute('aria-label', "Enter Shamir's Balloon");
    } else {
        card.href = project.url;
        card.target = project.url.startsWith('mailto:') ? '_self' : '_blank';
        card.rel = 'noopener noreferrer';
    }

    if (isClone) {
        card.setAttribute('aria-hidden', 'true');
        card.tabIndex = -1;
    }

    const mediaContent = project.image
        ? `<img
            class="portfolio-image"
            src="${project.image}"
            alt="${project.name}"
            draggable="false"
            loading="eager"
            onerror="this.replaceWith(Object.assign(document.createElement('div'), { className: 'portfolio-no-image', textContent: '✉' }))"
        >`
        : `<div class="portfolio-no-image">✉</div>`;

    card.innerHTML = `
        <div class="portfolio-media-wrap">
            ${mediaContent}
        </div>
        <div class="portfolio-card-content">
            <div class="portfolio-card-top">
                <span class="portfolio-type">${project.type}</span>
                <span class="portfolio-seen-badge" ${ctx.exploredSet.has(exploreKey) ? '' : 'hidden'}>Explored</span>
            </div>
            <div class="portfolio-card-title">${project.name}</div>
            <div class="portfolio-description">${project.description}</div>
            <div class="portfolio-card-footer">
                <span class="portfolio-open">
                    ${isBalloon ? 'ENTER EXPERIENCE ↗' : 'EXPLORE ↗'}
                </span>
                <button type="button" class="portfolio-peek-btn" aria-label="Quick info for ${project.name}" ${isClone ? 'tabindex="-1"' : ''}>
                    Info
                </button>
            </div>
        </div>
    `;

    card.addEventListener('click', (event) => {
        const peek = event.target.closest('.portfolio-peek-btn');
        if (peek) {
            event.preventDefault();
            event.stopPropagation();
            ctx.openModal(project, peek);
            return;
        }
        ctx.markExplored(exploreKey);
        if (isBalloon) {
            event.preventDefault();
            ctx.exitToBalloon();
        }
    });

    if (isBalloon) {
        // Hovering the balloon card whips up the wind in the 3D sky
        card.addEventListener('pointerenter', () => { ctx.shared.wind = 2.4; });
        card.addEventListener('pointerleave', () => { ctx.shared.wind = 1; });
    }

    attachCardTilt(card);
    return card;
}
