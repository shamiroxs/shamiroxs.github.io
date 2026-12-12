/* Shared constants and tiny helpers */

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const MIN_SLOTS = 6;      // a ring always has at least this many slots (short lists repeat)export const RING_GAP = 36;   const MIN_SLOTS = 6;      // a ring always has at least this many slots (short lists repeat   // px between cards on the ring
export const AUTO_DEG_PER_SEC = 7;
export const isMobile = () => window.innerWidth <= 640;
export const getCardWidth = () => (isMobile() ? 205 : 250);

// True only for keyboard focus. Clicking or tapping also focuses a link or button, and
// reacting to that would move things under the pointer in the middle of the click.
export const isKeyboardFocus = (el) => {
    try { return el.matches(':focus-visible'); } catch { return true; }
};
