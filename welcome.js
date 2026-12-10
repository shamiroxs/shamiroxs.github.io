export function showWelcomeScreen() {
    return new Promise((resolve) => {
        const projects = [
            {
                category: "Games & Web Applications",
                items: [
                    {
                        name: "Shamir's Balloon",
                        description: "An interactive 3D adventure",
                        image: "/img.jpg",
                        type: "GAME",
                        enter: true
                    },
                    {
                        name: "EmberLands: The Last Flame",
                        description: "A fantasy gaming experience",
                        image: "/emberlands.png",
                        url: "https://ember-lands.vercel.app/",
                        type: "GAME"
                    },
                    {
                        name: "AlgoXpress",
                        description: "Learn algorithms interactively",
                        image: "/algoxpress.gif",
                        url: "https://algoxpress.vercel.app/",
                        type: "WEB APP"
                    },
                    {
                        name: "CODE",
                        description: "An interactive coding game",
                        image: "/code.jpg",
                        url: "https://code-game-h4f3.onrender.com/",
                        type: "GAME"
                    },
                    {
                        name: "EMRounds with PK",
                        description: "A web application for Dr. Roshan PK",
                        image: "/emroundswithpk.jpeg",
                        url: "https://em-rounds.vercel.app/",
                        type: "WEB APP"
                    }
                ]
            },
            {
                category: "Android Applications",
                items: [
                    {
                        name: "Time On Earth",
                        description: "Explore time around the world",
                        image: "/timeonearth.png",
                        url: "https://play.google.com/store/apps/details?id=com.timeonearth.app",
                        type: "ANDROID"
                    },
                    {
                        name: "EpoScan",
                        description: "Explore the EpoScan application",
                        image: "/eposcan.png",
                        url: "https://play.google.com/store/apps/details?id=com.eposcan.app",
                        type: "ANDROID"
                    }
                ]
            },
            {
                category: "Instagram",
                items: [
                    {
                        name: "Shamir Ashraf",
                        description: "@hola.shamir",
                        image: "/insta-hola.shamir.jpg",
                        url: "https://www.instagram.com/hola.shamir",
                        type: "INSTAGRAM"
                    },
                    {
                        name: "Man Tutorial",
                        description: "@mantutorial.exe",
                        image: "/mantutorial.jpg",
                        url: "https://www.instagram.com/mantutorial.exe",
                        type: "INSTAGRAM"
                    },
                    {
                        name: "Lector Story",
                        description: "@lector_story",
                        image: "/lector_story.jpg",
                        url: "https://www.instagram.com/lector_story",
                        type: "INSTAGRAM"
                    },
                    {
                        name: "AlgoXpress",
                        description: "@algoxpress",
                        image: "/insta-algoxpress.jpg",
                        url: "https://www.instagram.com/algoxpress",
                        type: "INSTAGRAM"
                    }
                ]
            },
            {
                category: "YouTube Channels",
                items: [
                    {
                        name: "Lector Story",
                        description: "Stories worth discovering",
                        image: "/lector_story.jpg",
                        url: "https://www.youtube.com/@lector_story",
                        type: "YOUTUBE"
                    },
                    {
                        name: "Spirit Charger",
                        description: "Ideas and inspiration",
                        image: "/spiritcharger.jpg",
                        url: "https://www.youtube.com/@spiritcharger7014",
                        type: "YOUTUBE"
                    },
                    {
                        name: "IQsync",
                        description: "Explore IQsync",
                        image: "/iqsync.jpg",
                        url: "https://www.youtube.com/@iq_sync",
                        type: "YOUTUBE"
                    }
                ]
            },
            {
                category: "Digital Products",
                items: [
                    {
                        name: "Man Tutorial",
                        description: "Digital products and resources",
                        image: "/mantutorial.jpg",
                        url: "https://mantutorial.gumroad.com/",
                        type: "GUMROAD"
                    },
                    {
                        name: "Amazon Kindle",
                        description: "Books by Shamir Ashraf",
                        image: "/kindle.jpg",
                        url: "https://www.amazon.in/s/ref=dp_byline_sr_ebooks_1?ie=UTF8&field-author=SHAMIR+ASHRAF&text=SHAMIR+ASHRAF&sort=relevancerank&search-alias=digital-text",
                        type: "BOOKS"
                    },
                    {
                        name: "RapidAPI",
                        description: "APIs by Shamir Ashraf",
                        image: "/shamiroxs-rapidapi.jpg",
                        url: "https://rapidapi.com/user/shamiroxs",
                        type: "API"
                    }
                ]
            },
            {
                category: "Developer & Connect",
                items: [
                    {
                        name: "GitHub",
                        description: "Explore my code and projects",
                        image: "/git-shamiroxs.jpg",
                        url: "https://github.com/shamiroxs",
                        type: "GITHUB"
                    },
                    {
                        name: "LinkedIn",
                        description: "Let's connect professionally",
                        image: "/linkedin-shamir.png",
                        url: "https://www.linkedin.com/in/shamiroxs/",
                        type: "LINKEDIN"
                    },
                    {
                        name: "Email Me",
                        description: "mantutorialofficial@gmail.com",
                        image: "/gmail.jpg",
                        url: "mailto:mantutorialofficial@gmail.com",
                        type: "CONTACT"
                    }
                ]
            }
        ];

        const cleanupFns = [];
        let isExiting = false;

        const style = document.createElement('style');
        style.textContent = `
            #portfolio-screen {
                position: fixed;
                inset: 0;
                z-index: 99999;
                overflow-y: auto;
                overflow-x: hidden;
                background:
                    radial-gradient(circle at 50% -10%, rgba(79, 125, 243, 0.24), transparent 52%),
                    radial-gradient(circle at 85% 20%, rgba(124, 92, 255, 0.12), transparent 45%),
                    #070a11;
                color: #f4f7ff;
                font-family: 'Baloo 2', system-ui, -apple-system, sans-serif;
                opacity: 1;
                transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
                padding: 36px 0 56px;
                box-sizing: border-box;
                -webkit-overflow-scrolling: touch;
            }

            #portfolio-screen * {
                box-sizing: border-box;
            }

            .portfolio-container {
                max-width: 1260px;
                margin: 0 auto;
                padding: 0 36px;
            }

            .portfolio-header {
                margin-bottom: 40px;
            }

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

            .portfolio-heading {
                font-family: 'Orbitron', sans-serif;
                font-size: clamp(28px, 5vw, 48px);
                margin: 24px 0 10px;
                line-height: 1.24;
                background: linear-gradient(90deg, #ffffff 0%, #a9c6ff 50%, #ffffff 100%);
                background-clip: text;
                -webkit-background-clip: text;
                color: transparent;
            }

            .portfolio-subtitle {
                color: #9aa7be;
                font-size: clamp(14px, 2vw, 17px);
                letter-spacing: 0.4px;
                max-width: 600px;
            }

            .portfolio-section {
                margin-top: 38px;
            }

            .portfolio-section-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-bottom: 16px;
            }
            
            .portfolio-nav-group {
                display: inline-flex;
                gap: 8px;
            }
            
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
            
            .portfolio-nav-btn:hover {
                background: rgba(157, 187, 255, 0.16);
                border-color: rgba(157, 187, 255, 0.6);
                transform: translateY(-1px);
            }
            
            .portfolio-nav-btn:active {
                transform: scale(0.95);
            }

            .portfolio-section-title {
                font-family: 'Orbitron', sans-serif;
                font-size: 14px;
                letter-spacing: 2px;
                margin: 0;
                color: #e1e9fc;
                text-transform: uppercase;
            }

            /* Animated scroll track with hidden scrollbar */
            .portfolio-scroll {
                display: flex;
                gap: 18px;
                overflow-x: auto;
                overflow-y: hidden;
                padding: 8px 2px 14px;
                scrollbar-width: none;
                -ms-overflow-style: none;
                -webkit-overflow-scrolling: touch;
            }

            .portfolio-scroll::-webkit-scrollbar {
                display: none;
            }

            .portfolio-card {
                flex: 0 0 250px;
                width: 250px;
                border-radius: 18px;
                background: linear-gradient(180deg, rgba(255, 255, 255, 0.065), rgba(255, 255, 255, 0.03));
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: #ffffff;
                text-decoration: none;
                transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                            border-color 0.28s ease,
                            background 0.28s ease,
                            box-shadow 0.28s ease;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
            }

            .portfolio-card:hover,
            .portfolio-card:focus-visible {
                transform: translateY(-6px);
                border-color: rgba(145, 181, 255, 0.65);
                background: linear-gradient(180deg, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.05));
                box-shadow: 0 14px 28px rgba(0, 0, 0, 0.35);
                outline: none;
            }

            /* Rectangular media for Games & Web Applications */
            .portfolio-card--rect .portfolio-media-wrap {
                width: 100%;
                height: 146px;
                overflow: hidden;
                background: #141c2c;
            }

            .portfolio-card--rect .portfolio-image,
            .portfolio-card--rect .portfolio-no-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
            }

            /* Circular media for all other categories */
            .portfolio-card--circle {
                align-items: center;
                text-align: center;
                padding-top: 22px;
            }

            .portfolio-card--circle .portfolio-media-wrap {
                width: 108px;
                height: 108px;
                border-radius: 50%;
                overflow: hidden;
                flex-shrink: 0;
                border: 2px solid rgba(157, 187, 255, 0.35);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
                background: #141c2c;
            }

            .portfolio-card--circle .portfolio-image,
            .portfolio-card--circle .portfolio-no-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 50%;
                display: block;
            }

            .portfolio-no-image {
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 32px;
                background: linear-gradient(135deg, #1d3557, #101522);
            }

            .portfolio-card-content {
                padding: 15px 16px 18px;
                display: flex;
                flex-direction: column;
                flex: 1;
                width: 100%;
            }

            .portfolio-type {
                color: #8fb2ff;
                font-size: 9.5px;
                letter-spacing: 2px;
                font-family: 'Orbitron', sans-serif;
                font-weight: 600;
            }

            .portfolio-card-title {
                font-size: 17px;
                font-weight: 700;
                margin: 6px 0 4px;
                line-height: 1.3;
                color: #ffffff;
            }

            .portfolio-description {
                font-size: 12.5px;
                color: #9ea9be;
                line-height: 1.4;
                min-height: 35px;
                word-break: break-word;
            }

            .portfolio-open {
                display: inline-block;
                margin-top: auto;
                padding-top: 12px;
                font-size: 11px;
                font-weight: 600;
                color: #b2c9ff;
                letter-spacing: 1px;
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

            @media (max-width: 768px) {
                #portfolio-screen {
                    padding: 24px 0 44px;
                }

                .portfolio-container {
                    padding: 0 18px;
                }

                .portfolio-header {
                    margin-bottom: 28px;
                }

                .portfolio-heading {
                    margin-top: 18px;
                }

                .portfolio-section {
                    margin-top: 30px;
                }

                .portfolio-scroll {
                    gap: 14px;
                }

                .portfolio-card {
                    flex: 0 0 205px;
                    width: 205px;
                    border-radius: 16px;
                }

                .portfolio-card--rect .portfolio-media-wrap {
                    height: 122px;
                }

                .portfolio-card--circle {
                    padding-top: 18px;
                }

                .portfolio-card--circle .portfolio-media-wrap {
                    width: 92px;
                    height: 92px;
                }

                .portfolio-card-content {
                    padding: 13px 13px 15px;
                }

                .portfolio-card-title {
                    font-size: 15.5px;
                }
            }
        `;
        document.head.appendChild(style);

        const screen = document.createElement('div');
        screen.id = 'portfolio-screen';

        const container = document.createElement('div');
        container.className = 'portfolio-container';

        container.innerHTML = `
            <header class="portfolio-header">
                <div class="portfolio-logo">SHAMIR ASHRAF</div>
                <h1 class="portfolio-heading">Explore. Discover. Experience.</h1>
                <div class="portfolio-subtitle">
                    A collection of things I've built, created and explored.
                </div>
            </header>
        `;

        async function exitToBalloon() {
            if (isExiting) return;
            isExiting = true;
            cleanupFns.forEach((fn) => fn());
            screen.style.opacity = '0';
            await new Promise((r) => setTimeout(r, 650));
            screen.remove();
            style.remove();
            resolve('balloon');
        }

        function createCardElement(project, isCircle) {
            const card = document.createElement('a');
            card.className = `portfolio-card ${isCircle ? 'portfolio-card--circle' : 'portfolio-card--rect'}`;

            if (project.enter) {
                card.href = '#enter';
                card.setAttribute('aria-label', "Enter Shamir's Balloon");
            } else {
                card.href = project.url;
                card.target = project.url.startsWith('mailto:') ? '_self' : '_blank';
                card.rel = 'noopener noreferrer';
            }

            const mediaContent = project.image
                ? `<img
                    class="portfolio-image"
                    src="${project.image}"
                    alt="${project.name}"
                    loading="eager"
                    onerror="this.replaceWith(Object.assign(document.createElement('div'), { className: 'portfolio-no-image', textContent: '✉' }))"
                >`
                : `<div class="portfolio-no-image">✉</div>`;

            card.innerHTML = `
                <div class="portfolio-media-wrap">
                    ${mediaContent}
                </div>
                <div class="portfolio-card-content">
                    <div class="portfolio-type">${project.type}</div>
                    <div class="portfolio-card-title">${project.name}</div>
                    <div class="portfolio-description">${project.description}</div>
                    <div class="portfolio-open">
                        ${project.enter ? 'ENTER EXPERIENCE ↗' : 'EXPLORE ↗'}
                    </div>
                </div>
            `;

            if (project.enter) {
                card.addEventListener('click', (event) => {
                    event.preventDefault();
                    exitToBalloon();
                });
            }

            return card;
        }

        function setupAnimatedScroll(scrollEl, baseCards, direction = 1, speedPxPerSec = 26) {
            const prefersReducedMotion =
                window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (baseCards.length === 0) return;

            // Ensure the track has enough repeated sets so halfWidth exceeds container width even on wide desktops
            const minTargetWidth = Math.max(window.innerWidth * 2.4, 2400);
            let safetyCounter = 0;

            while (scrollEl.scrollWidth < minTargetWidth && safetyCounter < 12) {
                baseCards.forEach((orig) => {
                    const clone = orig.cloneNode(true);
                    clone.setAttribute('aria-hidden', 'true');
                    if (orig.getAttribute('aria-label') === "Enter Shamir's Balloon") {
                        clone.addEventListener('click', (e) => {
                            e.preventDefault();
                            exitToBalloon();
                        });
                    }
                    scrollEl.appendChild(clone);
                });
                safetyCounter += 1;
            }

            if (prefersReducedMotion) return;

            let isPaused = false;
            let rafId = null;
            let lastTime = null;
            let exactScroll = scrollEl.scrollLeft;

            const pause = () => {
                isPaused = true;
            };
            const resume = () => {
                exactScroll = scrollEl.scrollLeft;
                isPaused = false;
                lastTime = null;
            };

            scrollEl._pauseAutoScroll = pause;
            scrollEl._resumeAutoScroll = resume;

            scrollEl.addEventListener('pointerenter', pause);
            scrollEl.addEventListener('pointerleave', resume);
            scrollEl.addEventListener('touchstart', pause, { passive: true });
            scrollEl.addEventListener('touchend', () => setTimeout(resume, 1000), { passive: true });
            scrollEl.addEventListener('focusin', pause);
            scrollEl.addEventListener('focusout', resume);

            const step = (timestamp) => {
                if (isExiting) return;
                if (lastTime === null) lastTime = timestamp;
                const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
                lastTime = timestamp;

                const loopSpan = scrollEl.scrollWidth / 2;
                if (!isPaused && loopSpan > 0) {
                    // Sync if user manually scrolled/swiped
                    if (Math.abs(scrollEl.scrollLeft - exactScroll) > 3) {
                        exactScroll = scrollEl.scrollLeft;
                    }

                    exactScroll += direction * speedPxPerSec * dt;

                    if (direction > 0 && exactScroll >= loopSpan) {
                        exactScroll -= loopSpan;
                    } else if (direction < 0 && exactScroll <= 0) {
                        exactScroll += loopSpan;
                    }

                    scrollEl.scrollLeft = exactScroll;
                }

                rafId = requestAnimationFrame(step);
            };

            rafId = requestAnimationFrame(step);

            cleanupFns.push(() => {
                if (rafId) cancelAnimationFrame(rafId);
                scrollEl.removeEventListener('pointerenter', pause);
                scrollEl.removeEventListener('pointerleave', resume);
                scrollEl.removeEventListener('touchstart', pause);
                scrollEl.removeEventListener('focusin', pause);
                scrollEl.removeEventListener('focusout', resume);
            });
        }

        projects.forEach((section, index) => {
            const isCircle = section.category !== "Games & Web Applications";
        
            const sectionElement = document.createElement('section');
            sectionElement.className = 'portfolio-section';
        
            const header = document.createElement('div');
            header.className = 'portfolio-section-header';
        
            const heading = document.createElement('h2');
            heading.className = 'portfolio-section-title';
            heading.textContent = section.category;
        
            const navGroup = document.createElement('div');
            navGroup.className = 'portfolio-nav-group';
        
            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'portfolio-nav-btn';
            prevBtn.setAttribute('aria-label', `Scroll ${section.category} left`);
            prevBtn.textContent = '‹';
        
            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'portfolio-nav-btn';
            nextBtn.setAttribute('aria-label', `Scroll ${section.category} right`);
            nextBtn.textContent = '›';
        
            navGroup.appendChild(prevBtn);
            navGroup.appendChild(nextBtn);
        
            header.appendChild(heading);
            header.appendChild(navGroup);
        
            const scroll = document.createElement('div');
            scroll.className = 'portfolio-scroll';
        
            const baseCards = section.items.map((project) => createCardElement(project, isCircle));
            baseCards.forEach((card) => scroll.appendChild(card));
        
            const nudgeScroll = (delta) => {
                scroll._pauseAutoScroll?.();
            
                scroll.scrollBy({
                    left: delta,
                    behavior: 'smooth'
                });
            
                setTimeout(() => {
                    scroll._resumeAutoScroll?.();
                }, 700);
            };
            
            prevBtn.addEventListener('click', () => nudgeScroll(-320));
            nextBtn.addEventListener('click', () => nudgeScroll(320));
        
            sectionElement.appendChild(header);
            sectionElement.appendChild(scroll);
            container.appendChild(sectionElement);
        
            const dir = index % 2 === 0 ? 1 : -1;
            setupAnimatedScroll(scroll, baseCards, dir, 26);
        });
        const footer = document.createElement('footer');
        footer.className = 'portfolio-footer';
        footer.innerHTML = `
            MADE WITH CURIOSITY &amp; CREATIVITY
            <br>
            © ${new Date().getFullYear()} SHAMIR ASHRAF
        `;

        container.appendChild(footer);
        screen.appendChild(container);
        document.body.appendChild(screen);
    });
}

make it look better
