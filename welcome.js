import * as THREE from 'three';

/* ==========================================================================
   Helpers
   ========================================================================== */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const MIN_SLOTS = 6;     // a ring always has at least this many slots (short lists repeat)
const RING_GAP = 36;     // px between cards on the ring
const AUTO_DEG_PER_SEC = 7;
const getCardWidth = () => (window.innerWidth <= 768 ? 205 : 250);

function radialTexture(stops, size = 128) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([o, col]) => grad.addColorStop(o, col));
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
}

/* ==========================================================================
   OPTION 1: Three.js backdrop (depth-layered stars, nebula, 3D balloon)
   shared = { wind, speed, mx, my, scroll } is written by the UI, read here.
   ========================================================================== */

function createBackdrop(canvas, shared, { reduced, lowPower }) {
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: !lowPower,
            powerPreference: 'high-performance'
        });
    } catch {
        return null; // no WebGL: the CSS gradient background remains
    }

    const pr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.75);
    renderer.setPixelRatio(pr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
    camera.position.set(0, 0, 12);

    // ---- Stars: three shells at different depths, each parallaxes differently
    const dot = radialTexture([[0, 'rgba(255,255,255,1)'], [0.4, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']], 64);
    const tints = [new THREE.Color(0xb6ceff), new THREE.Color(0xffffff), new THREE.Color(0xc9b8ff)];
    const density = lowPower ? 0.5 : 1;

    const makeLayer = (count, rMin, rMax, size, opacity, parallax) => {
        count = Math.floor(count * density);
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        for (let i = 0; i < count; i += 1) {
            const u = Math.random() * 2 - 1;
            const th = Math.random() * Math.PI * 2;
            const r = rMin + Math.random() * (rMax - rMin);
            const s = Math.sqrt(1 - u * u);
            pos.set([r * s * Math.cos(th), r * u, r * s * Math.sin(th)], i * 3);
            const c = tints[(Math.random() * tints.length) | 0];
            col.set([c.r, c.g, c.b], i * 3);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const mat = new THREE.PointsMaterial({
            size: size * pr,
            sizeAttenuation: false,
            map: dot,
            vertexColors: true,
            transparent: true,
            opacity,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            fog: false
        });
        const pts = new THREE.Points(geo, mat);
        pts.userData = { parallax, baseOpacity: opacity, twinkle: Math.random() * 6 };
        scene.add(pts);
        return pts;
    };

    const layers = [
        makeLayer(2200, 90, 140, 1.6, 0.7, 0.4),
        makeLayer(1100, 50, 85, 2.4, 0.8, 0.8),
        makeLayer(450, 25, 45, 3.4, 0.85, 1.4)
    ];

    // ---- Nebula: big additive gradient sprites far behind everything
    const nebulaDefs = [
        { col: 'rgba(79,125,243,0.55)', x: -26, y: 8, z: -70, s: 95, o: 0.32 },
        { col: 'rgba(124,92,255,0.5)', x: 30, y: -10, z: -80, s: 110, o: 0.28 },
        { col: 'rgba(50,180,210,0.4)', x: 4, y: 22, z: -90, s: 90, o: 0.18 },
        { col: 'rgba(157,187,255,0.4)', x: -10, y: -26, z: -60, s: 70, o: 0.18 }
    ];
    const nebulas = nebulaDefs.map((d) => {
        const mat = new THREE.SpriteMaterial({
            map: radialTexture([[0, d.col], [1, 'rgba(0,0,0,0)']], 256),
            transparent: true,
            opacity: d.o,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            fog: false
        });
        const sp = new THREE.Sprite(mat);
        sp.position.set(d.x, d.y, d.z);
        sp.scale.set(d.s, d.s, 1);
        sp.userData = { bx: d.x, by: d.y, phase: Math.random() * 6 };
        scene.add(sp);
        return sp;
    });

    // ---- Balloon
    scene.add(new THREE.HemisphereLight(0xcfdcff, 0x1a2140, 1.15));
    const sun = new THREE.DirectionalLight(0xbcd0ff, 2.2);
    sun.position.set(5, 8, 6);
    scene.add(sun);

    const balloon = new THREE.Group();
    const R = 1.5;
    const envGeo = new THREE.SphereGeometry(R, 48, 32);
    {
        const p = envGeo.attributes.position;
        for (let i = 0; i < p.count; i += 1) {
            let x = p.getX(i);
            let y = p.getY(i);
            let z = p.getZ(i);
            if (y < 0) {
                const k = 1 - 0.62 * Math.pow(-y / R, 1.6);
                x *= k;
                z *= k;
                y *= 1.05;
            } else {
                y *= 1.12;
            }
            p.setXYZ(i, x, y, z);
        }
        envGeo.computeVertexNormals();
    }
    const envFlat = envGeo.toNonIndexed();
    {
        const p = envFlat.attributes.position;
        const palette = [new THREE.Color(0x4f7df3), new THREE.Color(0xf4f7ff), new THREE.Color(0x7c5cff), new THREE.Color(0xf4f7ff)];
        const colors = new Float32Array(p.count * 3);
        for (let i = 0; i < p.count; i += 3) {
            const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
            const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
            const band = Math.floor(((Math.atan2(cz, cx) + Math.PI) / (Math.PI * 2)) * 16) % palette.length;
            const c = palette[band];
            for (let v = 0; v < 3; v += 1) colors.set([c.r, c.g, c.b], (i + v) * 3);
        }
        envFlat.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
    envGeo.dispose();
    balloon.add(new THREE.Mesh(envFlat, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, metalness: 0.05 })));

    const basket = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.38, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.9 })
    );
    basket.position.y = -2.6;
    balloon.add(basket);

    const ropePts = [];
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => {
        ropePts.push(new THREE.Vector3(sx * 0.25, -2.42, sz * 0.25), new THREE.Vector3(sx * 0.52, -1.55, sz * 0.52));
    });
    balloon.add(new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(ropePts),
        new THREE.LineBasicMaterial({ color: 0xc9b69a, transparent: true, opacity: 0.8 })
    ));

    const flame = new THREE.Sprite(new THREE.SpriteMaterial({
        map: radialTexture([[0, 'rgba(255,230,160,1)'], [0.35, 'rgba(255,150,60,0.7)'], [1, 'rgba(255,100,20,0)']], 64),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    }));
    flame.position.set(0, -1.9, 0);
    flame.scale.set(0.9, 0.9, 1);
    balloon.add(flame);

    const BALLOON_Z = -8;
    balloon.position.z = BALLOON_Z;
    balloon.scale.setScalar(0.9);
    scene.add(balloon);

    // ---- State
    let t = 0;
    let wind = 1;
    let mx = 0;
    let my = 0;
    let bx = 0;
    let bound = 20;
    let bscale = 0.9;

    const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * (camera.position.z - BALLOON_Z) * camera.aspect;
        bound = halfW + 4;
        if (!bx) bx = reduced ? halfW * 0.6 : halfW * 0.8;
        if (reduced) draw();
    };

    function draw() {
        balloon.position.x = bx;
        balloon.position.y = 4;
        renderer.render(scene, camera);
    }

    function update(dt) {
        if (reduced) return;
        t += dt;
        const k = Math.min(1, dt * 3);
        wind += (shared.wind - wind) * k;
        mx += (shared.mx - mx) * k;
        my += (shared.my - my) * k;

        camera.position.x = mx * 1.1;
        camera.position.y = my * 0.7 - shared.scroll * 0.004;

        layers.forEach((l, i) => {
            const par = l.userData.parallax;
            l.rotation.y += dt * 0.004 * par * wind * shared.speed;
            l.rotation.x = shared.scroll * 0.00035 * par + my * 0.02 * par;
            l.rotation.z = mx * 0.015 * par;
            l.material.opacity = l.userData.baseOpacity * (0.88 + 0.12 * Math.sin(t * 0.6 + l.userData.twinkle + i));
        });

        nebulas.forEach((n) => {
            n.position.x = n.userData.bx - mx * 2 + Math.sin(t * 0.05 + n.userData.phase) * 3;
            n.position.y = n.userData.by - my * 1.5 + Math.cos(t * 0.04 + n.userData.phase) * 2;
        });

        bx -= dt * 0.65 * wind * shared.speed;
        if (bx < -bound) bx = bound;
        const targetScale = wind > 1.5 ? 1.05 : 0.9;
        bscale += (targetScale - bscale) * k;
        balloon.scale.setScalar(bscale);
        balloon.position.set(bx, 4 + Math.sin(t * 0.9) * 0.35, BALLOON_Z);
        balloon.rotation.z = Math.sin(t * 0.7) * 0.05 - mx * 0.08 - (wind - 1) * 0.06;
        balloon.rotation.y = t * 0.12;
        const fl = 0.85 + Math.sin(t * 17) * 0.08 + Math.sin(t * 29) * 0.05;
        flame.scale.set(fl, fl * 1.1, 1);

        renderer.render(scene, camera);
    }

    window.addEventListener('resize', resize);
    resize();
    if (reduced) draw();

    return {
        update,
        dispose() {
            window.removeEventListener('resize', resize);
            scene.traverse((o) => {
                o.geometry?.dispose?.();
                const m = o.material;
                if (m) (Array.isArray(m) ? m : [m]).forEach((mm) => { mm.map?.dispose?.(); mm.dispose(); });
            });
            dot.dispose();
            renderer.dispose();
            renderer.forceContextLoss?.();
        }
    };
}

/* ==========================================================================
   Welcome screen
   ========================================================================== */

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

        const prefersReduced =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lowPower =
            (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
            (navigator.deviceMemory && navigator.deviceMemory <= 4);

        // Shared live state: UI writes, the 3D backdrop and rings read.
        const shared = { wind: 1, speed: 1, mx: 0, my: 0, scroll: 0 };

        const style = document.createElement('style');
        style.textContent = `
            #portfolio-screen {
                --glow-x: 50%;
                --glow-y: -10%;
                --gyro-x: 0deg;
                --gyro-y: 0deg;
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
            #portfolio-screen.is-exiting { opacity: 0; transform: scale(1.035); }
            #portfolio-screen * { box-sizing: border-box; }

            .portfolio-ambient-canvas {
                position: fixed;
                inset: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 0;
            }

            .portfolio-container {
                position: relative;
                z-index: 1;
                max-width: 1260px;
                margin: 0 auto;
                padding: 0 36px;
            }

            .portfolio-header { margin-bottom: 32px; }
            .portfolio-topbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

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
            .portfolio-discovery-dot { width: 7px; height: 7px; border-radius: 50%; background: #7aa6ff; box-shadow: 0 0 8px #7aa6ff; }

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
            .portfolio-subtitle { color: #9aa7be; font-size: clamp(14px, 2vw, 17px); letter-spacing: 0.4px; max-width: 640px; margin-bottom: 22px; }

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
            .portfolio-filters { display: flex; flex-wrap: wrap; gap: 8px; }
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
            .portfolio-filter-btn:hover { border-color: rgba(157, 187, 255, 0.5); color: #ffffff; }
            .portfolio-filter-btn.is-active { background: rgba(122, 166, 255, 0.22); border-color: rgba(157, 187, 255, 0.75); color: #ffffff; }

            .portfolio-toolbar-right { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
            .portfolio-search-wrap { position: relative; display: inline-flex; align-items: center; }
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
            .portfolio-search:focus { width: 245px; border-color: rgba(157, 187, 255, 0.7); }
            .portfolio-search::placeholder { color: #7987a1; }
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
            .portfolio-clear-btn.is-visible { display: inline-flex; }

            .portfolio-speed-group {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 3px;
                border-radius: 999px;
                background: rgba(7, 10, 17, 0.65);
                border: 1px solid rgba(255, 255, 255, 0.08);
            }
            .portfolio-speed-btn,
            .portfolio-view-btn {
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
            .portfolio-speed-btn.is-active,
            .portfolio-view-btn.is-active { background: rgba(157, 187, 255, 0.2); color: #ffffff; }

            .portfolio-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 40px 28px;
                margin-top: 36px;
            }
            .portfolio-section { min-width: 0; }
            .portfolio-section.is-wide { grid-column: 1 / -1; }
            .portfolio-section.is-hidden { display: none; }
            @media (max-width: 980px) {
                .portfolio-grid { grid-template-columns: minmax(0, 1fr); }
                .portfolio-section.is-wide { grid-column: auto; }
            }
            .portfolio-section-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
            .portfolio-section-meta { display: inline-flex; align-items: center; gap: 10px; }
            .portfolio-status-tag {
                font-size: 10.5px;
                color: #8fa2c7;
                letter-spacing: 0.6px;
                padding: 2px 8px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.07);
            }
            .portfolio-nav-group { display: inline-flex; gap: 8px; }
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
            .portfolio-nav-btn:hover { background: rgba(157, 187, 255, 0.16); border-color: rgba(157, 187, 255, 0.6); transform: translateY(-1px); }
            .portfolio-nav-btn:active { transform: scale(0.95); }
            .portfolio-section-title { font-family: 'Orbitron', sans-serif; font-size: 14px; letter-spacing: 2px; margin: 0; color: #e1e9fc; text-transform: uppercase; }

            /* ---------- OPTION 3: 3D ring gallery ---------- */
            .portfolio-ring-stage {
                position: relative;
                height: 370px;
                perspective: 1300px;
                perspective-origin: 50% 40%;
                touch-action: pan-y;
                cursor: grab;
                user-select: none;
                -webkit-user-select: none;
            }
            .portfolio-ring-stage.is-dragging { cursor: grabbing; }
            .portfolio-ring { position: absolute; inset: 0; transform-style: preserve-3d; }
            .portfolio-ring-slot { position: absolute; top: 14px; left: 50%; transform-style: preserve-3d; }
            .portfolio-ring-slot, .portfolio-ring-slot * { backface-visibility: hidden; -webkit-backface-visibility: hidden; }

            /* Search results: a flat, wrapping row instead of a ring */
            .portfolio-ring-stage.is-flat { height: auto; cursor: default; touch-action: auto; padding: 14px 0 6px; }
            .portfolio-ring-stage.is-flat .portfolio-ring { position: relative; display: flex; flex-wrap: wrap; gap: 18px; transform: none !important; }
            .portfolio-ring-stage.is-flat .portfolio-ring-slot { position: relative; top: 0; left: 0; margin-left: 0 !important; transform: none !important; }

            /* ---------- Vertical drum: one row per category ---------- */
            .is-gone { display: none !important; }
            .portfolio-drum-wrap { position: relative; margin-top: 36px; }
            .portfolio-drum-stage {
                position: relative;
                height: 640px;
                perspective: 1700px;
                perspective-origin: 50% 50%;
                overflow: hidden;
                touch-action: pan-x;
                cursor: grab;
                user-select: none;
                -webkit-user-select: none;
                -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 13%, #000 87%, transparent 100%);
                mask-image: linear-gradient(to bottom, transparent 0, #000 13%, #000 87%, transparent 100%);
            }
            .portfolio-drum-stage.is-dragging { cursor: grabbing; }
            .portfolio-drum { position: absolute; inset: 0; transform-style: preserve-3d; }
            .portfolio-drum-row {
                position: absolute;
                left: 0;
                right: 0;
                top: 50%;
                height: 384px;
                margin-top: -192px;
                padding: 12px 22px 0 22px;
                border-radius: 22px;
                background: linear-gradient(180deg, rgba(20, 28, 46, 0.55), rgba(12, 18, 30, 0.4));
                border: 1px solid rgba(157, 187, 255, 0.12);
                transform-style: preserve-3d;
            }
            .portfolio-drum-row .portfolio-ring-stage:not(.is-flat) { height: 322px; }
            .portfolio-drum-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
            .portfolio-drum-strip { display: flex; justify-content: center; align-items: flex-start; gap: 16px; transform-style: preserve-3d; }
            .portfolio-drum-slot { position: relative; flex: 0 0 auto; transform-style: preserve-3d; }
            .portfolio-drum-row, .portfolio-drum-row * { backface-visibility: hidden; -webkit-backface-visibility: hidden; }

            /* Fewer than 5 rows (filters/search): plain stacked rows, no drum */
            .portfolio-drum-stage.is-flat {
                height: auto;
                overflow: visible;
                cursor: default;
                touch-action: auto;
                -webkit-mask-image: none;
                mask-image: none;
            }
            .portfolio-drum-stage.is-flat .portfolio-drum { position: relative; display: flex; flex-direction: column; gap: 24px; }
            .portfolio-drum-stage.is-flat .portfolio-drum-row { position: relative; top: 0; margin-top: 0; height: auto; padding-bottom: 18px; transform: none !important; }
            .portfolio-drum-stage.is-flat .portfolio-drum-strip { flex-wrap: wrap; justify-content: flex-start; }

            .portfolio-drum-nav {
                position: absolute;
                right: 6px;
                top: 50%;
                transform: translateY(-50%);
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 10px;
                z-index: 3;
            }
            .portfolio-drum-btn {
                position: relative;
                width: 28px;
                height: 28px;
                padding: 0;
                border-radius: 50%;
                border: 1px solid rgba(157, 187, 255, 0.25);
                background: rgba(255, 255, 255, 0.06);
                color: #dce6fa;
                font-size: 11px;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s ease, transform 0.2s ease;
            }
            .portfolio-drum-btn:hover { background: rgba(157, 187, 255, 0.18); }
            .portfolio-drum-btn.is-dot { width: 11px; height: 11px; border: none; background: rgba(157, 187, 255, 0.28); }
            .portfolio-drum-btn.is-dot::before { content: ''; position: absolute; inset: -8px; }
            .portfolio-drum-btn.is-dot.is-active { background: #9dbbff; box-shadow: 0 0 10px #7aa6ff; transform: scale(1.3); }
            @media (max-width: 900px) {
                .portfolio-view-group, .portfolio-drum-wrap { display: none !important; }
            }

            /* ---------- OPTION 2: layered 3D card ---------- */
            .portfolio-card {
                --tilt-x: 0deg;
                --tilt-y: 0deg;
                --spot-x: 50%;
                --spot-y: 50%;
                --px: 0;
                --py: 0;
                position: relative;
                display: flex;
                flex-direction: column;
                width: 100%;
                border-radius: 18px;
                background:
                    radial-gradient(240px circle at var(--spot-x) var(--spot-y), rgba(157, 187, 255, 0.18), transparent 65%),
                    linear-gradient(180deg, rgba(26, 34, 56, 0.86), rgba(14, 20, 34, 0.86));
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: #ffffff;
                text-decoration: none;
                cursor: pointer;
                -webkit-user-drag: none;
                transform-style: preserve-3d;
                transform: rotateX(calc(var(--tilt-x) + var(--gyro-x))) rotateY(calc(var(--tilt-y) + var(--gyro-y))) translateY(0) translateZ(0);
                transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.24s ease;
            }
            .portfolio-card:hover,
            .portfolio-card:focus-visible {
                transform: rotateX(calc(var(--tilt-x) + var(--gyro-x))) rotateY(calc(var(--tilt-y) + var(--gyro-y))) translateY(-6px) translateZ(18px);
                border-color: rgba(145, 181, 255, 0.65);
                box-shadow: 0 14px 28px rgba(0, 0, 0, 0.35);
                outline: none;
            }
            .portfolio-card--balloon { border-color: rgba(145, 181, 255, 0.36); }
            .portfolio-card--balloon:hover { box-shadow: 0 16px 34px rgba(79, 125, 243, 0.28); }

            .portfolio-media-wrap {
                overflow: hidden;
                background: #141c2c;
                transform: translate3d(calc(var(--px) * 3px), calc(var(--py) * 2px), 6px);
            }
            .portfolio-card--rect .portfolio-media-wrap { width: 100%; height: 146px; border-radius: 17px 17px 0 0; }
            .portfolio-card--circle { align-items: center; text-align: center; padding-top: 22px; }
            .portfolio-card--circle .portfolio-media-wrap {
                width: 108px;
                height: 108px;
                border-radius: 50%;
                flex-shrink: 0;
                border: 2px solid rgba(157, 187, 255, 0.35);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
                transform: translate3d(calc(var(--px) * 6px), calc(var(--py) * 5px), 38px);
            }
            .portfolio-image,
            .portfolio-no-image { width: 100%; height: 100%; object-fit: cover; display: block; }
            .portfolio-image {
                transform: scale(1.1) translate(calc(var(--px) * -4px), calc(var(--py) * -3px));
                transition: transform 0.24s ease-out;
                -webkit-user-drag: none;
            }
            .portfolio-no-image { display: flex; align-items: center; justify-content: center; font-size: 32px; background: linear-gradient(135deg, #1d3557, #101522); }

            .portfolio-card-content {
                padding: 15px 16px 18px;
                display: flex;
                flex-direction: column;
                flex: 1;
                width: 100%;
                transform-style: preserve-3d;
            }
            .portfolio-card-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                transform: translate3d(calc(var(--px) * 5px), calc(var(--py) * 3px), 22px);
            }
            .portfolio-card--circle .portfolio-card-top { justify-content: center; }
            .portfolio-type { color: #8fb2ff; font-size: 9.5px; letter-spacing: 2px; font-family: 'Orbitron', sans-serif; font-weight: 600; }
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
                transform: translate3d(calc(var(--px) * 8px), calc(var(--py) * 5px), 36px);
            }
            .portfolio-description {
                font-size: 12.5px;
                color: #9ea9be;
                line-height: 1.4;
                min-height: 35px;
                word-break: break-word;
                transform: translate3d(calc(var(--px) * 4px), calc(var(--py) * 3px), 14px);
            }
            .portfolio-card-footer {
                margin-top: auto;
                padding-top: 12px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                transform: translate3d(calc(var(--px) * 6px), calc(var(--py) * 4px), 28px);
            }
            .portfolio-card--circle .portfolio-card-footer { justify-content: center; flex-wrap: wrap; }
            .portfolio-open { display: inline-block; font-size: 11px; font-weight: 600; color: #b2c9ff; letter-spacing: 1px; }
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
            .portfolio-peek-btn:hover { background: rgba(157, 187, 255, 0.2); color: #ffffff; }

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
            .portfolio-empty-state.is-visible { display: block; }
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
            .portfolio-modal-backdrop.is-open { display: flex; }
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
            .portfolio-modal-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
            .portfolio-modal-title { font-family: 'Orbitron', sans-serif; font-size: 19px; margin: 4px 0 0; }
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
            .portfolio-modal-desc { color: #b7c3d8; font-size: 14px; line-height: 1.5; margin: 14px 0 8px; }
            .portfolio-modal-highlight { color: #8fb2ff; font-size: 13px; line-height: 1.45; margin: 0 0 18px; }
            .portfolio-modal-actions { display: flex; flex-wrap: wrap; gap: 10px; }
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
            .portfolio-shortcut-hint { display: block; margin-top: 6px; font-size: 11px; color: #647188; letter-spacing: 0.5px; }

            @media (prefers-reduced-motion: reduce) {
                .portfolio-card, .portfolio-image { transition: none; }
            }

            @media (max-width: 768px) {
                #portfolio-screen { padding: 24px 0 44px; }
                .portfolio-container { padding: 0 18px; }
                .portfolio-header { margin-bottom: 24px; }
                .portfolio-heading { margin-top: 16px; }
                .portfolio-controls { padding: 10px; }
                .portfolio-search, .portfolio-search:focus { width: 100%; }
                .portfolio-search-wrap { width: 100%; }
                .portfolio-grid { margin-top: 26px; gap: 28px; }
                .portfolio-ring-stage { height: 335px; perspective: 1000px; }
                .portfolio-card { border-radius: 16px; }
                .portfolio-card--rect .portfolio-media-wrap { height: 122px; border-radius: 15px 15px 0 0; }
                .portfolio-card--circle { padding-top: 18px; }
                .portfolio-card--circle .portfolio-media-wrap { width: 92px; height: 92px; }
                .portfolio-card-content { padding: 13px 13px 15px; }
                .portfolio-card-title { font-size: 15.5px; }
            }
        `;
        document.head.appendChild(style);

        const screen = document.createElement('div');
        screen.id = 'portfolio-screen';

        // OPTION 1: WebGL canvas behind the UI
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
                        <div class="portfolio-speed-group portfolio-view-group" role="group" aria-label="Layout">
                            <button type="button" class="portfolio-view-btn is-active" data-view="rings">Rings</button>
                            <button type="button" class="portfolio-view-btn" data-view="drum">Drum</button>
                        </div>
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

        const grid = document.createElement('div');
        grid.className = 'portfolio-grid';

        const sections = [];
        const rings = [];
        let activeGroup = 'all';
        let activeQuery = '';
        let view = 'rings'; // 'rings' (two columns) or 'drum' (vertical ring, one row per category)
        let lastFocusedElement = null;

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
            closeModal();
            screen.classList.add('is-exiting');
            await new Promise((r) => setTimeout(r, 650));
            cleanupFns.forEach((fn) => fn());
            screen.remove();
            style.remove();
            resolve('balloon');
        }

        function openModal(project, triggerEl) {
            lastFocusedElement = triggerEl || document.activeElement;
            markExplored(`${project.type}:${project.name}`);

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

        /* ---------------- OPTION 2: card with layered depth ---------------- */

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

        function createCardElement(project, isCircle, isClone) {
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
                        <span class="portfolio-seen-badge" ${exploredSet.has(exploreKey) ? '' : 'hidden'}>Explored</span>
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
                    openModal(project, peek);
                    return;
                }
                markExplored(exploreKey);
                if (isBalloon) {
                    event.preventDefault();
                    exitToBalloon();
                }
            });

            if (isBalloon) {
                // Hovering the balloon card whips up the wind in the 3D sky
                card.addEventListener('pointerenter', () => { shared.wind = 2.4; });
                card.addEventListener('pointerleave', () => { shared.wind = 1; });
            }

            attachCardTilt(card);
            return card;
        }

        /* ---------------- OPTION 3: ring gallery ---------------- */

        function createRing({ ariaLabel, isCircle, direction }) {
            const stage = document.createElement('div');
            stage.className = 'portfolio-ring-stage';
            stage.setAttribute('role', 'group');
            stage.setAttribute('aria-label', ariaLabel);
            const ringEl = document.createElement('div');
            ringEl.className = 'portfolio-ring';
            stage.appendChild(ringEl);

            let items = [];
            let flat = false;
            let slots = [];
            let step = 60;
            let radius = 0;
            let cardW = 0;
            let angle = 0;       // degrees
            let vel = 0;         // extra velocity from drag / wheel (deg/s)
            let autoCur = 0;     // smoothed auto-rotation (deg/s)
            let snapTarget = null;
            let hover = false;
            let focused = false;
            let dragging = false;
            let justDragged = false;
            let pausedUntil = 0;
            let visible = true;

            const makeSlot = () => {
                const slot = document.createElement('div');
                slot.className = 'portfolio-ring-slot';
                slot.style.width = `${cardW}px`;
                return slot;
            };

            function updateFacing() {
                for (const s of slots) {
                    const c = Math.cos(((s.angle + angle) * Math.PI) / 180);
                    const on = c > 0.3;
                    if (s.on !== on) {
                        s.on = on;
                        s.el.style.pointerEvents = on ? 'auto' : 'none';
                    }
                }
            }

            function paint() {
                if (flat) return;
                ringEl.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
                updateFacing();
            }

            function build() {
                ringEl.textContent = '';
                slots = [];
                stage.classList.toggle('is-flat', flat);
                angle = 0;
                vel = 0;
                autoCur = 0;
                snapTarget = null;
                cardW = getCardWidth();
                if (!items.length) return;

                if (flat) {
                    items.forEach((p) => {
                        const slot = makeSlot();
                        slot.appendChild(createCardElement(p, isCircle, false));
                        ringEl.appendChild(slot);
                    });
                    ringEl.style.transform = '';
                    return;
                }

                const count = items.length;
                const n = Math.max(count, MIN_SLOTS);
                step = 360 / n;
                radius = Math.round((cardW + RING_GAP) / 2 / Math.tan(Math.PI / n));

                for (let i = 0; i < n; i += 1) {
                    const slot = makeSlot();
                    slot.style.marginLeft = `${-cardW / 2}px`;
                    slot.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
                    slot.appendChild(createCardElement(items[i % count], isCircle, i >= count));
                    ringEl.appendChild(slot);
                    slots.push({ el: slot, angle: i * step, on: undefined });
                }
                paint();
            }

            function setItems(list, flatMode) {
                items = list;
                flat = flatMode;
                build();
            }

            function relayout() {
                if (getCardWidth() === cardW) return;
                const keep = angle;
                build();
                angle = keep;
                paint();
            }

            function nudge(dir) {
                if (flat || !slots.length) return;
                vel = 0;
                snapTarget = (Math.round((snapTarget ?? angle) / step) - dir) * step;
                pausedUntil = performance.now() + 2200;
            }

            function update(dt) {
                if (flat || !visible || !slots.length || dragging) return;

                if (snapTarget !== null) {
                    angle += (snapTarget - angle) * Math.min(1, dt * 7);
                    if (Math.abs(snapTarget - angle) < 0.05) {
                        angle = snapTarget;
                        snapTarget = null;
                    }
                } else {
                    const idle = !hover && !focused && performance.now() >= pausedUntil;
                    const target = idle && !prefersReduced ? direction * AUTO_DEG_PER_SEC * shared.speed : 0;
                    autoCur += (target - autoCur) * Math.min(1, dt * 3);
                    angle += (autoCur + vel) * dt;
                    vel *= Math.exp(-3 * dt);
                    if (Math.abs(vel) < 0.05) vel = 0;
                }
                paint();
            }

            // ---- pointer: drag to spin
            let pid = null;
            let startX = 0;
            let startYr = 0;
            let lastX = 0;
            let lastT = 0;
            let moved = false;
            let dragVel = 0;

            stage.addEventListener('pointerdown', (e) => {
                if (flat || (e.pointerType === 'mouse' && e.button !== 0)) return;
                pid = e.pointerId;
                startX = lastX = e.clientX;
                startYr = e.clientY;
                lastT = performance.now();
                moved = false;
                justDragged = false;
                dragVel = 0;
            });

            stage.addEventListener('pointermove', (e) => {
                if (pid !== e.pointerId) return;
                if (
                    !moved &&
                    Math.abs(e.clientX - startX) > 6 &&
                    Math.abs(e.clientX - startX) > Math.abs(e.clientY - startYr)
                ) {
                    moved = true;
                    dragging = true;
                    snapTarget = null;
                    stage.setPointerCapture?.(pid);
                    stage.classList.add('is-dragging');
                }
                if (!moved) return;
                const now = performance.now();
                const dtS = Math.max((now - lastT) / 1000, 0.001);
                const dDeg = (e.clientX - lastX) * (180 / (Math.PI * Math.max(radius, 1)));
                angle += dDeg;
                dragVel = dragVel * 0.6 + (dDeg / dtS) * 0.4;
                lastX = e.clientX;
                lastT = now;
                paint();
            });

            const endDrag = (e) => {
                if (pid !== e.pointerId) return;
                pid = null;
                if (moved) {
                    dragging = false;
                    vel = clamp(dragVel, -420, 420);
                    autoCur = 0;
                    pausedUntil = performance.now() + 1400;
                    justDragged = true;
                    setTimeout(() => { justDragged = false; }, 60);
                    stage.classList.remove('is-dragging');
                }
            };
            stage.addEventListener('pointerup', endDrag);
            stage.addEventListener('pointercancel', endDrag);

            // A drag must never count as a click on a card
            stage.addEventListener('click', (e) => {
                if (justDragged) {
                    e.preventDefault();
                    e.stopPropagation();
                    justDragged = false;
                }
            }, true);

            stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
            stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });

            // ---- horizontal wheel / shift+wheel spins; plain vertical wheel still scrolls the page
            stage.addEventListener('wheel', (e) => {
                if (flat) return;
                const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
                if (!d) return;
                e.preventDefault();
                snapTarget = null;
                vel = clamp(vel - d * 0.6, -320, 320);
            }, { passive: false });

            // ---- keyboard focus brings that card to the front
            stage.addEventListener('focusin', (e) => {
                focused = true;
                const slotEl = e.target.closest('.portfolio-ring-slot');
                const s = slots.find((x) => x.el === slotEl);
                if (!s || flat) return;
                const k = Math.round((angle + s.angle) / 360);
                snapTarget = 360 * k - s.angle;
            });
            stage.addEventListener('focusout', () => { focused = false; });

            return {
                stage,
                setItems,
                relayout,
                update,
                nudge,
                setVisible(v) { visible = v; }
            };
        }

        /* ---------------- vertical drum: one row per category ---------------- */

        function createDrum() {
            const ROW_H = 384;
            const ROW_GAP = 28;
            const DRUM_MIN = 5;      // fewer rows than this render as a plain stack
            const AUTO_SECONDS = 6;  // idle time before advancing to the next row

            const wrap = document.createElement('div');
            wrap.className = 'portfolio-drum-wrap is-gone';
            const stage = document.createElement('div');
            stage.className = 'portfolio-drum-stage';
            stage.setAttribute('role', 'group');
            stage.setAttribute('aria-label', 'Category drum');
            const drumEl = document.createElement('div');
            drumEl.className = 'portfolio-drum';
            stage.appendChild(drumEl);
            const nav = document.createElement('div');
            nav.className = 'portfolio-drum-nav';
            wrap.appendChild(stage);
            wrap.appendChild(nav);

            let rows = [];
            let dots = [];
            let key = '';
            let n = 0;
            let step = 60;
            let radius = 0;
            let angle = 0;
            let vel = 0;
            let snapTarget = null;
            let needSnap = false;
            let flat = true;
            let hover = false;
            let focused = false;
            let dragging = false;
            let justDragged = false;
            let pausedUntil = 0;
            let idle = 0;
            let wheelLock = 0;
            let activeIdx = -1;
            const mod = (a, m) => ((a % m) + m) % m;

            function paint() {
                if (flat) return;
                drumEl.style.transform = `translateZ(${-radius}px) rotateX(${angle}deg)`;
                for (const r of rows) {
                    const on = Math.cos(((r.angle + angle) * Math.PI) / 180) > 0.3;
                    if (r.on !== on) {
                        r.on = on;
                        r.el.style.pointerEvents = on ? 'auto' : 'none';
                        r.ring.setVisible(on);
                    }
                }
                const idx = mod(Math.round(angle / step), n);
                if (idx !== activeIdx) {
                    activeIdx = idx;
                    dots.forEach((d, j) => d.classList.toggle('is-active', j === idx));
                }
            }

            function nudge(dir) {
                if (flat || !rows.length) return;
                vel = 0;
                needSnap = false;
                idle = 0;
                snapTarget = (Math.round((snapTarget ?? angle) / step) + dir) * step;
                pausedUntil = performance.now() + 2500;
            }

            function goTo(i) {
                if (flat) return;
                vel = 0;
                needSnap = false;
                idle = 0;
                const k = Math.round((angle - i * step) / 360);
                snapTarget = i * step + 360 * k;
                pausedUntil = performance.now() + 2500;
            }

            function makeBtn(text, label, onClick) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'portfolio-drum-btn';
                b.textContent = text;
                b.title = label;
                b.setAttribute('aria-label', label);
                b.addEventListener('click', onClick);
                nav.appendChild(b);
                return b;
            }

            function setRows(data) {
                const newKey = data.map((r) => `${r.category}:${r.items.length}`).join('|');
                if (newKey === key) return;
                key = newKey;

                drumEl.textContent = '';
                nav.textContent = '';
                rows = [];
                dots = [];
                n = data.length;
                flat = n < DRUM_MIN;
                angle = 0;
                vel = 0;
                snapTarget = null;
                needSnap = false;
                activeIdx = -1;
                stage.classList.toggle('is-flat', flat);
                nav.classList.toggle('is-gone', flat);
                if (!n) return;

                const searching = Boolean(activeQuery.trim());
                step = 360 / n;
                radius = flat ? 0 : Math.round((ROW_H + ROW_GAP) / 2 / Math.tan(Math.PI / n));

                data.forEach((r, i) => {
                    const row = document.createElement('div');
                    row.className = 'portfolio-drum-row';

                    const head = document.createElement('div');
                    head.className = 'portfolio-drum-head';
                    const title = document.createElement('h2');
                    title.className = 'portfolio-section-title';
                    title.textContent = r.category;
                    const tag = document.createElement('span');
                    tag.className = 'portfolio-status-tag';
                    tag.textContent = `${r.items.length} item${r.items.length === 1 ? '' : 's'}`;
                    head.appendChild(title);
                    head.appendChild(tag);

                    // Each row holds its own horizontal ring (spins around Y),
                    // while the drum itself spins around X.
                    const ring = createRing({
                        ariaLabel: `${r.category} gallery`,
                        isCircle: r.isCircle,
                        direction: i % 2 === 0 ? 1 : -1
                    });
                    ring.setItems(r.items, flat && searching);

                    row.appendChild(head);
                    row.appendChild(ring.stage);
                    if (!flat) row.style.transform = `rotateX(${-i * step}deg) translateZ(${radius}px)`;
                    drumEl.appendChild(row);
                    rows.push({ el: row, angle: -i * step, on: undefined, ring });
                });

                if (!flat) {
                    makeBtn('▲', 'Previous row', () => nudge(-1));
                    data.forEach((r, i) => {
                        const b = makeBtn('', r.category, () => goTo(i));
                        b.classList.add('is-dot');
                        dots.push(b);
                    });
                    makeBtn('▼', 'Next row', () => nudge(1));
                    paint();
                }
            }

            function update(dt) {
                for (const r of rows) r.ring.update(dt);
                if (flat || !rows.length || dragging) return;

                if (snapTarget !== null) {
                    angle += (snapTarget - angle) * Math.min(1, dt * 7);
                    if (Math.abs(snapTarget - angle) < 0.05) {
                        angle = snapTarget;
                        snapTarget = null;
                    }
                } else if (Math.abs(vel) > 8) {
                    angle += vel * dt;
                    vel *= Math.exp(-4 * dt);
                    needSnap = true;
                } else if (vel !== 0 || needSnap) {
                    vel = 0;
                    needSnap = false;
                    snapTarget = Math.round(angle / step) * step; // always come to rest on a row
                } else {
                    const canAuto =
                        !hover && !focused && !prefersReduced && shared.speed > 0 && performance.now() >= pausedUntil;
                    if (canAuto) {
                        idle += dt * shared.speed;
                        if (idle > AUTO_SECONDS) nudge(1);
                    } else {
                        idle = 0;
                    }
                }
                paint();
            }

            // ---- vertical drag spins the drum
            let pid = null;
            let startX = 0;
            let startY = 0;
            let lastY = 0;
            let lastT = 0;
            let moved = false;
            let dragVel = 0;

            stage.addEventListener('pointerdown', (e) => {
                if (flat || (e.pointerType === 'mouse' && e.button !== 0)) return;
                pid = e.pointerId;
                startX = e.clientX;
                startY = lastY = e.clientY;
                lastT = performance.now();
                moved = false;
                justDragged = false;
                dragVel = 0;
            });

            stage.addEventListener('pointermove', (e) => {
                if (pid !== e.pointerId) return;
                if (!moved) {
                    const dy = Math.abs(e.clientY - startY);
                    const dx = Math.abs(e.clientX - startX);
                    if (dy > 6 && dy > dx) {
                        moved = true;
                        dragging = true;
                        snapTarget = null;
                        vel = 0;
                        stage.setPointerCapture?.(pid);
                        stage.classList.add('is-dragging');
                    } else {
                        return;
                    }
                }
                const now = performance.now();
                const dtS = Math.max((now - lastT) / 1000, 0.001);
                // dragging down brings the previous row down to the front
                const dDeg = -(e.clientY - lastY) * (180 / (Math.PI * Math.max(radius, 1)));
                angle += dDeg;
                dragVel = dragVel * 0.6 + (dDeg / dtS) * 0.4;
                lastY = e.clientY;
                lastT = now;
                paint();
            });

            const endDrag = (e) => {
                if (pid !== e.pointerId) return;
                pid = null;
                if (!moved) return;
                dragging = false;
                vel = clamp(dragVel, -500, 500);
                needSnap = true;
                pausedUntil = performance.now() + 1500;
                justDragged = true;
                setTimeout(() => { justDragged = false; }, 60);
                stage.classList.remove('is-dragging');
            };
            stage.addEventListener('pointerup', endDrag);
            stage.addEventListener('pointercancel', endDrag);

            stage.addEventListener('click', (e) => {
                if (justDragged) {
                    e.preventDefault();
                    e.stopPropagation();
                    justDragged = false;
                }
            }, true);

            stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
            stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });

            // Wheel over the drum steps one row at a time (page scrolls normally elsewhere)
            stage.addEventListener('wheel', (e) => {
                if (flat || e.ctrlKey || Math.abs(e.deltaY) < 4) return;
                e.preventDefault();
                const now = performance.now();
                if (now < wheelLock) return;
                wheelLock = now + 450;
                nudge(e.deltaY > 0 ? 1 : -1);
            }, { passive: false });

            stage.addEventListener('keydown', (e) => {
                if (flat) return;
                if (e.key === 'ArrowDown') { e.preventDefault(); nudge(1); }
                else if (e.key === 'ArrowUp') { e.preventDefault(); nudge(-1); }
            });

            // Keyboard focus brings that row to the front
            stage.addEventListener('focusin', (e) => {
                focused = true;
                if (flat) return;
                const rowEl = e.target.closest('.portfolio-drum-row');
                const i = rows.findIndex((r) => r.el === rowEl);
                if (i >= 0) goTo(i);
            });
            stage.addEventListener('focusout', () => { focused = false; });

            return {
                wrap,
                setRows,
                update,
                invalidate() { key = ''; }
            };
        }

        /* ---------------- filters ---------------- */

        function applyFilters() {
            const q = activeQuery.trim().toLowerCase();
            let visibleSections = 0;

            sections.forEach((s) => {
                const groupMatches = activeGroup === 'all' || activeGroup === s.group;
                const matches = !q
                    ? s.items
                    : s.items.filter((p) =>
                        [p.name, p.description, p.type].some((t) => t.toLowerCase().includes(q))
                    );

                s.groupOk = groupMatches;
                s.matches = matches;

                if (s.lastQuery !== q) {
                    s.ring.setItems(matches, Boolean(q));
                    s.lastQuery = q;
                }

                const showSection = groupMatches && matches.length > 0;
                s.sectionEl.classList.toggle('is-hidden', !showSection);
                if (showSection) visibleSections += 1;

                s.statusEl.textContent = q
                    ? `${matches.length} match${matches.length === 1 ? '' : 'es'}`
                    : `${s.items.length} items`;
            });

            // With an odd number of visible rings, the last one spans the full row
            const shown = sections.filter((s) => !s.sectionEl.classList.contains('is-hidden'));
            sections.forEach((s) => s.sectionEl.classList.remove('is-wide'));
            if (shown.length % 2 === 1) shown[shown.length - 1].sectionEl.classList.add('is-wide');

            emptyState.classList.toggle('is-visible', visibleSections === 0);
            if (view === 'drum') syncDrum();
        }

        const canDrum = () => window.innerWidth > 900;

        function syncDrum() {
            drum.setRows(
                sections
                    .filter((s) => s.groupOk && s.matches.length)
                    .map((s) => ({ category: s.category, isCircle: s.isCircle, items: s.matches }))
            );
        }

        function setView(v) {
            if (v === 'drum' && !canDrum()) v = 'rings';
            view = v;
            grid.classList.toggle('is-gone', v === 'drum');
            drum.wrap.classList.toggle('is-gone', v !== 'drum');
            container.querySelectorAll('.portfolio-view-btn').forEach((b) => {
                b.classList.toggle('is-active', b.dataset.view === v);
            });
            applyFilters(); // also builds the drum when switching to it
        }

        /* ---------------- build sections ---------------- */

        projects.forEach((section, index) => {
            const isCircle = section.category !== 'Games & Web Applications';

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
            prevBtn.setAttribute('aria-label', `Rotate ${section.category} left`);
            prevBtn.textContent = '‹';

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'portfolio-nav-btn';
            nextBtn.setAttribute('aria-label', `Rotate ${section.category} right`);
            nextBtn.textContent = '›';

            navGroup.appendChild(prevBtn);
            navGroup.appendChild(nextBtn);
            header.appendChild(titleWrap);
            header.appendChild(navGroup);

            const ring = createRing({
                ariaLabel: `${section.category} gallery`,
                isCircle,
                direction: index % 2 === 0 ? 1 : -1
            });
            ring.setItems(section.items, false);
            rings.push(ring);

            prevBtn.addEventListener('click', () => ring.nudge(-1));
            nextBtn.addEventListener('click', () => ring.nudge(1));

            sectionElement.appendChild(header);
            sectionElement.appendChild(ring.stage);
            grid.appendChild(sectionElement);

            sections.push({
                sectionEl: sectionElement,
                category: section.category,
                isCircle,
                group: section.group,
                items: section.items,
                ring,
                statusEl,
                lastQuery: ''
            });
        });

        const drum = createDrum();
        container.appendChild(drum.wrap);
        container.appendChild(grid);
        container.appendChild(emptyState);

        // Only animate rings that are on screen
        if ('IntersectionObserver' in window) {
            const byStage = new Map(sections.map((s) => [s.ring.stage, s.ring]));
            const io = new IntersectionObserver(
                (entries) => entries.forEach((en) => byStage.get(en.target)?.setVisible(en.isIntersecting)),
                { root: screen, rootMargin: '120px' }
            );
            byStage.forEach((_, stage) => io.observe(stage));
            cleanupFns.push(() => io.disconnect());
        }

        const onResize = () => {
            sections.forEach((s) => s.ring.relayout());
            if (view !== 'drum') return;
            if (!canDrum()) {
                setView('rings');
            } else {
                drum.invalidate(); // card size depends on width
                applyFilters();
            }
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

        container.querySelectorAll('.portfolio-view-btn').forEach((btn) => {
            btn.addEventListener('click', () => setView(btn.dataset.view || 'rings'));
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

        /* ---------------- footer + mount ---------------- */

        const footer = document.createElement('footer');
        footer.className = 'portfolio-footer';
        footer.innerHTML = `
            MADE WITH CURIOSITY &amp; CREATIVITY
            <br>
            © ${new Date().getFullYear()} SHAMIR ASHRAF
            <span class="portfolio-shortcut-hint">Tip: Drag a ring to spin it · Press / to search · Esc to close preview · Click Info for quick details</span>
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
            if (view === 'drum') drum.update(dt);
            else rings.forEach((r) => r.update(dt));
            backdrop?.update(dt);
            rafId = requestAnimationFrame(frame);
        };
        rafId = requestAnimationFrame(frame);
        cleanupFns.push(() => { if (rafId) cancelAnimationFrame(rafId); });
    });
}
