import styles from "./profile.module.css";
import { ICONS } from "./ProfileIcons";

type Props = { icon: keyof typeof ICONS; label: string; extra?: React.ReactNode; info?: string; open?: boolean; onClick?: () => void; children?: React.ReactNode };

export default function ProfileRow({ icon, label, extra, info, open, onClick, children }: Props) {
  return (
    <div>
      <div className={styles.row}>
        <span className={styles.icon}>{ICONS[icon]}</span>
        {onClick ? <button className={styles.label} aria-expanded={open} onClick={onClick}>{label}</button> : <span className={styles.label}>{label}</span>}
        {extra}
        {onClick && <button className={styles.arrow} aria-label={`Open ${label}`} data-open={open} onClick={onClick}>›</button>}
      </div>
      {open && <div className={styles.panel}>{info}{children}</div>}
    </div>
  );
}
