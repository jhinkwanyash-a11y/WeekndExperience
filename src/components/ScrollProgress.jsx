import styles from './ScrollProgress.module.css'

export default function ScrollProgress({ progress, era }) {
  return (
    <div
      className={styles.bar}
      style={{
        height: `${progress * 100}%`,
        background: era.primary,
        boxShadow: `0 0 8px ${era.primary}`,
      }}
      aria-hidden="true"
    />
  )
}
