/**
 * Sound effects — optional audio feedback for achievements and level-ups.
 * Uses Web Audio API for minimal overhead.
 */

let _enabled = true;
let _ctx: AudioContext | null = null;

export function setSoundEnabled(enabled: boolean): void {
    _enabled = enabled;
}

function getCtx(): AudioContext {
    if (!_ctx) _ctx = new AudioContext();
    return _ctx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine'): void {
    if (!_enabled) return;
    try {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.value = 0.1;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch { /* silent fail */ }
}

/** Achievement unlock sound — ascending chime */
export function playAchievement(): void {
    playTone(523, 0.1);     // C5
    setTimeout(() => playTone(659, 0.1), 100);  // E5
    setTimeout(() => playTone(784, 0.2), 200);  // G5
}

/** Level up sound — triumphant fanfare */
export function playLevelUp(): void {
    playTone(523, 0.15);    // C5
    setTimeout(() => playTone(659, 0.15), 150); // E5
    setTimeout(() => playTone(784, 0.15), 300); // G5
    setTimeout(() => playTone(1047, 0.3), 450); // C6
}

/** Goal complete sound — satisfying ding */
export function playGoalComplete(): void {
    playTone(880, 0.15);    // A5
    setTimeout(() => playTone(1047, 0.3), 150); // C6
}

/** Transaction add sound — subtle click */
export function playClick(): void {
    playTone(800, 0.05, 'square');
}

/** Error/warning sound */
export function playError(): void {
    playTone(200, 0.15, 'sawtooth');
    setTimeout(() => playTone(150, 0.2, 'sawtooth'), 150);
}
