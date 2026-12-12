/* Snap sound for the drum. A small pool lets fast spins overlap. */

export function createSnap(src) {
    const pool = Array.from({ length: 3 }, () => {
        const a = new Audio(src);
        a.preload = 'auto';
        a.volume = 0.6;
        return a;
    });
    let next = 0;
    let last = 0;
    return {
        muted: false,
        play() {
            if (this.muted) return;
            const now = performance.now();
            if (now - last < 70) return; // don't machine-gun during fast spins
            last = now;
            const a = pool[next++ % pool.length];
            try { a.currentTime = 0; } catch { /* not ready yet */ }
            a.play().catch(() => { /* blocked until the first user gesture */ });
        },
        dispose() {
            pool.forEach((a) => { a.pause(); a.removeAttribute('src'); a.load(); });
        }
    };
}
