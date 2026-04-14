import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

import '../styles/ChromaGrid.css'

function normalizeTag(tag) {
  if (typeof tag === 'string') {
    return { label: tag, color: '#94a3b8' }
  }
  return tag
}

function getSlides(item) {
  if (item.media?.length) return item.media
  if (item.screenshots?.length) return item.screenshots
  const fallback = [item.image, item.hoverImage].filter(Boolean)
  return fallback.length ? fallback : []
}

function BabylonCursorHint({ visible, x, y }) {
  return (
    <div
      className={`babylon-cursor-hint ${visible ? 'is-visible' : ''}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      aria-hidden="true"
    >
      <span>CLICK ME!</span>
    </div>
  )
}

function ChromaProjectCard({ item, onCardMove }) {
  const slides = getSlides(item)
  const isVideoCard = item.mediaType === 'video'
  const isBabylon = item.title === 'Echos Of Babylon VR Experience'

  const [activeIndex, setActiveIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  const videoRefs = useRef([])

  const goToNext = useCallback(() => {
    if (slides.length <= 1) return
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (!isVideoCard) return
    const currentVideo = videoRefs.current[activeIndex]
    if (!currentVideo) return

    currentVideo.currentTime = 0
    const playPromise = currentVideo.play()
    if (playPromise?.catch) {
      playPromise.catch(() => {})
    }
  }, [activeIndex, isVideoCard])

  useEffect(() => {
    if (isVideoCard || slides.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [isVideoCard, slides.length])

  useEffect(() => {
    return () => {
      videoRefs.current.forEach((video) => {
        if (video) video.pause()
      })
    }
  }, [])

  const handleMouseMove = (e) => {
    onCardMove?.(e)

    if (!isBabylon) return

    const viewport = e.currentTarget.querySelector('.chroma-img-viewport')
    if (!viewport) return

    const rect = viewport.getBoundingClientRect()
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleClick = () => {
    if (!isBabylon) return
    window.open('https://youtu.be/egLkLElD7l8', '_blank', 'noopener,noreferrer')
  }

  return (
    <article
      className={`chroma-card ${isBabylon ? 'chroma-card--babylon' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (isBabylon) setHovered(true)
      }}
      onMouseLeave={() => {
        if (isBabylon) setHovered(false)
      }}
      onClick={handleClick}
      style={{
        '--card-border': item.borderColor || 'transparent',
        '--card-gradient': item.gradient,
        '--card-glow': item.borderColor || '#fff',
      }}
    >
      <div className="chroma-img-viewport">
        {isVideoCard ? (
          <div className="chroma-media-stack">
            {slides.map((src, i) => (
              <video
                key={`${item.title}-video-${i}`}
                ref={(el) => {
                  videoRefs.current[i] = el
                }}
                className={`chroma-video ${i === activeIndex ? 'is-active' : ''}`}
                src={src}
                muted
                playsInline
                preload="metadata"
                onEnded={goToNext}
              />
            ))}
          </div>
        ) : (
          <div className="chroma-slides-track">
          {slides.map((src, i) => (
            <div
              key={`slide-${i}`}
              className={`chroma-image-fade ${i === activeIndex ? 'is-active' : ''}`}
            >
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
        )}

        {isBabylon && (
          <BabylonCursorHint visible={hovered} x={cursorPos.x} y={cursorPos.y} />
        )}
      </div>

      <footer className="chroma-info">
        <h3 className="chroma-title">{item.title}</h3>
        <p className="chroma-desc">{item.subtitle}</p>
        {item.tags?.length > 0 && (
          <ul className="chroma-tags" aria-label="Technologies">
            {item.tags.map((tag) => {
              const t = normalizeTag(tag)
              return (
                <li key={t.label} style={{ '--tag-accent': t.color }}>
                  {t.label}
                </li>
              )
            })}
          </ul>
        )}
      </footer>
    </article>
  )
}

function ChromaGrid({
  items,
  className = '',
  radius = 300,
  columns = 2,
  damping = 0.45,
  fadeOut = 0.6,
  ease = 'power3.out',
}) {
  const rootRef = useRef(null)
  const fadeRef = useRef(null)
  const setX = useRef(null)
  const setY = useRef(null)
  const pos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    setX.current = gsap.quickSetter(el, '--x', 'px')
    setY.current = gsap.quickSetter(el, '--y', 'px')
    const { width, height } = el.getBoundingClientRect()
    pos.current = { x: width / 2, y: height / 2 }
    setX.current(pos.current.x)
    setY.current(pos.current.y)
  }, [])

  const moveTo = (x, y) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x)
        setY.current?.(pos.current.y)
      },
      overwrite: true,
    })
  }

  const handleMove = (e) => {
    const el = rootRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    moveTo(e.clientX - r.left, e.clientY - r.top)
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true })
  }

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    })
  }

  const handleCardMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  if (!items?.length) {
    return null
  }

  return (
    <section className="projects-section">
      <h2 className="projects-title">Projects</h2>

      <div
        ref={rootRef}
        className={`chroma-grid ${className}`}
        style={{
          '--r': `${radius}px`,
          '--cols': columns,
        }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        {items.map((c, i) => (
          <ChromaProjectCard
            key={`${c.title}-${i}`}
            item={c}
            onCardMove={handleCardMove}
          />
        ))}

        <div className="chroma-overlay" aria-hidden="true" />
        <div ref={fadeRef} className="chroma-fade" aria-hidden="true" />
      </div>
    </section>
  )
}

export default ChromaGrid