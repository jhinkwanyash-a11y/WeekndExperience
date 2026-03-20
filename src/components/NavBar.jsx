import styles from './NavBar.module.css'

export default function NavBar({ eras, currentEra, onDotClick }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>THE WEEKND</div>

      <div className={styles.dots} role="navigation" aria-label="Era navigation">
        {eras.map((era, i) => (
          <button
            key={era.id}
            className={`${styles.dot} ${currentEra === i ? styles.active : ''}`}
            onClick={() => onDotClick(i)}
            aria-label={`Go to ${era.title.replace('\n', ' ')}`}
            data-label={era.title.replace('\n', ' ')}
            style={
              currentEra === i
                ? {
                    background: era.primary,
                    boxShadow: `0 0 10px ${era.primary}`,
                  }
                : {}
            }
          />
        ))}
      </div>
    </nav>
  )
}
