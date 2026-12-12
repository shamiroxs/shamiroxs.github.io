/* Quick-peek dialog opened by the Info button on each card */

export function createModal({ screen, markExplored, onEnter }) {
    let lastFocusedElement = null;

    const backdrop = document.createElement('div');
    backdrop.className = 'portfolio-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'portfolio-modal-title');
    backdrop.innerHTML = `
        <div class="portfolio-modal">
            <div class="portfolio-modal-header">
                <div>
                    <div class="portfolio-type" id="portfolio-modal-type"></div>
                    <h3 class="portfolio-modal-title" id="portfolio-modal-title"></h3>
                </div>
                <button type="button" class="portfolio-modal-close" id="portfolio-modal-close" aria-label="Close preview">×</button>
            </div>
            <p class="portfolio-modal-desc" id="portfolio-modal-desc"></p>
            <p class="portfolio-modal-highlight" id="portfolio-modal-highlight"></p>
            <div class="portfolio-modal-actions" id="portfolio-modal-actions"></div>
        </div>
    `;
    screen.appendChild(backdrop);

    function open(project, triggerEl) {
        lastFocusedElement = triggerEl || document.activeElement;
        markExplored(`${project.type}:${project.name}`);

        backdrop.querySelector('#portfolio-modal-type').textContent = project.type;
        backdrop.querySelector('#portfolio-modal-title').textContent = project.name;
        backdrop.querySelector('#portfolio-modal-desc').textContent = project.description;
        backdrop.querySelector('#portfolio-modal-highlight').textContent =
            project.highlight || 'Explore this creation from Shamir Ashraf.';

        const actionsEl = backdrop.querySelector('#portfolio-modal-actions');
        actionsEl.innerHTML = '';

        if (project.enter) {
            const enterBtn = document.createElement('button');
            enterBtn.type = 'button';
            enterBtn.className = 'portfolio-action-primary';
            enterBtn.textContent = 'Enter 3D Experience ↗';
            enterBtn.addEventListener('click', () => onEnter());
            actionsEl.appendChild(enterBtn);
        } else if (project.url) {
            const goLink = document.createElement('a');
            goLink.className = 'portfolio-action-primary';
            goLink.href = project.url;
            goLink.target = project.url.startsWith('mailto:') ? '_self' : '_blank';
            goLink.rel = 'noopener noreferrer';
            goLink.textContent = project.url.startsWith('mailto:') ? 'Send Email ↗' : 'Open Link ↗';
            actionsEl.appendChild(goLink);
        }

        if (project.copyValue) {
            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'portfolio-action-secondary';
            copyBtn.textContent = `Copy ${project.copyValue}`;
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(project.copyValue);
                    copyBtn.textContent = 'Copied to clipboard';
                } catch {
                    copyBtn.textContent = project.copyValue;
                }
            });
            actionsEl.appendChild(copyBtn);
        }

        backdrop.classList.add('is-open');
        backdrop.querySelector('#portfolio-modal-close')?.focus();
    }

    function close() {
        if (!backdrop.classList.contains('is-open')) return;
        backdrop.classList.remove('is-open');
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    backdrop.querySelector('#portfolio-modal-close')?.addEventListener('click', close);
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close();
    });

    return { open, close, isOpen: () => backdrop.classList.contains('is-open') };
}
