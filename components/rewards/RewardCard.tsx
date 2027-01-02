import type { RewardId } from "@/lib/rewardStore";
import { ART, GiftIcon } from "./RewardIcons";
import styles from "./rewards.module.css";

type Props = { art: RewardId; title: string; status: string; label: string; disabled: boolean; onClaim: () => void };

export default function RewardCard({ art, title, status, label, disabled, onClaim }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.cardTop}><span>{status}</span><GiftIcon /></div>
      <div className={styles.art}>{ART[art]}</div>
      <h2>{title}</h2>
      <button disabled={disabled} data-timer={label !== "Claim"} onClick={onClaim}>{label}</button>
    </article>
  );
}
