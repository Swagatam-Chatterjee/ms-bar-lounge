import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ShiftLineSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const shiftTl = gsap.timeline({
      defaults: { duration: 1, ease: 'power3.inOut' },
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=200%',
        scrub: 1,
        pin: true,
      },
    })

    shiftTl
      .to('.shift-line', { x: '100vw' }, 0)
      .to('.shift-line-content', { clipPath: 'inset(0% 0)' }, 0.5)
      .to('.shift-line-content', { clipPath: 'inset(50% 0)' }, 1.5)
      .to('.shift-line-static.top', { x: '100%' }, 1)
      .to('.shift-line-static.bottom', { x: '-100%' }, 1)

    return () => {
      shiftTl.kill()
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="shift-line-section"
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        background: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Main Sweep Line */}
      <div
        className="shift-line-wrapper"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      >
        <div
          className="shift-line"
          style={{
            position: 'absolute',
            top: '50%',
            left: '-100vw',
            width: '100vw',
            height: '2px',
            background: '#C9A962',
            transform: 'translateY(-50%)',
          }}
        />
      </div>

      {/* Static Lines */}
      <div
        className="shift-line-wrapper-static"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      >
        <div
          className="shift-line-static top"
          style={{
            position: 'absolute',
            left: 0,
            top: '25%',
            width: '100%',
            height: '2px',
            background: '#C9A962',
            transform: 'translateX(-100%)',
          }}
        />
        <div
          className="shift-line-static bottom"
          style={{
            position: 'absolute',
            left: 0,
            top: '75%',
            width: '100%',
            height: '2px',
            background: '#C9A962',
            transform: 'translateX(100%)',
          }}
        />
      </div>

      {/* Content Overlay */}
      <div
        className="shift-line-content"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(201, 169, 98, 0.25)',
          clipPath: 'inset(50% 0)',
        }}
      >
        <h1
          className="shift-line-heading"
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: 'clamp(80px, 10vw, 160px)',
            color: '#000000',
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            textAlign: 'center',
            lineHeight: 0.85,
          }}
        >
          THE MS EXPERIENCE
        </h1>
      </div>
    </section>
  )
}
