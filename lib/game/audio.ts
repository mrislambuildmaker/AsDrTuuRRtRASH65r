import { $ } from "./dom";
import { showToast } from "./ui";

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

export function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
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
  showToast(`Sound ${soundEnabled ? "ON" : "OFF"}`);
}

export function toggleSoundFromMenu(e: { stopPropagation(): void }) {
  e.stopPropagation();
  toggleSound();
}
