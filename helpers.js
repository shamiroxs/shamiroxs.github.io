/* Shared constants and tiny helpers */

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const MIN_SLOTS = 6;      // a ring always has at least this many slots (short lists repeat)
export const RING_GAP = 36;      // px between cards on the ring
export const AUTO_DEG_PER_SEC = 7;
export const isMobile = () => window.innerWidth <= 768;
export const getCardWidth = () => (isMobile() ? 205 : 250);
