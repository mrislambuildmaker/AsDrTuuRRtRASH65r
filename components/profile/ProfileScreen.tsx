"use client";

import Link from "next/link";
import { useState } from "react";
import ProfileHero from "./ProfileHero";
import InviteCard from "./InviteCard";
import ProfileRow from "./ProfileRow";
import styles from "./profile.module.css";

export default function ProfileScreen() {
  const [open, setOpen] = useState("");
  const row = (name: string) => ({ open: open === name, onClick: () => setOpen(open === name ? "" : name) });

  return (
    <div className={styles.page}>
      <div className={styles.top}>
        <Link href="/">← Game</Link>
        <h1>My Profile</h1>
      </div>

      <ProfileHero />

      <section className={styles.card}>
        <ProfileRow icon="earn" label="Refer and Earn" {...row("earn")} info="Invite rewards are not available yet. You can already share the game with the link below." />
        <ProfileRow icon="settings" label="Settings" {...row("settings")} info="Accounts are a preview for now.">
          <span className={styles.auth}><Link href="/?open=profile">Login / Sign Up</Link></span>
        </ProfileRow>
        <ProfileRow icon="language" label="Language" {...row("language")} extra={<span className={styles.value}>English</span>} info="Only English is available right now." />
        <ProfileRow icon="support" label="Live Support" {...row("support")} info="Live support is not connected yet." />
      </section>

      <InviteCard />
    </div>
  );
}
