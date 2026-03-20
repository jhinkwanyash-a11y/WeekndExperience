import { useState, useEffect, useCallback, useRef } from 'react'
import ERAS from './data/eras'
import ThreeScene from './components/ThreeScene'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import EraSection from './components/EraSection'
import Footer from './components/Footer'
import Grain from './components/Grain'
import CursorGlow from './components/CursorGlow'
import ViewToggle from './components/ViewToggle'
import ScrollProgress from './components/ScrollProgress'
import styles from './App.module.css'

export default function App() {
  const [currentEra, setCurrentEra] = useState(0)
  const [isMode3D, setIsMode3D] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const observerRef = useRef(null)

  /* ── Mouse tracking ── */
  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      })
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  /* ── Scroll progress ── */
  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(total > 0 ? window.scrollY / total : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* ── Era detection via IntersectionObserver ── */
  const sectionRefs = useRef([])

  const registerSection = useCallback((el, idx) => {
    if (el) sectionRefs.current[idx] = el
  }, [])

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.era, 10)
            if (!isNaN(idx)) setCurrentEra(idx)
          }
        })
      },
      { threshold: 0.35, rootMargin: '-5% 0px' }
    )

    sectionRefs.current.forEach((el) => {
      if (el) observerRef.current.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  /* ── Apply era CSS vars to :root ── */
  useEffect(() => {
    const era = ERAS[currentEra]
    const root = document.documentElement
    root.style.setProperty('--era-primary', era.primary)
    root.style.setProperty('--era-secondary', era.secondary)
    root.style.setProperty('--era-accent', era.accent)
    root.style.setProperty('--era-glow', era.glow)
    root.style.setProperty('--era-bg', era.bg)
    root.style.setProperty('--era-border', era.borderColor)
    root.style.setProperty('--era-shadow', era.shadowColor)
  }, [currentEra])

  const scrollToEra = useCallback((idx) => {
    sectionRefs.current[idx]?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const scrollToFirst = useCallback(() => {
    sectionRefs.current[0]?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className={`${styles.app} ${isMode3D ? styles.mode3d : ''}`}>
      <Grain />
      <CursorGlow mousePos={mousePos} era={ERAS[currentEra]} />
      <ScrollProgress progress={scrollProgress} era={ERAS[currentEra]} />

      {/* Three.js canvas — always mounted, opacity controlled via CSS */}
      <ThreeScene
        currentEra={currentEra}
        isMode3D={isMode3D}
        mousePos={mousePos}
        eras={ERAS}
      />

      {/* 3D mode label */}
      {isMode3D && (
        <div className={styles.hint3d}>
          <span style={{ color: ERAS[currentEra].primary, textShadow: `0 0 40px ${ERAS[currentEra].primary}` }}>
            {ERAS[currentEra].title.replace('\n', ' ')}
          </span>
          <small>DRAG TO ROTATE · SCROLL TO EXPLORE</small>
        </div>
      )}

      <NavBar
        eras={ERAS}
        currentEra={currentEra}
        onDotClick={scrollToEra}
      />

      <ViewToggle
        isMode3D={isMode3D}
        onToggle={() => setIsMode3D((v) => !v)}
        era={ERAS[currentEra]}
      />

      <div
        className={styles.content}
        style={{ opacity: isMode3D ? 0 : 1, pointerEvents: isMode3D ? 'none' : 'auto' }}
      >
        <Hero onEnter={scrollToFirst} />

        {ERAS.map((era, i) => (
          <EraSection
            key={era.id}
            era={era}
            ref={(el) => registerSection(el, i)}
            isActive={currentEra === i}
            flip={i % 2 !== 0}
          />
        ))}

        <Footer />
      </div>
    </div>
  )
}
