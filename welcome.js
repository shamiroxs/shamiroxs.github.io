export function showWelcomeScreen() {
    return new Promise((resolve) => {
        const projects = [
            {
                category: "Games & Web Applications",
                group: "playable",
                items: [
                    {
                        name: "Shamir's Balloon",
                        description: "An interactive 3D adventure",
                        image: "/img.jpg",
                        type: "GAME",
                        enter: true,
                        highlight: "Primary 3D experience — launches directly into the adventure scene."
                    },
                    {
                        name: "EmberLands: The Last Flame",
                        description: "A fantasy gaming experience",
                        image: "/emberlands.png",
                        url: "https://ember-lands.vercel.app/",
                        type: "GAME",
                        highlight: "Web-playable fantasy adventure hosted on Vercel."
                    },
                    {
                        name: "AlgoXpress",
                        description: "Learn algorithms interactively",
                        image: "/algoxpress.gif",
                        url: "https://algoxpress.vercel.app/",
                        type: "WEB APP",
                        highlight: "Interactive algorithm learning environment in the browser."
                    },
                    {
                        name: "CODE",
                        description: "An interactive coding game",
                        image: "/code.jpg",
                        url: "https://code-game-h4f3.onrender.com/",
                        type: "GAME",
                        highlight: "Browser-based interactive coding challenge game."
                    },
                    {
                        name: "EMRounds with PK",
                        description: "A web application for Dr. Roshan PK",
                        image: "/emroundswithpk.jpeg",
                        url: "https://em-rounds.vercel.app/",
                        type: "WEB APP",
                        highlight: "Custom web application built for Dr. Roshan PK."
                    }
                ]
            },
            {
                category: "Android Applications",
                group: "playable",
                items: [
                    {
                        name: "Time On Earth",
                        description: "Explore time around the world",
                        image: "/timeonearth.png",
                        url: "https://play.google.com/store/apps/details?id=com.timeonearth.app",
                        type: "ANDROID",
                        highlight: "Android app on Google Play for exploring global time."
                    },
                    {
                        name: "EpoScan",
                        description: "Explore the EpoScan application",
                        image: "/eposcan.png",
                        url: "https://play.google.com/store/apps/details?id=com.eposcan.app",
                        type: "ANDROID",
                        highlight: "Android application available on Google Play."
                    }
                ]
            },
            {
                category: "Instagram",
                group: "social",
                items: [
                    {
                        name: "Shamir Ashraf",
                        description: "@hola.shamir",
                        image: "/insta-hola.shamir.jpg",
                        url: "https://www.instagram.com/hola.shamir",
                        type: "INSTAGRAM",
                        highlight: "Personal updates and creative posts on Instagram."
                    },
                    {
                        name: "Man Tutorial",
                        description: "@mantutorial.exe",
                        image: "/mantutorial.jpg",
                        url: "https://www.instagram.com/mantutorial.exe",
                        type: "INSTAGRAM",
                        highlight: "Tech, tutorials, and digital creations on Instagram."
                    },
                    {
                        name: "Lector Story",
                        description: "@lector_story",
                        image: "/lector_story.jpg",
                        url: "https://www.instagram.com/lector_story",
                        type: "INSTAGRAM",
                        highlight: "Visual storytelling and story highlights on Instagram."
                    },
                    {
                        name: "AlgoXpress",
                        description: "@algoxpress",
                        image: "/insta-algoxpress.jpg",
                        url: "https://www.instagram.com/algoxpress",
                        type: "INSTAGRAM",
                        highlight: "Algorithm tips and updates from AlgoXpress."
                    }
                ]
            },
            {
                category: "YouTube Channels",
                group: "social",
                items: [
                    {
                        name: "Lector Story",
                        description: "Stories worth discovering",
                        image: "/lector_story.jpg",
                        url: "https://www.youtube.com/@lector_story",
                        type: "YOUTUBE",
                        highlight: "Video stories and narratives on YouTube."
                    },
                    {
                        name: "Spirit Charger",
                        description: "Ideas and inspiration",
                        image: "/spiritcharger.jpg",
                        url: "https://www.youtube.com/@spiritcharger7014",
                        type: "YOUTUBE",
                        highlight: "Ideas, reflections, and motivational content on YouTube."
                    },
                    {
                        name: "IQsync",
                        description: "Explore IQsync",
                        image: "/iqsync.jpg",
                        url: "https://www.youtube.com/@iq_sync",
                        type: "YOUTUBE",
                        highlight: "Curated videos and explorations on IQsync."
                    }
                ]
            },
            {
                category: "Digital Products",
                group: "resources",
                items: [
                    {
                        name: "Man Tutorial",
                        description: "Digital products and resources",
                        image: "/mantutorial.jpg",
                        url: "https://mantutorial.gumroad.com/",
                        type: "GUMROAD",
                        highlight: "Downloadable resources and digital products on Gumroad."
                    },
                    {
                        name: "Amazon Kindle",
                        description: "Books by Shamir Ashraf",
                        image: "/kindle.jpg",
                        url: "https://www.amazon.in/s/ref=dp_byline_sr_ebooks_1?ie=UTF8&field-author=SHAMIR+ASHRAF&text=SHAMIR+ASHRAF&sort=relevancerank&search-alias=digital-text",
                        type: "BOOKS",
                        highlight: "eBooks authored by Shamir Ashraf on Amazon Kindle."
                    },
                    {
                        name: "RapidAPI",
                        description: "APIs by Shamir Ashraf",
                        image: "/shamiroxs-rapidapi.jpg",
                        url: "https://rapidapi.com/user/shamiroxs",
                        type: "API",
                        highlight: "Published APIs available on RapidAPI."
                    }
                ]
            },
            {
                category: "Developer & Connect",
                group: "connect",
                items: [
                    {
                        name: "GitHub",
                        description: "Explore my code and projects",
                        image: "/git-shamiroxs.jpg",
                        url: "https://github.com/shamiroxs",
                        type: "GITHUB",
                        highlight: "Open repositories, codebases, and developer projects."
                    },
                    {
                        name: "LinkedIn",
                        description: "Let's connect professionally",
                        image: "/linkedin-shamir.png",
                        url: "https://www.linkedin.com/in/shamiroxs/",
                        type: "LINKEDIN",
                        highlight: "Professional profile and career network on LinkedIn."
                    },
                    {
                        name: "Email Me",
                        description: "mantutorialofficial@gmail.com",
                        image: "/gmail.jpg",
                        url: "mailto:mantutorialofficial@gmail.com",
                        type: "CONTACT",
                        copyValue: "mantutorialofficial@gmail.com",
                        highlight: "Direct email contact for inquiries and collaborations."
                    }
                ]
            }
        ];

        const totalCreations = projects.reduce((sum, sec) => sum + sec.items.length, 0);
        const exploredSet = new Set();

        const cleanupFns = [];
        let isExiting = false;

        const style = document.createElement('style');
        style.textContent = `
            #portfolio-screen {
                --glow-x: 50%;
                --glow-y: -10%;
                --wind-boost: 1;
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

            #portfolio-screen.is-exiting {
                opacity: 0;
                transform: scale(1.035);
            }

            #portfolio-screen * {
                box-sizing: border-box;
            }

            .portfolio-ambient-canvas {
                position: fixed;
                inset: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 0;
                opacity: 0.75;
            }

            .portfolio-container {
                position: relative;
                z-index: 1;
                max-width: 1260px;
                margin: 0 auto;
                padding: 0 36px;
            }

            .portfolio-header {
                margin-bottom: 32px;
            }

            .portfolio-topbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 12px;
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

            .portfolio-discovery-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: #7aa6ff;
                box-shadow: 0 0 8px #7aa6ff;
            }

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

            .portfolio-subtitle {
                color: #9aa7be;
                font-size: clamp(14px, 2vw, 17px);
                letter-spacing: 0.4px;
                max-width: 640px;
                margin-bottom: 22px;
            }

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

            .portfolio-filters {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }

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

            .portfolio-filter-btn:hover {
                border-color: rgba(157, 187, 255, 0.5);
                color: #ffffff;
            }

            .portfolio-filter-btn.is-active {
                background: rgba(122, 166, 255, 0.22);
                border-color: rgba(157, 187, 255, 0.75);
                color: #ffffff;
            }

            .portfolio-toolbar-right {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 10px;
            }

            .portfolio-search-wrap {
                position: relative;
                display: inline-flex;
                align-items: center;
            }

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

            .portfolio-search:focus {
                width: 245px;
                border-color: rgba(157, 187, 255, 0.7);
            }

            .portfolio-search::placeholder {
                color: #7987a1;
            }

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

            .portfolio-clear-btn.is-visible {
                display: inline-flex;
            }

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

            .portfolio-speed-btn.is-active {
                background: rgba(157, 187, 255, 0.2);
                color: #ffffff;
            }

            .portfolio-section {
                margin-top: 36px;
            }

            .portfolio-section.is-hidden {
                display: none;
            }

            .portfolio-section-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-bottom: 16px;
            }

            .portfolio-section-meta {
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }

            .portfolio-status-tag {
                font-size: 10.5px;
                color: #8fa2c7;
                letter-spacing: 0.6px;
                padding: 2px 8px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.07);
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

            .portfolio-scroll {
                display: flex;
                gap: 18px;
                overflow-x: auto;
                overflow-y: hidden;
                padding: 10px 2px 16px;
                scrollbar-width: none;
                -ms-overflow-style: none;
                -webkit-overflow-scrolling: touch;
            }

            .portfolio-scroll::-webkit-scrollbar {
                display: none;
            }

            .portfolio-card {
                --tilt-x: 0deg;
                --tilt-y: 0deg;
                --spot-x: 50%;
                --spot-y: 50%;
                position: relative;
                flex: 0 0 250px;
                width: 250px;
                border-radius: 18px;
                background:
                    radial-gradient(240px circle at var(--spot-x) var(--spot-y), rgba(157, 187, 255, 0.18), transparent 65%),
                    linear-gradient(180deg, rgba(255, 255, 255, 0.065), rgba(255, 255, 255, 0.03));
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: #ffffff;
                text-decoration: none;
                transform: perspective(800px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) translateY(0);
                transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
                            border-color 0.24s ease,
                            background 0.24s ease,
                            box-shadow 0.24s ease;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
            }

            .portfolio-card.is-filtered-out {
                display: none;
            }

            .portfolio-card:hover,
            .portfolio-card:focus-visible {
                transform: perspective(800px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) translateY(-6px);
                border-color: rgba(145, 181, 255, 0.65);
                background:
                    radial-gradient(260px circle at var(--spot-x) var(--spot-y), rgba(157, 187, 255, 0.24), transparent 70%),
                    linear-gradient(180deg, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.05));
                box-shadow: 0 14px 28px rgba(0, 0, 0, 0.35);
                outline: none;
            }

            .portfolio-card--balloon {
                border-color: rgba(145, 181, 255, 0.36);
            }

            .portfolio-card--balloon:hover {
                box-shadow: 0 16px 34px rgba(79, 125, 243, 0.28);
            }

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

            .portfolio-card-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
            }

            .portfolio-card--circle .portfolio-card-top {
                justify-content: center;
            }

            .portfolio-type {
                color: #8fb2ff;
                font-size: 9.5px;
                letter-spacing: 2px;
                font-family: 'Orbitron', sans-serif;
                font-weight: 600;
            }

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
            }

            .portfolio-description {
                font-size: 12.5px;
                color: #9ea9be;
                line-height: 1.4;
                min-height: 35px;
                word-break: break-word;
            }

            .portfolio-card-footer {
                margin-top: auto;
                padding-top: 12px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }

            .portfolio-card--circle .portfolio-card-footer {
                justify-content: center;
                flex-wrap: wrap;
            }

            .portfolio-open {
                display: inline-block;
                font-size: 11px;
                font-weight: 600;
                color: #b2c9ff;
                letter-spacing: 1px;
            }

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

            .portfolio-peek-btn:hover {
                background: rgba(157, 187, 255, 0.2);
                color: #ffffff;
            }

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

            .portfolio-empty-state.is-visible {
                display: block;
            }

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

            .portfolio-modal-backdrop.is-open {
                display: flex;
            }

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

            .portfolio-modal-header {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                gap: 12px;
            }

            .portfolio-modal-title {
                font-family: 'Orbitron', sans-serif;
                font-size: 19px;
                margin: 4px 0 0;
            }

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

            .portfolio-modal-desc {
                color: #b7c3d8;
                font-size: 14px;
                line-height: 1.5;
                margin: 14px 0 8px;
            }

            .portfolio-modal-highlight {
                color: #8fb2ff;
                font-size: 13px;
                line-height: 1.45;
                margin: 0 0 18px;
            }

            .portfolio-modal-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }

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

            .portfolio-shortcut-hint {
                display: block;
                margin-top: 6px;
                font-size: 11px;
                color: #647188;
                letter-spacing: 0.5px;
            }

            @media (max-width: 768px) {
                #portfolio-screen {
                    padding: 24px 0 44px;
                }

                .portfolio-container {
                    padding: 0 18px;
                }

                .portfolio-header {
                    margin-bottom: 24px;
                }

                .portfolio-heading {
                    margin-top: 16px;
                }

                .portfolio-controls {
                    padding: 10px;
                }

                .portfolio-search,
                .portfolio-search:focus {
                    width: 100%;
                }

                .portfolio-search-wrap {
                    width: 100%;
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

        // Ambient starfield + drifting balloon easter egg
        const canvas = document.createElement('canvas');
        canvas.className = 'portfolio-ambient-canvas';
        screen.appendChild(canvas);

        const container = document.createElement('div');
        container.className = 'portfolio-container';

        container.innerHTML = `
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
                        <div class="portfolio-speed-group" role="group" aria-label="Track drift speed">
                            <button type="button" class="portfolio-speed-btn" data-speed="0.55">Calm</button>
                            <button type="button" class="portfolio-speed-btn is-active" data-speed="1">Drift</button>
                            <button type="button" class="portfolio-speed-btn" data-speed="2.1">Brisk</button>
                            <button type="button" class="portfolio-speed-btn" data-speed="0">Pause</button>
                        </div>
                    </div>
                </div>
            </header>
        `;

        // Quick-Peek Modal
        const modalBackdrop = document.createElement('div');
        modalBackdrop.className = 'portfolio-modal-backdrop';
        modalBackdrop.setAttribute('role', 'dialog');
        modalBackdrop.setAttribute('aria-modal', 'true');
        modalBackdrop.setAttribute('aria-labelledby', 'portfolio-modal-title');
        modalBackdrop.innerHTML = `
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
        screen.appendChild(modalBackdrop);

        const trackControllers = [];
        const allCardEntries = [];
        let activeGroup = 'all';
        let activeQuery = '';
        let speedMultiplier = 1;
        let lastFocusedElement = null;

        function updateDiscoveryCounter() {
            const labelEl = container.querySelector('#portfolio-discovery-text');
            if (labelEl) {
                labelEl.textContent = `Explored ${exploredSet.size} of ${totalCreations} creations`;
            }
        }

        function markExplored(key, cardEl) {
            if (!key) return;
            exploredSet.add(key);
            updateDiscoveryCounter();
            cardEl?.querySelectorAll('.portfolio-seen-badge').forEach((badge) => {
                badge.textContent = 'Explored';
                badge.hidden = false;
            });
        }

        async function exitToBalloon() {
            if (isExiting) return;
            isExiting = true;
            closeModal();
            cleanupFns.forEach((fn) => fn());
            screen.classList.add('is-exiting');
            await new Promise((r) => setTimeout(r, 650));
            screen.remove();
            style.remove();
            resolve('balloon');
        }

        function openModal(project, cardEl, triggerEl) {
            lastFocusedElement = triggerEl || document.activeElement;
            markExplored(`${project.type}:${project.name}`, cardEl);

            modalBackdrop.querySelector('#portfolio-modal-type').textContent = project.type;
            modalBackdrop.querySelector('#portfolio-modal-title').textContent = project.name;
            modalBackdrop.querySelector('#portfolio-modal-desc').textContent = project.description;
            modalBackdrop.querySelector('#portfolio-modal-highlight').textContent =
                project.highlight || 'Explore this creation from Shamir Ashraf.';

            const actionsEl = modalBackdrop.querySelector('#portfolio-modal-actions');
            actionsEl.innerHTML = '';

            if (project.enter) {
                const enterBtn = document.createElement('button');
                enterBtn.type = 'button';
                enterBtn.className = 'portfolio-action-primary';
                enterBtn.textContent = 'Enter 3D Experience ↗';
                enterBtn.addEventListener('click', () => exitToBalloon());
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

            modalBackdrop.classList.add('is-open');
            modalBackdrop.querySelector('#portfolio-modal-close')?.focus();
        }

        function closeModal() {
            if (!modalBackdrop.classList.contains('is-open')) return;
            modalBackdrop.classList.remove('is-open');
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
                lastFocusedElement = null;
            }
        }

        modalBackdrop.querySelector('#portfolio-modal-close')?.addEventListener('click', closeModal);
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });

        function applyFilters() {
            const q = activeQuery.trim().toLowerCase();
            let visibleSections = 0;

            trackControllers.forEach(({ sectionEl, scrollEl, group, cards, statusEl }) => {
                const groupMatches = activeGroup === 'all' || activeGroup === group;
                let visibleInSection = 0;

                cards.forEach(({ el, project, isClone }) => {
                    const textMatch =
                        !q ||
                        project.name.toLowerCase().includes(q) ||
                        project.description.toLowerCase().includes(q) ||
                        project.type.toLowerCase().includes(q);

                    const showCard = groupMatches && textMatch && (!q || !isClone);
                    el.classList.toggle('is-filtered-out', !showCard);
                    if (!isClone && showCard) visibleInSection += 1;
                });

                const showSection = groupMatches && visibleInSection > 0;
                sectionEl.classList.toggle('is-hidden', !showSection);
                if (showSection) visibleSections += 1;

                if (statusEl) {
                    statusEl.textContent = q
                        ? `${visibleInSection} match${visibleInSection === 1 ? '' : 'es'}`
                        : `${cards.filter((c) => !c.isClone).length} items`;
                }

                scrollEl.scrollLeft = 0;
                scrollEl._syncScroll?.();
            });

            emptyState.classList.toggle('is-visible', visibleSections === 0);
        }

        function attachCardTilt(cardEl) {
            const onMove = (e) => {
                const rect = cardEl.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const nx = (e.clientX - rect.left) / rect.width;
                const ny = (e.clientY - rect.top) / rect.height;
                const tiltY = ((nx - 0.5) * 7).toFixed(2);
                const tiltX = ((0.5 - ny) * 7).toFixed(2);
                cardEl.style.setProperty('--tilt-x', `${tiltX}deg`);
                cardEl.style.setProperty('--tilt-y', `${tiltY}deg`);
                cardEl.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`);
                cardEl.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`);
            };

            const resetTilt = () => {
                cardEl.style.setProperty('--tilt-x', '0deg');
                cardEl.style.setProperty('--tilt-y', '0deg');
                cardEl.style.setProperty('--spot-x', '50%');
                cardEl.style.setProperty('--spot-y', '50%');
            };

            cardEl.addEventListener('pointermove', onMove);
            cardEl.addEventListener('pointerleave', resetTilt);
        }

        function createCardElement(project, isCircle) {
            const card = document.createElement('a');
            const isBalloon = Boolean(project.enter);
            const exploreKey = `${project.type}:${project.name}`;

            card.className = `portfolio-card ${isCircle ? 'portfolio-card--circle' : 'portfolio-card--rect'} ${
                isBalloon ? 'portfolio-card--balloon' : ''
            }`;

            if (isBalloon) {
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
                    <div class="portfolio-card-top">
                        <span class="portfolio-type">${project.type}</span>
                        <span class="portfolio-seen-badge" hidden>Explored</span>
                    </div>
                    <div class="portfolio-card-title">${project.name}</div>
                    <div class="portfolio-description">${project.description}</div>
                    <div class="portfolio-card-footer">
                        <span class="portfolio-open">
                            ${isBalloon ? 'ENTER EXPERIENCE ↗' : 'EXPLORE ↗'}
                        </span>
                        <button type="button" class="portfolio-peek-btn" aria-label="Quick info for ${project.name}">
                            Info
                        </button>
                    </div>
                </div>
            `;

            card.addEventListener('click', (event) => {
                if (event.target.closest('.portfolio-peek-btn')) {
                    event.preventDefault();
                    event.stopPropagation();
                    openModal(project, card, event.target.closest('.portfolio-peek-btn'));
                    return;
                }

                markExplored(exploreKey, card);

                if (isBalloon) {
                    event.preventDefault();
                    exitToBalloon();
                }
            });

            if (isBalloon) {
                card.addEventListener('pointerenter', () => {
                    screen.style.setProperty('--wind-boost', '2.1');
                });
                card.addEventListener('pointerleave', () => {
                    screen.style.setProperty('--wind-boost', '1');
                });
            }

            attachCardTilt(card);
            return card;
        }

        function setupAnimatedScroll(scrollEl, baseEntries, direction = 1, baseSpeedPxPerSec = 26) {
            const prefersReducedMotion =
                window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (baseEntries.length === 0) return;

            const minTargetWidth = Math.max(window.innerWidth * 2.4, 2400);
            let safetyCounter = 0;

            while (scrollEl.scrollWidth < minTargetWidth && safetyCounter < 12) {
                baseEntries.forEach(({ el, project }) => {
                    const clone = el.cloneNode(true);
                    clone.setAttribute('aria-hidden', 'true');
                    clone.addEventListener('click', (e) => {
                        if (e.target.closest('.portfolio-peek-btn')) {
                            e.preventDefault();
                            e.stopPropagation();
                            openModal(project, el, e.target.closest('.portfolio-peek-btn'));
                            return;
                        }
                        markExplored(`${project.type}:${project.name}`, el);
                        if (project.enter) {
                            e.preventDefault();
                            exitToBalloon();
                        }
                    });
                    if (project.enter) {
                        clone.addEventListener('pointerenter', () => {
                            screen.style.setProperty('--wind-boost', '2.1');
                        });
                        clone.addEventListener('pointerleave', () => {
                            screen.style.setProperty('--wind-boost', '1');
                        });
                    }
                    attachCardTilt(clone);
                    scrollEl.appendChild(clone);
                    allCardEntries.push({ el: clone, project, isClone: true });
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
            const syncScroll = () => {
                exactScroll = scrollEl.scrollLeft;
                lastTime = null;
            };

            scrollEl._pauseAutoScroll = pause;
            scrollEl._resumeAutoScroll = resume;
            scrollEl._syncScroll = syncScroll;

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
                const effectiveSpeed = baseSpeedPxPerSec * speedMultiplier;

                if (!isPaused && effectiveSpeed > 0 && loopSpan > 0 && !activeQuery.trim()) {
                    if (Math.abs(scrollEl.scrollLeft - exactScroll) > 3) {
                        exactScroll = scrollEl.scrollLeft;
                    }

                    exactScroll += direction * effectiveSpeed * dt;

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

            const titleWrap = document.createElement('div');
            titleWrap.className = 'portfolio-section-meta';

            const heading = document.createElement('h2');
            heading.className = 'portfolio-section-title';
            heading.textContent = section.category;

            const statusEl = document.createElement('span');
            statusEl.className = 'portfolio-status-tag';
            statusEl.textContent = `${section.items.length} items`;

            titleWrap.appendChild(heading);
            titleWrap.appendChild(statusEl);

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

            header.appendChild(titleWrap);
            header.appendChild(navGroup);

            const scroll = document.createElement('div');
            scroll.className = 'portfolio-scroll';

            const baseEntries = section.items.map((project) => {
                const el = createCardElement(project, isCircle);
                scroll.appendChild(el);
                const entry = { el, project, isClone: false };
                allCardEntries.push(entry);
                return entry;
            });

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
            setupAnimatedScroll(scroll, baseEntries, dir, 26);

            const sectionCards = allCardEntries.filter((c) =>
                section.items.some((p) => p.name === c.project.name && p.type === c.project.type)
            );
            trackControllers.push({
                sectionEl: sectionElement,
                scrollEl: scroll,
                group: section.group,
                cards: sectionCards,
                statusEl
            });
        });

        // Empty state for filter/search
        const emptyState = document.createElement('div');
        emptyState.className = 'portfolio-empty-state';
        emptyState.innerHTML = `
            <div>No matching creations found for your current filter or search.</div>
            <button type="button" class="portfolio-reset-btn" id="portfolio-reset-all">Reset Filters</button>
        `;
        container.appendChild(emptyState);

        emptyState.querySelector('#portfolio-reset-all')?.addEventListener('click', () => {
            activeGroup = 'all';
            activeQuery = '';
            const searchInput = container.querySelector('#portfolio-search-input');
            const clearBtn = container.querySelector('#portfolio-clear-search');
            if (searchInput) searchInput.value = '';
            clearBtn?.classList.remove('is-visible');
            container.querySelectorAll('.portfolio-filter-btn').forEach((btn) => {
                btn.classList.toggle('is-active', btn.dataset.group === 'all');
            });
            applyFilters();
        });

        // Filter & search bindings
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
                speedMultiplier = Number(btn.dataset.speed ?? 1);
                container.querySelectorAll('.portfolio-speed-btn').forEach((b) => {
                    b.classList.toggle('is-active', b === btn);
                });
            });
        });

        // Pointer ambient glow
        const handleScreenPointerMove = (e) => {
            const x = ((e.clientX / window.innerWidth) * 100).toFixed(1);
            const y = ((e.clientY / window.innerHeight) * 100).toFixed(1);
            screen.style.setProperty('--glow-x', `${x}%`);
            screen.style.setProperty('--glow-y', `${y}%`);
        };
        screen.addEventListener('pointermove', handleScreenPointerMove, { passive: true });
        cleanupFns.push(() => screen.removeEventListener('pointermove', handleScreenPointerMove));

        // Keyboard shortcuts (/ for search, Esc to close modal or clear search)
        const handleKeyDown = (e) => {
            if (isExiting) return;
            if (e.key === 'Escape') {
                if (modalBackdrop.classList.contains('is-open')) {
                    closeModal();
                } else if (document.activeElement === searchInput && activeQuery) {
                    searchInput.value = '';
                    activeQuery = '';
                    clearSearchBtn?.classList.remove('is-visible');
                    applyFilters();
                }
            } else if (
                e.key === '/' &&
                !modalBackdrop.classList.contains('is-open') &&
                document.activeElement !== searchInput &&
                !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')
            ) {
                e.preventDefault();
                searchInput?.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        cleanupFns.push(() => document.removeEventListener('keydown', handleKeyDown));

        // Ambient starfield + drifting balloon silhouette
        const ctx = canvas.getContext('2d');
        let ambientRaf = null;
        const stars = [];
        const balloonMote = {
            xRatio: 0.82,
            yRatio: 0.24,
            phase: 0
        };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            if (stars.length === 0) {
                const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 22000));
                for (let i = 0; i < count; i += 1) {
                    stars.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        r: 0.6 + Math.random() * 1.4,
                        vx: -(0.12 + Math.random() * 0.28),
                        vy: (Math.random() - 0.5) * 0.1,
                        alpha: 0.2 + Math.random() * 0.45
                    });
                }
            }
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        cleanupFns.push(() => window.removeEventListener('resize', resizeCanvas));

        const prefersReduced =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (ctx && !prefersReduced) {
            let prevT = null;
            const renderAmbient = (t) => {
                if (isExiting) return;
                if (prevT === null) prevT = t;
                const dt = Math.min((t - prevT) / 1000, 0.1);
                prevT = t;

                const boost = Number(getComputedStyle(screen).getPropertyValue('--wind-boost')) || 1;
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                stars.forEach((s) => {
                    s.x += s.vx * boost * (dt * 60);
                    s.y += s.vy * (dt * 60);
                    if (s.x < -4) s.x = canvas.width + 4;
                    if (s.y < -4) s.y = canvas.height + 4;
                    if (s.y > canvas.height + 4) s.y = -4;

                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(182, 206, 255, ${s.alpha})`;
                    ctx.fill();
                });

                // Subtle drifting balloon silhouette
                balloonMote.phase += dt * 1.1 * boost;
                balloonMote.xRatio -= dt * 0.006 * boost;
                if (balloonMote.xRatio < -0.06) balloonMote.xRatio = 1.06;

                const bx = balloonMote.xRatio * canvas.width;
                const by = balloonMote.yRatio * canvas.height + Math.sin(balloonMote.phase) * 10;

                ctx.save();
                ctx.translate(bx, by);
                ctx.fillStyle = 'rgba(157, 187, 255, 0.14)';
                ctx.beginPath();
                ctx.ellipse(0, 0, 11, 14, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(-3, 17, 6, 4);
                ctx.strokeStyle = 'rgba(157, 187, 255, 0.12)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(0, 14);
                ctx.lineTo(0, 17);
                ctx.stroke();
                ctx.restore();

                ambientRaf = requestAnimationFrame(renderAmbient);
            };
            ambientRaf = requestAnimationFrame(renderAmbient);
            cleanupFns.push(() => {
                if (ambientRaf) cancelAnimationFrame(ambientRaf);
            });
        }

        const footer = document.createElement('footer');
        footer.className = 'portfolio-footer';
        footer.innerHTML = `
            MADE WITH CURIOSITY &amp; CREATIVITY
            <br>
            © ${new Date().getFullYear()} SHAMIR ASHRAF
            <span class="portfolio-shortcut-hint">Tip: Press / to search · Esc to close preview · Click Info for quick details</span>
        `;

        container.appendChild(footer);
        screen.appendChild(container);
        document.body.appendChild(screen);
    });
}
