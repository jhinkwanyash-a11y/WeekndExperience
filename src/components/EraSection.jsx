import { forwardRef, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AlbumCover from './AlbumCover'
import styles from './EraSection.module.css'

gsap.registerPlugin(ScrollTrigger)

const EraSection = forwardRef(function EraSection({ era, isActive, flip }, ref) {
  const sectionRef = useRef(null)
  const textRef    = useRef(null)
  const coverRef   = useRef(null)
  const numRef     = useRef(null)

  const setRef = (el) => {
    sectionRef.current = el
    if (typeof ref === 'function') ref(el)
    else if (ref) ref.current = el
  }

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current?.querySelectorAll('.gsap-reveal') || [],
        { opacity: 0, y: 38 },
        { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.09,
          scrollTrigger: { trigger: textRef.current, start: 'top 86%', toggleActions: 'play none none none' } }
      )
      gsap.fromTo(
        coverRef.current,
        { opacity: 0, x: flip ? -45 : 45, scale: 0.94 },
        { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: coverRef.current, start: 'top 88%', toggleActions: 'play none none none' } }
      )
      gsap.to(numRef.current, {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [flip])

  const eraStyle = {
    '--era-primary':   era.primary,
    '--era-secondary': era.secondary,
    '--era-accent':    era.accent,
    '--era-glow':      era.glow,
    '--era-bg':        era.bg,
    '--era-border':    era.borderColor,
    '--era-shadow':    era.shadowColor,
  }

  return (
    <section
      ref={setRef}
      className={`${styles.section} ${isActive ? styles.active : ''}`}
      data-era={era.index}
      data-id={era.id}
      style={eraStyle}
    >
      <div className={styles.bgLayer} style={{ background: era.bg }} />
      <div className={styles.bgGlow} style={{ background: `radial-gradient(ellipse at ${flip ? '30%' : '70%'} 50%, ${era.glow} 0%, transparent 62%)` }} />
      <div ref={numRef} className={styles.bgNum} style={{ color: era.primary }}>{era.roman}</div>
      <div className={styles.topRule} style={{ background: era.primary }} />

      <div className={`${styles.grid} ${flip ? styles.flip : ''}`}>

        <div className={styles.textCol} ref={textRef}>
          <div className={`${styles.metaRow} gsap-reveal`}>
            <span className={styles.roman} style={{ color: era.primary }}>{era.roman}</span>
            <span className={styles.year} style={{ color: era.accent }}>— {era.year}</span>
          </div>

          <h2 className={`${styles.title} gsap-reveal`} style={{ color: era.primary, textShadow: `0 0 60px ${era.shadowColor}` }}>
            {era.title.split('\n').map((line, i) => (
              <span key={i} className={styles.titleLine}>{line}</span>
            ))}
          </h2>

          {era.subtitle && (
            <p className={`${styles.subtitle} gsap-reveal`} style={{ color: era.accent }}>{era.subtitle}</p>
          )}

          <p className={`${styles.albums} gsap-reveal`} style={{ color: era.accent }}>{era.albums}</p>

          <blockquote className={`${styles.quote} gsap-reveal`} style={{ color: era.primary, borderLeftColor: era.primary }}>
            "{era.quote}"
          </blockquote>

          <p className={`${styles.desc} gsap-reveal`}>{era.description}</p>

          <div className={`${styles.tracklist} gsap-reveal`}>
            {era.tracks.map((track, i) => (
              <div key={i} className={styles.track}>
                <span className={styles.trackNum} style={{ color: era.accent }}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.trackDash} style={{ color: era.accent }}>—</span>
                <span className={styles.trackName} style={{ '--hover-color': era.primary }}>{track}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visualCol} ref={coverRef}>
          <AlbumCover era={era} />
          <div className={styles.badge} style={{ color: era.primary, borderColor: era.borderColor }}>
            <span style={{ color: era.accent, fontSize: '0.5rem', letterSpacing: '0.3em', display: 'block' }}>ERA</span>
            <span style={{ fontSize: '1.8rem', lineHeight: 1, display: 'block' }}>{era.roman}</span>
            <span style={{ color: era.accent, fontSize: '0.5rem', letterSpacing: '0.2em', display: 'block' }}>{era.year}</span>
          </div>
        </div>

      </div>
    </section>
  )
})

export default EraSection
