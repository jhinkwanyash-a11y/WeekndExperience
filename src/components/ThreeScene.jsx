import { useEffect, useRef, useCallback } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import styles from './ThreeScene.module.css'

/* ─── Geometry factory ─── */
const GEOMETRIES = {
  sphere_wire: () => new THREE.SphereGeometry(2.2, 22, 22),
  box:         () => new THREE.BoxGeometry(2.4, 2.4, 2.4),
  torusKnot:   () => new THREE.TorusKnotGeometry(1.6, 0.45, 120, 18),
  icosahedron: () => new THREE.IcosahedronGeometry(2.2, 0),
  sphere_low:  () => new THREE.SphereGeometry(2.0, 6, 6),
  torus:       () => new THREE.TorusGeometry(1.9, 0.55, 18, 100),
  torus_thin:  () => new THREE.TorusGeometry(2.1, 0.12, 8, 100),
  octahedron:  () => new THREE.OctahedronGeometry(2.2, 0),
}

export default function ThreeScene({ currentEra, isMode3D, mousePos, eras }) {
  const canvasRef    = useRef(null)
  const rendererRef  = useRef(null)
  const sceneRef     = useRef(null)
  const cameraRef    = useRef(null)
  const mainGroupRef = useRef(null)
  const mainMeshRef  = useRef(null)
  const haloMeshRef  = useRef(null)
  const particlesRef = useRef(null)
  const lightsRef    = useRef({})
  const extrasRef    = useRef({ sbSecondary: null, dawnRings: [] })
  const clockRef     = useRef(0)
  const frameRef     = useRef(null)
  const mouseRef     = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const prevEraRef   = useRef(-1)

  /* ══ INIT THREE.JS ══ */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x050505, 1)
    rendererRef.current = renderer

    /* Scene */
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050505, 0.07)
    sceneRef.current = scene

    /* Camera */
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, 8)
    cameraRef.current = camera

    /* Lights */
    const ambient = new THREE.AmbientLight(0x111111, 1)
    scene.add(ambient)

    const keyLight = new THREE.PointLight(0xcccccc, 3, 25)
    keyLight.position.set(4, 5, 6)
    scene.add(keyLight)

    const fillLight = new THREE.PointLight(0x333333, 2, 20)
    fillLight.position.set(-5, -3, 3)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight(0x222222, 1.5, 15)
    rimLight.position.set(0, -5, -5)
    scene.add(rimLight)

    lightsRef.current = { ambient, keyLight, fillLight, rimLight }

    /* Main material */
    const mainMat = new THREE.MeshPhongMaterial({
      color: 0xcccccc,
      emissive: 0x111111,
      specular: 0xffffff,
      shininess: 80,
      wireframe: true,
      transparent: true,
      opacity: 0.88,
    })

    /* Halo material */
    const haloMat = new THREE.MeshPhongMaterial({
      color: 0xcccccc,
      transparent: true,
      opacity: 0.04,
      wireframe: false,
      side: THREE.BackSide,
    })

    /* Meshes */
    const mainGeo   = GEOMETRIES.sphere_wire()
    const mainMesh  = new THREE.Mesh(mainGeo, mainMat)
    const haloMesh  = new THREE.Mesh(mainGeo.clone(), haloMat)
    haloMesh.scale.setScalar(1.38)

    const mainGroup = new THREE.Group()
    mainGroup.add(mainMesh)
    mainGroup.add(haloMesh)
    scene.add(mainGroup)

    mainGroupRef.current = mainGroup
    mainMeshRef.current  = mainMesh
    haloMeshRef.current  = haloMesh

    /* Starboy secondary mesh */
    const sbSecondary = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.2, 0),
      new THREE.MeshPhongMaterial({
        color: 0x0548c6, transparent: true, opacity: 0.06, wireframe: true,
      })
    )
    sbSecondary.visible = false
    scene.add(sbSecondary)

    /* Dawn FM rings */
    const dawnRings = []
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.2 + i * 0.95, 0.04, 6, 90),
        new THREE.MeshPhongMaterial({
          color: i === 1 ? 0x00bfff : 0x7b2fbe,
          transparent: true,
          opacity: 0.28 - i * 0.07,
        })
      )
      ring.rotation.x = (i + 1) * 0.42
      ring.visible = false
      scene.add(ring)
      dawnRings.push(ring)
    }

    extrasRef.current = { sbSecondary, dawnRings }

    /* Particles */
    const N   = 2800
    const pos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 44
      pos[i * 3 + 1] = (Math.random() - 0.5) * 44
      pos[i * 3 + 2] = (Math.random() - 0.5) * 44
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const pMat = new THREE.PointsMaterial({
      size: 0.06, color: 0xcccccc,
      transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)
    particlesRef.current = particles

    /* Resize */
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize, { passive: true })

    /* Animate loop */
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      clockRef.current += 0.01

      const t   = clockRef.current
      const m   = mouseRef.current
      m.x += (m.tx - m.x) * 0.04
      m.y += (m.ty - m.y) * 0.04

      mainGroup.rotation.y = t * 0.25
      mainGroup.rotation.x = Math.sin(t * 0.18) * 0.18
      mainGroup.position.y = Math.sin(t * 0.5) * 0.26

      if (sbSecondary.visible) {
        sbSecondary.rotation.y = -t * 0.15
        sbSecondary.rotation.x = t * 0.08
      }

      dawnRings.forEach((r, i) => {
        if (r.visible) {
          r.rotation.y = t * (0.2 + i * 0.1) * (i % 2 === 0 ? 1 : -1)
          r.rotation.x = t * (0.15 + i * 0.05)
        }
      })

      camera.position.x += (m.x * 1.8 - camera.position.x) * 0.035
      camera.position.y += (m.y * 1.0 - camera.position.y) * 0.035
      camera.lookAt(0, 0, 0)

      particles.rotation.y = t * 0.04
      particles.rotation.x = t * 0.015

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
    }
  }, [])

  /* ══ SYNC MOUSE ══ */
  useEffect(() => {
    mouseRef.current.tx = mousePos.x * 2.2
    mouseRef.current.ty = mousePos.y * 1.2
  }, [mousePos])

  /* ══ ERA TRANSITION ══ */
  const transitionToEra = useCallback((idx) => {
    if (idx === prevEraRef.current) return
    prevEraRef.current = idx

    const era      = eras[idx]
    const mainMesh = mainMeshRef.current
    const haloMesh = haloMeshRef.current
    const group    = mainGroupRef.current
    const { keyLight } = lightsRef.current
    const { sbSecondary, dawnRings } = extrasRef.current
    const particles = particlesRef.current
    const scene   = sceneRef.current
    const renderer = rendererRef.current
    if (!mainMesh || !renderer || !scene) return

    /* Scale down → swap geometry → scale up */
    gsap.to(group.scale, {
      x: 0, y: 0, z: 0, duration: 0.35, ease: 'power2.in',
      onComplete: () => {
        mainMesh.geometry.dispose()
        haloMesh.geometry.dispose()
        const geo = GEOMETRIES[era.geometry]()
        mainMesh.geometry = geo
        haloMesh.geometry = geo.clone()
        mainMesh.material.wireframe = era.wireframe
        gsap.to(group.scale, { x: 1, y: 1, z: 1, duration: 0.75, ease: 'back.out(1.7)' })
      },
    })

    /* Halo pulse */
    setTimeout(() => {
      gsap.to(haloMesh.scale, {
        x: 1.55, y: 1.55, z: 1.55, duration: 0.6, ease: 'power2.out',
        onComplete: () =>
          gsap.to(haloMesh.scale, { x: 1.38, y: 1.38, z: 1.38, duration: 0.5 }),
      })
    }, 280)

    /* Extras visibility */
    sbSecondary.visible = idx === 3
    dawnRings.forEach((r) => { r.visible = idx === 6 })

    /* Color transitions */
    const mc = new THREE.Color(era.meshColor)
    const lc = new THREE.Color(era.lightColor)
    const pc = new THREE.Color(era.meshColor)

    gsap.to(mainMesh.material.color,   { r: mc.r, g: mc.g, b: mc.b, duration: 1.2 })
    gsap.to(haloMesh.material.color,   { r: mc.r, g: mc.g, b: mc.b, duration: 1.2 })
    gsap.to(keyLight.color,            { r: lc.r, g: lc.g, b: lc.b, duration: 1.5 })
    gsap.to(particles.material.color,  { r: pc.r, g: pc.g, b: pc.b, duration: 1.5 })

    /* Fog + clear color lerp */
    const fromBg = new THREE.Color()
    renderer.getClearColor(fromBg)
    const toBg   = new THREE.Color(era.sceneColor)
    const proxy  = { t: 0 }
    gsap.to(proxy, {
      t: 1, duration: 1.5, ease: 'power2.inOut',
      onUpdate: () => {
        const blended = fromBg.clone().lerp(toBg, proxy.t)
        renderer.setClearColor(blended, 1)
        scene.fog.color.copy(blended)
      },
    })
    scene.fog.density = era.fogDensity
  }, [eras])

  useEffect(() => {
    transitionToEra(currentEra)
  }, [currentEra, transitionToEra])

  /* ══ CAMERA Z on 3D mode ══ */
  useEffect(() => {
    const cam = cameraRef.current
    if (!cam) return
    gsap.to(cam.position, { z: isMode3D ? 5 : 8, duration: 1, ease: 'power2.inOut' })
  }, [isMode3D])

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.canvas} ${isMode3D ? styles.fullOpacity : styles.dimOpacity}`}
    />
  )
}
