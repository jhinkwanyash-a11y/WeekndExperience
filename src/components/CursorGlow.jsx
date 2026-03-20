import { useEffect, useRef } from 'react'
import styles from './CursorGlow.module.css'

export default function CursorGlow({ mousePos, era }) {
  const ref = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return
      ref.current.style.left = e.clientX + 'px'
      ref.current.style.top  = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div
      ref={ref}
      className={styles.glow}
      style={{
        background: `radial-gradient(circle, ${era.primary} 0%, transparent 68%)`,
      }}
      aria-hidden="true"
    />
  )
}
