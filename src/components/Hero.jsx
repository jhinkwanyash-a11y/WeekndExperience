import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ onEnter }) {
  const titleRef   = useRef(null)
  const contentRef = useRef(null)
  const heroRef    = useRef(null)

  useEffect(() => {
    /* Title parallax */
    gsap.to(titleRef.current, {
      yPercent: 32,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    /* Content fade out */
    gsap.to(contentRef.current, {
      opacity: 0,
      scale: 0.97,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: '38% top',
        end: '78% top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.bg} />
      <div className={styles.scanlines} aria-hidden="true" />

      <div className={styles.content} ref={contentRef}>
        <p className={styles.eyebrow}>Abel Tesfaye &nbsp;·&nbsp; Est. 2010 &nbsp;·&nbsp; Eight Eras</p>
        <h1 className={styles.title} ref={titleRef}>
          ENTER<br />THE<br />NIGHT
        </h1>
        <p className={styles.sub}>
          A cinematic journey through darkness, fame &amp; transformation
        </p>
        <button className={styles.cta} onClick={onEnter} aria-label="Begin the journey">
          ↓ &nbsp; BEGIN THE JOURNEY
        </button>
      </div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <span>scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
