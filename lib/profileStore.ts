export type Settings = { quiet: boolean; light: boolean; read: boolean };

const KEY = "aviator-settings";
const DEFAULTS: Settings = { quiet: false, light: false, read: false };

export function loadSettings(): Settings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return DEFAULTS;
  }
}

export function saveSettings(settings: Settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // Storage can be blocked; settings then last only for this visit.
  }
}
