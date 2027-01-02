import styles from "./home.module.css";

const STEPS = [
  ["Pick your points", "Choose an amount before the round starts."],
  ["Watch the climb", "The multiplier grows while the plane is in the air."],
  ["Cash out in time", "Leave before it flies away, or lose that entry."],
];

const FACTS = ["Free demo play, with no cash value", "No deposit or payment on this site", "Results are random and made in your browser"];

const QUESTIONS = [
  ["Do I need an account?", "No. You can open the game and play the demo right away."],
  ["Is my progress saved?", "Not yet. Refreshing the page starts a new session."],
  ["Can I predict the next round?", "No. Earlier results do not change the next one."],
];

export default function HomeSections() {
  return (
    <>
      <section className={styles.section} id="how">
        <h2>How to play</h2>
        <ol className={styles.steps}>
          {STEPS.map(([title, text]) => (
            <li key={title}><b>{title}</b><span>{text}</span></li>
          ))}
        </ol>
      </section>
      <section className={styles.section} id="facts">
        <h2>What you should know</h2>
        <ul className={styles.facts}>
          {FACTS.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
      </section>
      <section className={styles.section} id="faq">
        <h2>Questions</h2>
        {QUESTIONS.map(([question, answer]) => (
          <details key={question} className={styles.faq}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
