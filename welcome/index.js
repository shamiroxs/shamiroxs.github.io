import { projects } from './data.js';
import { welcomeCss } from './styles.js';
import { headerHtml } from './header.js';
import { createBackdrop } from './backdrop.js';
import { createDrum } from './drum.js';
import { createModal } from './modal.js';
import { createSnap } from './snap.js';
import { clamp, isMobile, getCardWidth } from './helpers.js';

/* Welcome screen: builds the page, wires inputs, runs the render loop.
   Resolves with 'balloon' when the visitor enters the 3D experience. */

export function showWelcomeScreen() {
    return new Promise((resolve) => {

        const totalCreations = projects.reduce((sum, sec) => sum + sec.items.length, 0);
        const exploredSet = new Set();
        const cleanupFns = [];
        let isExiting = false;

        const prefersReduced =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lowPower =
            (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
            (navigator.deviceMemory && navigator.deviceMemory <= 4);

        // Shared live state: UI writes, the 3D backdrop and rings read.
        const shared = { wind: 1, speed: 1, mx: 0, my: 0, scroll: 0 };

        // Snap sound for the drum (public/sounds/snap.mp3)
        const snap = createSnap('/sounds/snap.mp3');
        cleanupFns.push(() => snap.dispose());

        const style = document.createElement('style');
        style.textContent = welcomeCss;
        document.head.appendChild(style);

        const screen = document.createElement('div');
        screen.id = 'portfolio-screen';

        // OPTION 1: WebGL canvas behind the UI
        const canvas = document.createElement('canvas');
        canvas.className = 'portfolio-ambient-canvas';
        screen.appendChild(canvas);

        const container = document.createElement('div');
        container.className = 'portfolio-container';

        container.innerHTML = headerHtml(totalCreations, projects);

       
        /* ---------------- hamburger social menu ---------------- */

        const menuToggle = container.querySelector('#portfolio-menu-toggle');
        const socialMenu = container.querySelector('#portfolio-social-menu');

        function closeSocialMenu() {
            if (!menuToggle || !socialMenu) return;

            socialMenu.hidden = true;
            menuToggle.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open menu');
        }

        function toggleSocialMenu() {
            if (!menuToggle || !socialMenu) return;

            const isOpening = socialMenu.hidden;

            socialMenu.hidden = !isOpening;
            menuToggle.classList.toggle('is-open', isOpening);
            menuToggle.setAttribute('aria-expanded', String(isOpening));
            menuToggle.setAttribute(
                'aria-label',
                isOpening ? 'Close menu' : 'Open menu'
            );
        }

        menuToggle?.addEventListener('click', toggleSocialMenu);

        // Close when clicking outside the menu.
        const handleMenuOutsideClick = (e) => {
            if (
                !e.target.closest('#portfolio-social-menu') &&
                !e.target.closest('#portfolio-menu-toggle')
            ) {
                closeSocialMenu();
            }
        };

        screen.addEventListener('click', handleMenuOutsideClick);

        // Close after selecting a social channel.
        socialMenu?.querySelectorAll('.portfolio-menu-link').forEach(link => {
            link.addEventListener('click', closeSocialMenu);
        });

        cleanupFns.push(() => {
            screen.removeEventListener('click', handleMenuOutsideClick);
        });

        const sections = [];
        let activeGroup = 'all';
        let activeQuery = '';

        const emptyState = document.createElement('div');
        emptyState.className = 'portfolio-empty-state';
        emptyState.innerHTML = `
            <div>No matching creations found for your current filter or search.</div>
            <button type="button" class="portfolio-reset-btn" id="portfolio-reset-all">Reset Filters</button>
        `;

        /* ---------------- explored counter ---------------- */

        function updateDiscoveryCounter() {
            const labelEl = container.querySelector('#portfolio-discovery-text');
            if (labelEl) labelEl.textContent = `Explored ${exploredSet.size} of ${totalCreations} creations`;
        }

        function markExplored(key) {
            if (!key) return;
            exploredSet.add(key);
            updateDiscoveryCounter();
            screen.querySelectorAll('.portfolio-card').forEach((c) => {
                if (c.dataset.key === key) c.querySelectorAll('.portfolio-seen-badge').forEach((b) => { b.hidden = false; });
            });
        }

        /* ---------------- exit / modal ---------------- */

        async function exitToBalloon() {
            if (isExiting) return;
            isExiting = true; // stops the render loop immediately; last frame stays on screen
            modal.close();
            screen.classList.add('is-exiting');
            await new Promise((r) => setTimeout(r, 650));
            cleanupFns.forEach((fn) => fn());
            screen.remove();
            style.remove();
            resolve('balloon');
        }

        const modal = createModal({ screen, markExplored, onEnter: () => exitToBalloon() });

        // Everything the card / ring / drum modules need from this screen
        const ctx = {
            container,
            shared,
            snap,
            exploredSet,
            prefersReduced,
            markExplored,
            openModal: (project, trigger) => modal.open(project, trigger),
            exitToBalloon: () => exitToBalloon(),
            getQuery: () => activeQuery
        };

        /* ---------------- filters ---------------- */

        function applyFilters() {
            const q = activeQuery.trim().toLowerCase();
            let visibleSections = 0;

            sections.forEach((s) => {
                s.groupOk =
                   !['Instagram', 'YouTube Channels'].includes(s.category) &&
                   (isMobile() || activeGroup === 'all' || activeGroup === s.group);
               s.matches = !q
                    ? s.items
                    : s.items.filter((p) =>
                        [p.name, p.description, p.type].some((t) => t.toLowerCase().includes(q))
                    );
                if (s.groupOk && s.matches.length) visibleSections += 1;
            });

            drum.setRows(
                sections
                    .filter((s) => s.groupOk && s.matches.length)
                    .map((s) => ({ category: s.category, isCircle: s.isCircle, items: s.matches }))
            );
            emptyState.classList.toggle('is-visible', visibleSections === 0);
        }

        projects.forEach((section) => {
            sections.push({
                category: section.category,
                isCircle: section.category !== 'Games & Web Applications',
                group: section.group,
                items: section.items,
                groupOk: true,
                matches: section.items
            });
        });

        const drum = createDrum(ctx);
        container.appendChild(drum.wrap);
        container.appendChild(emptyState);
        applyFilters();

        // Rebuild only when the layout mode or card size actually changes
        let layoutSig = getCardWidth();
        const onResize = () => {
            const sig = getCardWidth();
            if (sig === layoutSig) return;
            layoutSig = sig;
            drum.invalidate();
            applyFilters();
        };
        window.addEventListener('resize', onResize);
        cleanupFns.push(() => window.removeEventListener('resize', onResize));

        /* ---------------- controls ---------------- */

        emptyState.querySelector('#portfolio-reset-all')?.addEventListener('click', () => {
            activeGroup = 'all';
            activeQuery = '';
            const input = container.querySelector('#portfolio-search-input');
            const clearBtn = container.querySelector('#portfolio-clear-search');
            if (input) input.value = '';
            clearBtn?.classList.remove('is-visible');
            container.querySelectorAll('.portfolio-filter-btn').forEach((btn) => {
                btn.classList.toggle('is-active', btn.dataset.group === 'all');
            });
            applyFilters();
        });

        container.querySelectorAll('.portfolio-filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeGroup = btn.dataset.group || 'all';
                container.querySelectorAll('.portfolio-filter-btn').forEach((b) => {
                    b.classList.toggle('is-active', b === btn);
                });
                applyFilters();
            });
        });

        const searchInput = container.querySelector('#portfolio-search-input');
        const clearSearchBtn = container.querySelector('#portfolio-clear-search');

        searchInput?.addEventListener('input', (e) => {
            activeQuery = e.target.value || '';
            clearSearchBtn?.classList.toggle('is-visible', Boolean(activeQuery));
            applyFilters();
        });

        clearSearchBtn?.addEventListener('click', () => {
            if (!searchInput) return;
            searchInput.value = '';
            activeQuery = '';
            clearSearchBtn.classList.remove('is-visible');
            applyFilters();
            searchInput.focus();
        });

        container.querySelectorAll('.portfolio-speed-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                shared.speed = Number(btn.dataset.speed ?? 1);
                container.querySelectorAll('.portfolio-speed-btn').forEach((b) => {
                    b.classList.toggle('is-active', b === btn);
                });
            });
        });

        const soundBtn = container.querySelector('#portfolio-sound-btn');
        soundBtn?.addEventListener('click', () => {
            snap.muted = !snap.muted;
            soundBtn.textContent = snap.muted ? '🔇' : '🔊';
            soundBtn.setAttribute('aria-pressed', String(!snap.muted));
            soundBtn.setAttribute('aria-label', snap.muted ? 'Sound effects off' : 'Sound effects on');
        });

        /* ---------------- pointer / scroll / gyro inputs ---------------- */

        const handleScreenPointerMove = (e) => {
            const nx = e.clientX / window.innerWidth;
            const ny = e.clientY / window.innerHeight;
            screen.style.setProperty('--glow-x', `${(nx * 100).toFixed(1)}%`);
            screen.style.setProperty('--glow-y', `${(ny * 100).toFixed(1)}%`);
            shared.mx = (nx - 0.5) * 2;
            shared.my = -(ny - 0.5) * 2;
        };
        screen.addEventListener('pointermove', handleScreenPointerMove, { passive: true });
        cleanupFns.push(() => screen.removeEventListener('pointermove', handleScreenPointerMove));

        const handleScroll = () => { shared.scroll = screen.scrollTop; };
        screen.addEventListener('scroll', handleScroll, { passive: true });
        cleanupFns.push(() => screen.removeEventListener('scroll', handleScroll));

        // Phones: tilt the device to tilt the cards and shift the 3D sky.
        // iOS needs a permission prompt triggered by a tap.
        let gyroOn = false;
        const onOrient = (e) => {
            if (e.gamma == null) return;
            const gx = clamp(e.gamma / 30, -1, 1);
            const gy = clamp(((e.beta || 0) - 45) / 30, -1, 1);
            shared.mx = gx;
            shared.my = -gy;
            screen.style.setProperty('--gyro-y', `${(gx * 5).toFixed(2)}deg`);
            screen.style.setProperty('--gyro-x', `${(-gy * 5).toFixed(2)}deg`);
        };
        const enableGyro = async () => {
            if (gyroOn || prefersReduced || typeof DeviceOrientationEvent === 'undefined') return;
            gyroOn = true;
            try {
                if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                    const res = await DeviceOrientationEvent.requestPermission();
                    if (res !== 'granted') return;
                }
                window.addEventListener('deviceorientation', onOrient);
                cleanupFns.push(() => window.removeEventListener('deviceorientation', onOrient));
            } catch {
                /* permission denied or unsupported: cards still tilt by touch */
            }
        };
        const onFirstTap = () => {
            if (window.matchMedia('(pointer: coarse)').matches) enableGyro();
        };
        screen.addEventListener('click', onFirstTap);
        cleanupFns.push(() => screen.removeEventListener('click', onFirstTap));

        /* ---------------- keyboard shortcuts ---------------- */

        const handleKeyDown = (e) => {
            if (isExiting) return;
            if (e.key === 'Escape') {
                closeSocialMenu();
                if (modal.isOpen()) {
                    modal.close();
                } else if (document.activeElement === searchInput && activeQuery) {
                    searchInput.value = '';
                    activeQuery = '';
                    clearSearchBtn?.classList.remove('is-visible');
                    applyFilters();
                }
            } else if (
                e.key === '/' &&
                !modal.isOpen() &&
                document.activeElement !== searchInput &&
                !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')
            ) {
                e.preventDefault();
                searchInput?.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        cleanupFns.push(() => document.removeEventListener('keydown', handleKeyDown));

        /* ---------------- footer + mount ---------------- */

        const footer = document.createElement('footer');
        footer.className = 'portfolio-footer';
        footer.innerHTML = `
            MADE WITH CURIOSITY &amp; CREATIVITY
            <br>
            © ${new Date().getFullYear()} SHAMIR ASHRAF
            <span class="portfolio-shortcut-hint">Tip: Drag sideways to spin a ring, up or down to turn the drum · Press / to search · Esc to close preview · Click Info for quick details</span>
        `;
        container.appendChild(footer);
        screen.appendChild(container);
        document.body.appendChild(screen);

        /* ---------------- backdrop + master loop ---------------- */

        // Created after mounting so the canvas has real dimensions
        const backdrop = createBackdrop(canvas, shared, { reduced: prefersReduced, lowPower });
        if (!backdrop) canvas.remove();
        else cleanupFns.push(() => backdrop.dispose());

        let rafId = null;
        let lastT = null;
        const frame = (t) => {
            if (isExiting) return;
            if (lastT === null) lastT = t;
            const dt = Math.min((t - lastT) / 1000, 0.1);
            lastT = t;
            drum.update(dt);
            backdrop?.update(dt);
            rafId = requestAnimationFrame(frame);
        };
        rafId = requestAnimationFrame(frame);
        cleanupFns.push(() => { if (rafId) cancelAnimationFrame(rafId); });
    });
}
