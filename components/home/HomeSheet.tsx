import styles from "./home.module.css";

const CONTENT = {
  how: { title: "How to play", lines: [["Pick your points", "Choose an amount before the round starts."], ["Watch the climb", "The multiplier grows while the plane is in the air."], ["Cash out in time", "Leave before it flies away, or lose that entry."]] },
  facts: { title: "What you should know", lines: [["Free demo", "Play has no cash value."], ["No payment", "There is no deposit on this site."], ["Random results", "Rounds are made in your browser."]] },
  faq: { title: "Questions", lines: [["Do I need an account?", "No. Open the game and play."], ["Is progress saved?", "Not yet. A refresh starts a new session."], ["Can I predict a round?", "No. Earlier results do not change the next one."]] },
};

export type SheetName = keyof typeof CONTENT;

type Props = { name: SheetName; onSelect: (name: SheetName) => void; onClose: () => void };

export default function HomeSheet({ name, onSelect, onClose }: Props) {
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.sheet} role="dialog" aria-label={CONTENT[name].title} onClick={(e) => e.stopPropagation()}>
        <div className={styles.tabs}>
          {(Object.keys(CONTENT) as SheetName[]).map((key) => (
            <button key={key} className={key === name ? styles.active : ""} onClick={() => onSelect(key)}>
              {key === "how" ? "How to play" : key === "facts" ? "Facts" : "Questions"}
            </button>
          ))}
          <button aria-label="Close" onClick={onClose}>✕</button>
        </div>
        {CONTENT[name].lines.map(([title, text]) => (
          <p key={title}><b>{title}</b>{text}</p>
        ))}
      </div>
    </div>
  );
}
