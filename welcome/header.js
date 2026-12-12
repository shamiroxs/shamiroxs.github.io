
/* Header markup: logo, menu, counter, title, search and controls */

export function headerHtml(totalCreations, projects = []) {
    const escapeHtml = (value) =>
        String(value).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);

    const instagram = projects.find(
        section => section.category === 'Instagram'
    );

    const youtube = projects.find(
        section => section.category === 'YouTube Channels'
    );

    const renderIcon = (type) => {
        if (type === 'INSTAGRAM') {
            return `
                <svg class="portfolio-menu-platform-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
            `;
        }

        if (type === 'YOUTUBE') {
            return `
                <svg class="portfolio-menu-platform-icon" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                </svg>
            `;
        }

        return '';
    };

    const renderLinks = (section) =>
        (section?.items || []).map(item => `
            <a
                class="portfolio-menu-link"
                href="${escapeHtml(item.url || '#')}"
                target="_blank"
                rel="noopener noreferrer"
            >
                <span class="portfolio-menu-link-left">
                    ${item.image ? `
                        <img
                            class="portfolio-menu-avatar"
                            src="${escapeHtml(item.image)}"
                            alt="${escapeHtml(item.name)}"
                            loading="lazy"
                        />
                    ` : ''}
                    <span class="portfolio-menu-title">${escapeHtml(item.name)}</span>
                </span>
                <span class="portfolio-menu-link-right">
                    ${renderIcon(item.type)}
                    <span class="portfolio-menu-arrow">↗</span>
                </span>
            </a>
        `).join('');

    return `
    <header class="portfolio-header">

        <div class="portfolio-topbar">

            <button
                type="button"
                class="portfolio-menu-toggle"
                id="portfolio-menu-toggle"
                aria-label="Open menu"
                aria-expanded="false"
                aria-controls="portfolio-social-menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <div class="portfolio-logo">SHAMIR ASHRAF</div>

            <div class="portfolio-discovery-pill" aria-live="polite">
                <span class="portfolio-discovery-dot"></span>
                <span id="portfolio-discovery-text">
                    Explored 0 of ${totalCreations} creations
                </span>
            </div>

        </div>

        <nav
            class="portfolio-social-menu"
            id="portfolio-social-menu"
            aria-label="Social media channels"
            hidden
        >
            <div class="portfolio-menu-heading">CONNECT & EXPLORE</div>

            <div class="portfolio-menu-section">
                <div class="portfolio-menu-label">INSTAGRAM</div>
                ${renderLinks(instagram)}
            </div>

            <div class="portfolio-menu-divider"></div>

            <div class="portfolio-menu-section">
                <div class="portfolio-menu-label">YOUTUBE</div>
                ${renderLinks(youtube)}
            </div>
        </nav>

        <h1 class="portfolio-heading">Explore. Discover. Experience.</h1>

        <div class="portfolio-subtitle">
            A collection of things I've built, created and explored.
        </div>

        <div class="portfolio-controls" role="region" aria-label="Filter and motion controls">

            <div class="portfolio-filters" role="group" aria-label="Filter by category group">
                <button type="button" class="portfolio-filter-btn is-active" data-group="all">All</button>
                <button type="button" class="portfolio-filter-btn" data-group="playable">Games &amp; Apps</button>
                <button type="button" class="portfolio-filter-btn" data-group="social">Social &amp; Channels</button>
                <button type="button" class="portfolio-filter-btn" data-group="resources">Products &amp; APIs</button>
                <button type="button" class="portfolio-filter-btn" data-group="connect">Connect</button>
            </div>

            <div class="portfolio-toolbar-right">

                <div class="portfolio-search-wrap">
                    <input
                        type="search"
                        id="portfolio-search-input"
                        class="portfolio-search"
                        placeholder="Search projects, tags..."
                        aria-label="Search projects or tags"
                    />

                    <button
                        type="button"
                        id="portfolio-clear-search"
                        class="portfolio-clear-btn"
                        aria-label="Clear search"
                    >×</button>
                </div>

                <button type="button" class="portfolio-sound-btn" id="portfolio-sound-btn" aria-pressed="true" aria-label="Sound effects on" title="Sound effects">🔊</button>

                <div class="portfolio-speed-group" role="group" aria-label="Rotation speed">
                    <button type="button" class="portfolio-speed-btn" data-speed="0.55">Calm</button>
                    <button type="button" class="portfolio-speed-btn is-active" data-speed="1">Drift</button>
                    <button type="button" class="portfolio-speed-btn" data-speed="2.1">Brisk</button>
                    <button type="button" class="portfolio-speed-btn" data-speed="0">Pause</button>
                </div>

            </div>
        </div>

    </header>
    `;
}
