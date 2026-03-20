import { useState } from 'react'
import styles from './AlbumCover.module.css'

function FallbackArt({ id, era }) {
  switch (id) {
    case 'trilogy':
      return (
        <div className={`${styles.fallback} ${styles.trilogy}`}>
          <div className={styles.triCircle} />
          <div className={styles.triFace} />
          <div className={styles.triLines} />
          <span className={styles.fallbackLabel} style={{ color: 'rgba(220,220,220,0.45)' }}>XO / 2011</span>
        </div>
      )
    case 'kissland':
      return (
        <div className={`${styles.fallback} ${styles.kissland}`}>
          <div className={styles.klGrid} />
          <div className={styles.klGlow} />
          <div className={styles.klRing} />
          <div className={styles.klRing} />
          <div className={styles.klRing} />
          <span className={styles.fallbackLabel} style={{ color: 'rgba(0,255,127,0.5)' }}>KISS LAND / 2013</span>
        </div>
      )
    case 'bbtm':
      return (
        <div className={`${styles.fallback} ${styles.bbtm}`}>
          <div className={styles.bbtmBeam} />
          <div className={styles.bbtmFloor} />
          <div className={styles.bbtmFigure} />
          <span className={styles.fallbackLabelTop} style={{ color: 'rgba(255,230,0,0.45)' }}>BBTM / 2015</span>
        </div>
      )
    case 'starboy':
      return (
        <div className={`${styles.fallback} ${styles.starboy}`}>
          <div className={styles.sbCross} />
          <div className={styles.sbRing} />
          <div className={styles.sbRing} />
          <div className={styles.sbRing} />
          <span className={styles.fallbackLabel} style={{ color: 'rgba(225,4,48,0.6)' }}>STARBOY / 2016</span>
        </div>
      )
    case 'mdm':
      return (
        <div className={`${styles.fallback} ${styles.mdm}`}>
          <div className={styles.mdmOrb} />
          <div className={styles.mdmOrb2} />
          <span className={styles.fallbackLabel} style={{ color: 'rgba(212,80,10,0.6)', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}>
            MDM / 2018
          </span>
        </div>
      )
    case 'afterhours':
      return (
        <div className={`${styles.fallback} ${styles.afterhours}`}>
          <div className={styles.ahCity} />
          <div className={styles.ahBuildings}>
            {[60, 75, 50, 85, 55, 70, 45].map((h, i) => (
              <div key={i} className={styles.ahBuilding} style={{ height: `${h}%`, width: i === 3 ? '30px' : `${12 + (i % 3) * 6}px` }} />
            ))}
          </div>
          <div className={styles.ahFigure} />
          <span className={styles.ahNeon}>AFTER HOURS</span>
        </div>
      )
    case 'dawnfm':
      return (
        <div className={`${styles.fallback} ${styles.dawnfm}`}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={styles.dfmWave} style={{ animationDelay: `${i * 0.75}s` }} />
          ))}
          <div className={styles.dfmDot} />
          <span className={styles.fallbackLabel} style={{ color: 'rgba(123,47,190,0.7)' }}>
            103.5 DAWN FM
          </span>
        </div>
      )
    case 'hut':
      return (
        <div className={`${styles.fallback} ${styles.hut}`}>
          <div className={styles.hutVert} />
          <div className={styles.hutHoriz} />
          <div className={styles.hutDrip} />
          <span className={styles.fallbackLabel} style={{ color: 'rgba(220,20,60,0.7)' }}>
            HUT / 2025
          </span>
        </div>
      )
    default:
      return <div className={styles.fallback} />
  }
}

export default function AlbumCover({ era }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className={styles.wrapper}
      style={{
        '--cover-primary': era.primary,
        '--cover-glow': era.glow,
        '--cover-border': era.borderColor,
        '--cover-shadow': era.shadowColor,
      }}
    >
      <div className={styles.glowRing} />
      <div className={styles.frame}>
        {!imgError ? (
          <img
            src={era.coverUrl}
            alt={era.title.replace('\n', ' ') + ' album cover'}
            className={styles.img}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <FallbackArt id={era.id} era={era} />
        )}
        <div className={styles.tint} style={{ background: era.overlayTint }} />
      </div>
      <div className={styles.cornerTL} style={{ borderColor: era.primary }} />
      <div className={styles.cornerBR} style={{ borderColor: era.primary }} />
    </div>
  )
}
