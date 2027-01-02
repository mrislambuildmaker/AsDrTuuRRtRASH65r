import { $ } from "./dom";

let soundEnabled = true;
let audioCtx: AudioContext | null = null;
let gameTabActive = true;
let backgroundAudio: HTMLAudioElement | null = null;
let flyingAudio: HTMLAudioElement | null = null;
let crashAudio: HTMLAudioElement | null = null;
let unlockListenerAttached = false;

function unlockBackgroundPlayback() {
  window.removeEventListener("pointerdown", unlockBackgroundPlayback);
  window.removeEventListener("keydown", unlockBackgroundPlayback);
  unlockListenerAttached = false;
  syncBackgroundMusic();
}

export function initAudio() {
  if (typeof window === "undefined") return;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (!backgroundAudio) {
    backgroundAudio = new Audio("/AsDrTuuRRtRASH65r/audio/aviatorNovaBackground.mp3");
    backgroundAudio.loop = true;
    backgroundAudio.preload = "auto";
    backgroundAudio.volume = 0.35;
  }
  if (!flyingAudio) {
    flyingAudio = new Audio("/AsDrTuuRRtRASH65r/audio/flying.mp3");
    flyingAudio.preload = "auto";
  }
  if (!crashAudio) {
    crashAudio = new Audio("/AsDrTuuRRtRASH65r/audio/crash.mp3");
    crashAudio.preload = "auto";
  }
  if (!unlockListenerAttached) {
    window.addEventListener("pointerdown", unlockBackgroundPlayback);
    window.addEventListener("keydown", unlockBackgroundPlayback);
    unlockListenerAttached = true;
  }
}

function syncBackgroundMusic() {
  if (!backgroundAudio) return;
  if (!soundEnabled || !gameTabActive) {
    backgroundAudio.pause();
    return;
  }
  if (backgroundAudio.paused) {
    void backgroundAudio.play().catch(() => {
      // Browsers may block autoplay until the user interacts with the page.
    });
  }
}

export function setGameTabActive(active: boolean) {
  gameTabActive = active;
  initAudio();
  syncBackgroundMusic();
}

export function playFlyingSound() {
  if (!soundEnabled) return;
  initAudio();
  if (!flyingAudio) return;
  flyingAudio.pause();
  flyingAudio.currentTime = 0;
  void flyingAudio.play().catch(() => {});
}

export function playCrashSound() {
  if (!soundEnabled) return;
  initAudio();
  if (!crashAudio) return;
  crashAudio.pause();
  crashAudio.currentTime = 0;
  void crashAudio.play().catch(() => {});
}

export function playTone(freq: number, type: OscillatorType, duration: number, vol = 0.08) {
  if (!soundEnabled || !audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

export function syncSoundUI() {
  const stateEl = $("menuSoundState");
  stateEl.textContent = soundEnabled ? "ON" : "OFF";
  stateEl.classList.toggle("off", !soundEnabled);
  $("profileSoundBtn").textContent = soundEnabled ? "🔊" : "🔇";
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  syncSoundUI();
  initAudio();
  if (!soundEnabled) {
    backgroundAudio?.pause();
    flyingAudio?.pause();
    crashAudio?.pause();
  } else {
    syncBackgroundMusic();
  }
}

export function toggleSoundFromMenu(e: { stopPropagation(): void }) {
  e.stopPropagation();
  toggleSound();
}
