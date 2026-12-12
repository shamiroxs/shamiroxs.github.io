import * as THREE from 'three';

/* Three.js sky: layered stars, nebula glows and a drifting 3D balloon */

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

export function createBackdrop(canvas, shared, { reduced, lowPower }) {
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
