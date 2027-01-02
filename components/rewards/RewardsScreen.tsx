"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadRewards, saveRewards, type RewardData, type RewardId } from "@/lib/rewardStore";
import RewardCard from "./RewardCard";
import { GiftIcon } from "./RewardIcons";
import styles from "./rewards.module.css";

const DAY = 86_400_000;
const RATE = 0.01; // instant reward: 1% of the points played
const TIMED = [
  { id: "daily", title: "Daily Rakeback", points: 500, wait: DAY },
  { id: "weekly", title: "Weekly Bonus", points: 2000, wait: 7 * DAY },
  { id: "monthly", title: "Monthly Bonus", points: 10000, wait: 30 * DAY },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

function countdown(ms: number) {
  const minutes = Math.ceil(ms / 60_000);
  const days = Math.floor(minutes / 1440);
  if (days >= 30) return `${pad(Math.floor(days / 30))}mo ${pad(days % 30)}d`;
  if (days >= 1) return `${pad(days)}d ${pad(Math.floor(minutes / 60) % 24)}h`;
  return `${pad(Math.floor(minutes / 60))}h ${pad(minutes % 60)}m`;
}

export default function RewardsScreen() {
  const [data, setData] = useState<RewardData | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const refresh = () => { setData(loadRewards()); setNow(Date.now()); };
    const first = setTimeout(refresh, 0);
    const timer = setInterval(refresh, 10_000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, []);

  const instant = Math.floor((data?.wagered ?? 0) * RATE * 100) / 100;
  const left = (id: RewardId) => Math.max(0, (data?.readyAt[id] ?? 0) - now);

  const claim = (id: RewardId, points: number, wait: number) => {
    const current = loadRewards();
    if ((current.readyAt[id] ?? 0) > Date.now()) return;
    const next: RewardData = {
      bonus: current.bonus + points,
      wagered: id === "instant" ? 0 : current.wagered,
      readyAt: wait ? { ...current.readyAt, [id]: Date.now() + wait } : current.readyAt,
    };
    saveRewards(next);
    setData(next);
    setNow(Date.now());
  };

  const ready = data ? TIMED.filter((r) => !left(r.id)).length + (instant > 0 ? 1 : 0) : 0;

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>← Game</Link>
      <div className={styles.title}>
        <GiftIcon className={styles.titleIcon} />
        <h1>Your Rewards</h1>
        <span>{ready}</span>
      </div>
      <div className={styles.grid}>
        <RewardCard
          art="instant" title="Instant Rakeback"
          status={instant > 0 ? `${instant.toFixed(2)} PTS` : "Play to Unlock"}
          label="Claim" disabled={!(instant > 0)}
          onClaim={() => claim("instant", instant, 0)}
        />
        {TIMED.map((r) => {
          const wait = left(r.id);
          return (
            <RewardCard
              key={r.id} art={r.id} title={r.title}
              status={wait ? "Claim Soon!" : `+${r.points} PTS`}
              label={wait ? countdown(wait) : "Claim"} disabled={!data || wait > 0}
              onClaim={() => claim(r.id, r.points, r.wait)}
            />
          );
        })}
      </div>
      <p className={styles.total}>Bonus collected: <b>{(data?.bonus ?? 0).toFixed(2)} PTS</b> · Free points, no cash value</p>
    </div>
  );
}
