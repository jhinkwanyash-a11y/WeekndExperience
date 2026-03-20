import styles from './ViewToggle.module.css'

export default function ViewToggle({ isMode3D, onToggle, era }) {
  return (
    <button
      className={styles.btn}
      onClick={onToggle}
      style={{
        '--toggle-primary': era.primary,
        '--toggle-glow': era.glow,
        '--toggle-border': era.borderColor,
      }}
    >
      <span className={styles.icon}>◈</span>
      <span className={styles.label}>{isMode3D ? 'EXIT 3D' : 'ENTER 3D'}</span>
    </button>
  )
}
