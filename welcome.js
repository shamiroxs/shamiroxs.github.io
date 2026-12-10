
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

        // Styles
        const style = document.createElement('style');

        style.textContent = `
            #portfolio-screen {
                position: fixed;
                inset: 0;
                z-index: 99999;
                overflow-y: auto;
                overflow-x: hidden;
                background:
                    radial-gradient(ellipse at top, #17233b 0%, transparent 55%),
                    #080b12;
                color: white;
                font-family: 'Baloo 2', sans-serif;
                opacity: 1;
                transition: opacity 0.7s ease;
                padding: 35px 0 50px;
                box-sizing: border-box;
            }

            #portfolio-screen * {
                box-sizing: border-box;
            }

            .portfolio-container {
                max-width: 1250px;
                margin: auto;
                padding: 0 35px;
            }

            .portfolio-header {
                margin-bottom: 42px;
            }

            .portfolio-logo {
                font-family: 'Orbitron', sans-serif;
                font-size: 15px;
                letter-spacing: 4px;
                color: #9dbbff;
                font-weight: 700;
            }

            .portfolio-heading {
                font-family: 'Orbitron', sans-serif;
                font-size: clamp(28px, 5vw, 48px);
                margin: 35px 0 10px;
                line-height: 1.3;
                background: linear-gradient(
                    90deg,
                    #ffffff,
                    #9bbcff,
                    #ffffff
                );
                background-clip: text;
                -webkit-background-clip: text;
                color: transparent;
            }

            .portfolio-subtitle {
                color: #929db1;
                font-size: 16px;
                letter-spacing: 1px;
            }

            .portfolio-section {
                margin-top: 38px;
            }

            .portfolio-section-title {
                font-family: 'Orbitron', sans-serif;
                font-size: 15px;
                letter-spacing: 2px;
                margin-bottom: 17px;
                color: #dce6fa;
            }

            .portfolio-scroll {
                display: flex;
                gap: 18px;
                overflow-x: auto;
                overflow-y: hidden;
                padding: 5px 3px 20px;
                scroll-behavior: smooth;
                scroll-snap-type: x mandatory;
                scrollbar-width: thin;
                scrollbar-color: #42506a transparent;
                -webkit-overflow-scrolling: touch;
            }

            .portfolio-scroll::-webkit-scrollbar {
                height: 5px;
            }

            .portfolio-scroll::-webkit-scrollbar-thumb {
                background: #42506a;
                border-radius: 10px;
            }

            .portfolio-card {
                flex: 0 0 245px;
                width: 245px;
                overflow: hidden;
                border-radius: 15px;
                background: rgba(255,255,255,0.055);
                border: 1px solid rgba(255,255,255,0.09);
                color: white;
                text-decoration: none;
                scroll-snap-align: start;
                transition: transform 0.3s ease,
                            border-color 0.3s ease,
                            background 0.3s ease;
                cursor: pointer;
                display: block;
            }

            .portfolio-card:hover {
                transform: translateY(-7px);
                border-color: rgba(137,174,255,0.65);
                background: rgba(255,255,255,0.10);
            }

            .portfolio-image {
                width: 100%;
                height: 145px;
                object-fit: cover;
                display: block;
                background: #171e2d;
            }

            .portfolio-no-image {
                height: 145px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 35px;
                background: linear-gradient(135deg,#192d4a,#10131e);
            }

            .portfolio-card-content {
                padding: 14px 15px 17px;
            }

            .portfolio-type {
                color: #88adff;
                font-size: 9px;
                letter-spacing: 2px;
                font-family: 'Orbitron', sans-serif;
            }

            .portfolio-card-title {
                font-size: 17px;
                font-weight: bold;
                margin: 7px 0 3px;
                line-height: 1.4;
            }

            .portfolio-description {
                font-size: 12px;
                color: #9ba7bb;
                min-height: 20px;
            }

            .portfolio-open {
                display: block;
                margin-top: 13px;
                font-size: 11px;
                color: #a7c1ff;
                letter-spacing: 1px;
            }

            .portfolio-footer {
                margin-top: 55px;
                text-align: center;
                border-top: 1px solid rgba(255,255,255,0.1);
                padding-top: 25px;
                color: #7c899e;
                font-size: 12px;
                letter-spacing: 1px;
            }

            @media (max-width: 600px) {
                #portfolio-screen {
                    padding-top: 25px;
                }

                .portfolio-container {
                    padding: 0 18px;
                }

                .portfolio-header {
                    margin-bottom: 30px;
                }

                .portfolio-heading {
                    margin-top: 25px;
                }

                .portfolio-card {
                    flex-basis: 205px;
                    width: 205px;
                }

                .portfolio-image,
                .portfolio-no-image {
                    height: 125px;
                }

                .portfolio-section {
                    margin-top: 30px;
                }
            }
        `;

        document.head.appendChild(style);

        // Main portfolio element
        const screen = document.createElement('div');
        screen.id = 'portfolio-screen';

        const container = document.createElement('div');
        container.className = 'portfolio-container';

        container.innerHTML = `
            <header class="portfolio-header">
                <div class="portfolio-logo">SHAMIR ASHRAF</div>

                <h1 class="portfolio-heading">
                    Explore. Discover. Experience.
                </h1>

                <div class="portfolio-subtitle">
                    A collection of things I've built, created and explored.
                </div>
            </header>
        `;

        // Generate project categories
        projects.forEach((section, index) => {

            const sectionElement = document.createElement('section');
            sectionElement.className = 'portfolio-section';

            const heading = document.createElement('h2');
            heading.className = 'portfolio-section-title';
            heading.textContent = section.category;

            const scroll = document.createElement('div');
            scroll.className = 'portfolio-scroll';

            section.items.forEach(project => {

                const card = document.createElement('a');

                card.className = 'portfolio-card';

                if (project.enter) {
                    card.href = '#enter';
                    card.setAttribute('aria-label', "Enter Shamir's Balloon");
                } else {
                    card.href = project.url;
                    card.target = project.url.startsWith('mailto:')
                        ? '_self'
                        : '_blank';
                    card.rel = 'noopener noreferrer';
                }

                let imageHTML = project.image
                    ? `<img
                        class="portfolio-image"
                        src="${project.image}"
                        alt="${project.name}"
                        loading="lazy"
                        onerror="this.style.display='none'"
                    >`
                    : `<div class="portfolio-no-image">✉</div>`;

                card.innerHTML = `
                    ${imageHTML}

                    <div class="portfolio-card-content">
                        <div class="portfolio-type">
                            ${project.type}
                        </div>

                        <div class="portfolio-card-title">
                            ${project.name}
                        </div>

                        <div class="portfolio-description">
                            ${project.description}
                        </div>

                        <div class="portfolio-open">
                            ${project.enter ? 'ENTER EXPERIENCE ↗' : 'EXPLORE ↗'}
                        </div>
                    </div>
                `;

                if (project.enter) {
                    card.addEventListener('click', async (event) => {
                        event.preventDefault();

                        screen.style.opacity = '0';

                        await new Promise(resolve =>
                            setTimeout(resolve, 700)
                        );

                        screen.remove();
                        style.remove();

                        resolve('balloon');
                    });
                }

                scroll.appendChild(card);
            });

            sectionElement.appendChild(heading);
            sectionElement.appendChild(scroll);

            container.appendChild(sectionElement);
        });

        // Footer
        const footer = document.createElement('footer');
        footer.className = 'portfolio-footer';
        footer.innerHTML = `
            MADE WITH CURIOSITY & CREATIVITY
            <br><br>
            © ${new Date().getFullYear()} SHAMIR ASHRAF
        `;

        container.appendChild(footer);
        screen.appendChild(container);
        document.body.appendChild(screen);
    });
}
