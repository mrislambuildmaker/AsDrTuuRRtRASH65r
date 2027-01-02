"use client";

import { useState } from "react";
import { ICONS } from "./ProfileIcons";
import styles from "./profile.module.css";

const LINK = "https://mrislambuildmaker.github.io/AsDrTuuRRtRASH65r/";

export default function InviteCard() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINK);
      setCopied(true);
    } catch {
      window.getSelection()?.selectAllChildren(document.getElementById("inviteLink")!);
    }
  };
  return (
    <section className={`${styles.card} ${styles.invite}`}>
      <span className={styles.inviteArt}>{ICONS.gift}</span>
      <div className={styles.inviteBody}>
        <p>Invite friends to the <b>free demo</b></p>
        <div className={styles.link}>
          <span id="inviteLink">{LINK}</span>
          <button onClick={copy}>{copied ? "Copied" : "Copy"}</button>
        </div>
      </div>
    </section>
  );
}
