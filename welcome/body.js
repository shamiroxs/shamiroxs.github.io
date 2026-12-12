import { isMobile } from './helpers.js';

/* One project as a celestial body.
   - Games & Web Applications: cuboids (a slowly spinning 3D box)
   - Everything else: spheres (planet, ringed planet, gas giant, moon, dwarf planet)
   The project image becomes the surface texture. */

const SPHERES = [
    { cls: 'is-planet', d: 104, glow: '#6fb4ff', moon: true },
    { cls: 'is-ringed', d: 90, glow: '#ffd08a', ring: true },
    { cls: 'is-gas', d: 124, glow: '#ffb36b' },
    { cls: 'is-moon', d: 72, glow: '#d7deee' },
    { cls: 'is-dwarf', d: 60, glow: '#c9a7ff' },
    { cls: 'is-planet', d: 96, glow: '#7affc8', moon: true }
];

const CUBES = [
    { d: 96, glow: '#7aa6ff' },
    { d: 80, glow: '#9b7bff' },
    { d: 100, glow: '#4fd1c5' },
    { d: 84, glow: '#ff9ec7' },
    { d: 90, glow: '#ffd27a' }
];

export function createBody(ctx, project, { cuboid, index }) {
    const k = isMobile() ? 0.6 : 1;
    const isBalloon = Boolean(project.enter);
    const exploreKey = `${project.type}:${project.name}`;

    const spec = cuboid ? CUBES[index % CUBES.length] : SPHERES[index % SPHERES.length];
    // The balloon is the hero of its system: a bigger, warmer cube
    const d = Math.round((isBalloon ? 112 : spec.d) * k);
    const glow = isBalloon ? '#ffb36b' : spec.glow;

    const body = document.createElement('a');
    body.className = `portfolio-body ${cuboid ? 'is-cuboid' : spec.cls} ${isBalloon ? 'is-hero' : ''}`;
    body.dataset.key = exploreKey;
    body.draggable = false;
    body.style.setProperty('--d', `${d}px`);
    body.style.setProperty('--glow', glow);

    if (isBalloon) {
        body.href = '#enter';
        body.setAttribute('aria-label', "Enter Shamir's Balloon");
    } else {
        body.href = project.url;
        body.target = project.url.startsWith('mailto:') ? '_self' : '_blank';
        body.rel = 'noopener noreferrer';
    }

    const visual = cuboid
        ? `<div class="portfolio-visual is-cube">
               <div class="portfolio-cube">
                   <span class="face f-front"></span><span class="face f-back"></span>
                   <span class="face f-right"></span><span class="face f-left"></span>
                   <span class="face f-top"></span><span class="face f-bottom"></span>
               </div>
           </div>`
        : `<div class="portfolio-visual">
               ${spec.ring ? '<span class="portfolio-planet-ring is-back"></span>' : ''}
               <div class="portfolio-sphere"><span class="portfolio-sphere-tex"></span></div>
               ${spec.ring ? '<span class="portfolio-planet-ring is-front"></span>' : ''}
               ${spec.moon ? '<span class="portfolio-satellite"><i></i></span>' : ''}
           </div>`;

    body.innerHTML = `
        ${visual}
        <div class="portfolio-body-label">
            <div class="portfolio-body-top">
                <span class="portfolio-type">${project.type}</span>
                <span class="portfolio-seen-badge" ${ctx.exploredSet.has(exploreKey) ? '' : 'hidden'}>✓</span>
            </div>
            <div class="portfolio-body-name">${project.name}</div>
            <button type="button" class="portfolio-peek-btn" aria-label="Quick info for ${project.name}">Info</button>
        </div>
    `;

    // Surface texture: the project's image (falls back to the dark base colour if missing)
    if (project.image) {
        const url = `url("${project.image}")`;
        body.querySelectorAll('.portfolio-sphere-tex, .face.f-front, .face.f-back').forEach((el) => {
            el.style.backgroundImage = url;
        });
    }

    body.addEventListener('click', (event) => {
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
        // Hovering the balloon whips up the wind in the 3D sky
        body.addEventListener('pointerenter', () => { ctx.shared.wind = 2.4; });
        body.addEventListener('pointerleave', () => { ctx.shared.wind = 1; });
    }

    return body;
}
