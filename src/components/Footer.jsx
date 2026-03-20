import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.rule} />
      <h2 className={styles.title}>THE WEEKND</h2>
      <p className={styles.sub}>ABEL TESFAYE &nbsp;·&nbsp; XO &nbsp;·&nbsp; 2011 — 2025</p>
      <p className={styles.tiny}>Eight eras. One journey.</p>
    </footer>
  )
}
