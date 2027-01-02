// Free demo points only, kept in this browser.
export type RewardId = "instant" | "daily" | "weekly" | "monthly";
export type RewardData = { bonus: number; wagered: number; readyAt: Partial<Record<RewardId, number>> };

const KEY = "aviator-rewards";
const empty = (): RewardData => ({ bonus: 0, wagered: 0, readyAt: {} });

export function loadRewards(): RewardData {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return empty();
  }
}

export function saveRewards(data: RewardData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage can be blocked; rewards then last only for this visit.
  }
}

export function addWagered(points: number) {
  const data = loadRewards();
  saveRewards({ ...data, wagered: data.wagered + points });
}
