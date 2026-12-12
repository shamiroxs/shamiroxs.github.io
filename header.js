/* Header markup: logo, counter, title, search, sound and speed controls */

export function headerHtml(totalCreations) {
    return `
    <header class="portfolio-header">
        <div class="portfolio-topbar">
            <div class="portfolio-logo">SHAMIR ASHRAF</div>
            <div class="portfolio-discovery-pill" aria-live="polite">
                <span class="portfolio-discovery-dot"></span>
                <span id="portfolio-discovery-text">Explored 0 of ${totalCreations} creations</span>
            </div>
        </div>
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
