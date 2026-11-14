// Official Chess.com Sound System with Audio element playback
const soundCache = {};

function playSound(path, muted = false) {
  if (muted || typeof window === 'undefined') return;
  try {
    if (!soundCache[path]) {
      soundCache[path] = new Audio(path);
    }
    const audio = soundCache[path];
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch (e) {
    // Audio play prevented or not supported
  }
}

export function playMoveSound(muted = false) {
  playSound('/assets/sounds/move-self.mp3', muted);
}

export function playOpponentMoveSound(muted = false) {
  playSound('/assets/sounds/move-opponent.mp3', muted);
}

export function playCaptureSound(muted = false) {
  playSound('/assets/sounds/capture.mp3', muted);
}

export function playCheckSound(muted = false) {
  playSound('/assets/sounds/move-check.mp3', muted);
}

export function playVictorySound(muted = false) {
  playSound('/assets/sounds/game-win.mp3', muted);
}

export function playDefeatSound(muted = false) {
  playSound('/assets/sounds/game-lose.mp3', muted);
}
