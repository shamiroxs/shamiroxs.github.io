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
                    radial-gradient(ellipse 80% 45% at 50% -8%, rgba(88, 136, 255, 0.24), transparent 60%),
                    radial-gradient(circle at 88% 18%, rgba(139, 92, 246, 0.14), transparent 45%),
                    radial-gradient(circle at 12% 55%, rgba(34, 211, 238, 0.07), transparent 40%),
                    #060911;
                color: #f4f7ff;
                font-family: 'Baloo 2', system-ui, -apple-system, sans-serif;
                opacity: 1;
                transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
                padding: 40px 0 64px;
                box-sizing: border-box;
                -webkit-overflow-scrolling: touch;
            }

            #portfolio-screen * {
                box-sizing: border-box;
            }

            .portfolio-container {
                max-width: 1280px;
                margin: 0 auto;
                padding: 0 36px;
            }

            .portfolio-header {
                position: relative;
                margin-bottom: 44px;
                padding-bottom: 28px;
                border-bottom: 1px solid rgba(157, 187, 255, 0.12);
            }

            .portfolio-logo {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                font-family: 'Orbitron', sans-serif;
                font-size: 12px;
                letter-spacing: 3.5px;
                color: #b7ceff;
                font-weight: 700;
                padding: 7px 14px;
                border-radius: 999px;
                background: linear-gradient(135deg, rgba(114, 158, 255, 0.14), rgba(139, 92, 246, 0.1));
                border: 1px solid rgba(157, 187, 255, 0.25);
                box-shadow: 0 0 24px rgba(88, 136, 255, 0.12);
            }

            .portfolio-logo::before {
                content: "";
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: #7aa6ff;
                box-shadow: 0 0 10px #7aa6ff;
            }

            .portfolio-heading {
                font-family: 'Orbitron', sans-serif;
                font-size: clamp(30px, 5vw, 52px);
                margin: 22px 0 12px;
                line-height: 1.18;
                letter-spacing: -0.01em;
                background: linear-gradient(105deg, #ffffff 0%, #c6daff 45%, #8fb4ff 75%, #ffffff 100%);
                background-clip: text;
                -webkit-background-clip: text;
                color: transparent;
            }

            .portfolio-subtitle {
                color: #a1b0c9;
                font-size: clamp(14.5px, 2vw, 17.5px);
                letter-spacing: 0.3px;
                max-width: 620px;
                line-height: 1.55;
            }

            .portfolio-section {
                margin-top: 42px;
            }

            .portfolio-section-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-bottom: 16px;
                padding-bottom: 10px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            }

            .portfolio-section-meta {
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }

            .portfolio-section-title {
                font-family: 'Orbitron', sans-serif;
                font-size: 13.5px;
                letter-spacing: 2.2px;
                margin: 0;
                color: #e8efff;
                text-transform: uppercase;
            }

            .portfolio-section-count {
                font-family: 'Orbitron', sans-serif;
                font-size: 10px;
                color: #93b4f8;
                background: rgba(143, 180, 255, 0.1);
                border: 1px solid rgba(143, 180, 255, 0.2);
                padding: 2px 8px;
                border-radius: 999px;
                letter-spacing: 1px;
            }

            .portfolio-nav-group {
                display: inline-flex;
                gap: 8px;
            }

            .portfolio-nav-btn {
                width: 34px;
                height: 34px;
                border-radius: 999px;
                border: 1px solid rgba(157, 187, 255, 0.22);
                background: rgba(255, 255, 255, 0.04);
                color: #e2ebff;
                font-size: 18px;
                line-height: 1;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
            }

            .portfolio-nav-btn:hover {
                background: rgba(124, 162, 255, 0.18);
                border-color: rgba(157, 187, 255, 0.65);
                transform: translateY(-1px);
                box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
            }

            .portfolio-nav-btn:active {
                transform: scale(0.94);
            }

            .portfolio-scroll {
                display: flex;
                gap: 20px;
                overflow-x: auto;
                overflow-y: hidden;
                padding: 10px 4px 16px;
                scrollbar-width: none;
                -ms-overflow-style: none;
                -webkit-overflow-scrolling: touch;
                mask-image: linear-gradient(90deg, transparent 0%, #000 2.5%, #000 97.5%, transparent 100%);
                -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 2.5%, #000 97.5%, transparent 100%);
            }

            .portfolio-scroll::-webkit-scrollbar {
                display: none;
            }

            .portfolio-card {
                position: relative;
                flex: 0 0 256px;
                width: 256px;
                border-radius: 20px;
                background: linear-gradient(165deg, rgba(255, 255, 255, 0.075) 0%, rgba(255, 255, 255, 0.025) 100%);
                border: 1px solid rgba(255, 255, 255, 0.11);
                color: #ffffff;
                text-decoration: none;
                transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                            border-color 0.3s ease,
                            background 0.3s ease,
                            box-shadow 0.3s ease;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
            }

            .portfolio-card::after {
                content: "";
                position: absolute;
                inset: 0;
                background: radial-gradient(280px circle at 50% 0%, rgba(138, 178, 255, 0.16), transparent 68%);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.3s ease;
            }

            .portfolio-card:hover,
            .portfolio-card:focus-visible {
                transform: translateY(-7px);
                border-color: rgba(154, 189, 255, 0.65);
                background: linear-gradient(165deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%);
                box-shadow: 0 18px 34px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(154, 189, 255, 0.12);
                outline: none;
            }

            .portfolio-card:hover::after,
            .portfolio-card:focus-visible::after {
                opacity: 1;
            }

            .portfolio-card--featured {
                border-color: rgba(130, 174, 255, 0.42);
                background: linear-gradient(165deg, rgba(96, 148, 255, 0.16) 0%, rgba(124, 92, 255, 0.07) 100%);
            }

            /* Rectangular media for Games & Web Applications */
            .portfolio-card--rect .portfolio-media-wrap {
                position: relative;
                width: 100%;
                height: 150px;
                overflow: hidden;
                background: #101726;
            }

            .portfolio-card--rect .portfolio-media-wrap::after {
                content: "";
                position: absolute;
                inset: auto 0 0 0;
                height: 42%;
                background: linear-gradient(to top, rgba(10, 15, 28, 0.72), transparent);
                pointer-events: none;
            }

            .portfolio-card--rect .portfolio-image,
            .portfolio-card--rect .portfolio-no-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
                transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
            }

            .portfolio-card--rect:hover .portfolio-image {
                transform: scale(1.05);
            }

            /* Circular media for all other categories */
            .portfolio-card--circle {
                align-items: center;
                text-align: center;
                padding-top: 24px;
            }

            .portfolio-card--circle .portfolio-media-wrap {
                width: 110px;
                height: 110px;
                border-radius: 50%;
                overflow: hidden;
                flex-shrink: 0;
                border: 2px solid rgba(157, 187, 255, 0.38);
                box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36);
                background: #121a2b;
                transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease;
            }

            .portfolio-card--circle:hover .portfolio-media-wrap {
                transform: scale(1.05);
                border-color: rgba(173, 200, 255, 0.8);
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
                position: relative;
                z-index: 1;
                padding: 16px 17px 18px;
                display: flex;
                flex-direction: column;
                flex: 1;
                width: 100%;
            }

            .portfolio-type {
                display: inline-block;
                align-self: flex-start;
                color: #9dc0ff;
                background: rgba(143, 180, 255, 0.1);
                border: 1px solid rgba(143, 180, 255, 0.18);
                padding: 2px 8px;
                border-radius: 6px;
                font-size: 9px;
                letter-spacing: 1.8px;
                font-family: 'Orbitron', sans-serif;
                font-weight: 600;
            }

            .portfolio-card--circle .portfolio-type {
                align-self: center;
            }

            .portfolio-card-title {
                font-size: 17.5px;
                font-weight: 700;
                margin: 8px 0 5px;
                line-height: 1.28;
                color: #ffffff;
            }

            .portfolio-description {
                font-size: 12.8px;
                color: #a4b0c6;
                line-height: 1.45;
                min-height: 36px;
                word-break: break-word;
            }

            .portfolio-open {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                margin-top: auto;
                padding-top: 14px;
                font-size: 11px;
                font-weight: 700;
                color: #c2d6ff;
                letter-spacing: 1.1px;
                transition: color 0.2s ease, transform 0.25s ease;
            }

            .portfolio-card--circle .portfolio-open {
                justify-content: center;
            }

            .portfolio-card:hover .portfolio-open {
                color: #ffffff;
                transform: translateX(2px);
            }

            .portfolio-footer {
                margin-top: 64px;
                text-align: center;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                padding-top: 28px;
                color: #8492ab;
                font-size: 12px;
                letter-spacing: 1.4px;
                line-height: 1.8;
            }

            @media (max-width: 768px) {
                #portfolio-screen {
                    padding: 26px 0 48px;
                }

                .portfolio-container {
                    padding: 0 18px;
                }

                .portfolio-header {
                    margin-bottom: 30px;
                    padding-bottom: 22px;
                }

                .portfolio-heading {
                    margin-top: 18px;
                }

                .portfolio-section {
                    margin-top: 32px;
                }

                .portfolio-scroll {
                    gap: 14px;
                    mask-image: linear-gradient(90deg, transparent 0%, #000 1.5%, #000 98.5%, transparent 100%);
                    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 1.5%, #000 98.5%, transparent 100%);
                }

                .portfolio-card {
                    flex: 0 0 210px;
                    width: 210px;
                    border-radius: 18px;
                }

                .portfolio-card--rect .portfolio-media-wrap {
                    height: 124px;
                }

                .portfolio-card--circle {
                    padding-top: 20px;
                }

                .portfolio-card--circle .portfolio-media-wrap {
                    width: 94px;
                    height: 94px;
                }

                .portfolio-card-content {
                    padding: 14px 14px 16px;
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
            const featuredClass = project.enter ? 'portfolio-card--featured' : '';
            card.className = `portfolio-card ${isCircle ? 'portfolio-card--circle' : 'portfolio-card--rect'} ${featuredClass}`.trim();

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

        function setupAnimatedScroll(scrollEl, sectionItems, isCircle, direction = 1, speedPxPerSec = 26) {
            const prefersReducedMotion =
                window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (sectionItems.length === 0) return;

            const minTargetWidth = Math.max(window.innerWidth * 2.4, 2400);
            let safetyCounter = 0;

            while (scrollEl.scrollWidth < minTargetWidth && safetyCounter < 12) {
                sectionItems.forEach((project) => {
                    const clone = createCardElement(project, isCircle);
                    clone.setAttribute('aria-hidden', 'true');
                    scrollEl.appendChild(clone);
                });
                safetyCounter += 1;
            }

            if (prefersReducedMotion) return;

            let isPaused = false;
            let rafId = null;
            let resumeTimer = null;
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
            scrollEl._setResumeTimeout = (ms) => {
                if (resumeTimer) clearTimeout(resumeTimer);
                resumeTimer = setTimeout(resume, ms);
            };

            scrollEl.addEventListener('pointerenter', pause);
            scrollEl.addEventListener('pointerleave', resume);
            scrollEl.addEventListener('touchstart', pause, { passive: true });
            scrollEl.addEventListener('touchend', () => scrollEl._setResumeTimeout(1000), { passive: true });
            scrollEl.addEventListener('focusin', pause);
            scrollEl.addEventListener('focusout', resume);

            const step = (timestamp) => {
                if (isExiting) return;
                if (lastTime === null) lastTime = timestamp;
                const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
                lastTime = timestamp;

                const loopSpan = scrollEl.scrollWidth / 2;
                if (!isPaused && loopSpan > 0) {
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
                if (resumeTimer) clearTimeout(resumeTimer);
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

            const metaGroup = document.createElement('div');
            metaGroup.className = 'portfolio-section-meta';

            const heading = document.createElement('h2');
            heading.className = 'portfolio-section-title';
            heading.textContent = section.category;

            const countBadge = document.createElement('span');
            countBadge.className = 'portfolio-section-count';
            countBadge.textContent = `${section.items.length}`;

            metaGroup.appendChild(heading);
            metaGroup.appendChild(countBadge);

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

            header.appendChild(metaGroup);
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
                scroll._setResumeTimeout?.(700);
            };

            prevBtn.addEventListener('click', () => nudgeScroll(-320));
            nextBtn.addEventListener('click', () => nudgeScroll(320));

            sectionElement.appendChild(header);
            sectionElement.appendChild(scroll);
            container.appendChild(sectionElement);

            const dir = index % 2 === 0 ? 1 : -1;
            setupAnimatedScroll(scroll, section.items, isCircle, dir, 26);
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
