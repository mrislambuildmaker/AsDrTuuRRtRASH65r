"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { loadSettings, saveSettings, type Settings } from "@/lib/profileStore";
import InviteCard from "./InviteCard";
import ProfileRow from "./ProfileRow";
import { ICONS } from "./ProfileIcons";
import styles from "./profile.module.css";

export default function ProfileScreen() {
  const router = useRouter();
  const [open, setOpen] = useState("");
  const [settings, setSettings] = useState<Settings>({ quiet: false, light: false, read: false });

  useEffect(() => {
    const timer = setTimeout(() => setSettings(loadSettings()), 0);
    return () => clearTimeout(timer);
  }, []);

  const update = (change: Partial<Settings>) => {
    const next = { ...settings, ...change };
    setSettings(next);
    saveSettings(next);
  };
  const row = (name: string) => ({ open: open === name, onClick: () => setOpen(open === name ? "" : name) });

  return (
    <div className={styles.page} data-light={settings.light}>
      <div className={styles.top}>
        <Link href="/">← Game</Link>
        <h1>My Profile</h1>
      </div>

      <section className={styles.card}>
        <ProfileRow icon="gift" label="Free Plays" onClick={() => router.push("/UserReward")} />
        <ProfileRow icon="bell" label="Notification" {...row("news")} onClick={() => { row("news").onClick(); update({ read: true }); }}
          extra={!settings.read && <span className={styles.badge}>1</span>} info="Welcome! Claim your free bonus points in Free Plays." />
        <ProfileRow icon="earn" label="Refer and Earn" {...row("earn")} info="Invite rewards are not available yet. You can already share the game with the link below." />
        <ProfileRow icon="referral" label="Referral" {...row("referral")} info="Referral tracking needs accounts, which are not set up yet." />
      </section>

      <section className={styles.card}>
        <ProfileRow icon="settings" label="Settings" {...row("settings")} info="Accounts are a preview for now.">
          <span className={styles.auth}><Link href="/?open=profile">Login / Sign Up</Link></span>
        </ProfileRow>
        <ProfileRow icon="bell" label="Do Not Disturb"
          extra={<button className={styles.switch} role="switch" aria-checked={settings.quiet} aria-label="Do Not Disturb" onClick={() => update({ quiet: !settings.quiet })} />} />
        <ProfileRow icon="language" label="Language" {...row("language")} extra={<span className={styles.value}>English</span>} info="Only English is available right now." />
        <ProfileRow icon="currency" label="Currency" {...row("currency")} extra={<span className={styles.value}>PTS</span>} info="The demo uses free points with no cash value." />
        <ProfileRow icon="theme" label="Theme"
          extra={
            <span className={styles.themes}>
              <button aria-label="Dark theme" aria-pressed={!settings.light} onClick={() => update({ light: false })}>{ICONS.moon}</button>
              <button aria-label="Light theme" aria-pressed={settings.light} onClick={() => update({ light: true })}>{ICONS.sun}</button>
            </span>
          } />
      </section>

      <InviteCard />

      <section className={styles.card}>
        <ProfileRow icon="support" label="Live Support" {...row("support")} info="Live support is not connected yet." />
      </section>
    </div>
  );
}
