import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const items = el.querySelectorAll('.hero-animate')
    gsap.set(items, { opacity: 0, y: 40 })

    const timer = setTimeout(() => {
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'expo.out',
      })
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', background: 'var(--black)' }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/images/bar-hero-interior.jpg"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* Hero Content */}
      <div
        className="absolute left-0 z-10"
        style={{
          bottom: '12vh',
          paddingLeft: 'var(--container-pad)',
          maxWidth: '900px',
        }}
      >
        <h1
           className="hero-animate font-display uppercase text-white"
           style={{
            textShadow: '0 2px 40px rgba(0,0,0,0.5)',
           fontSize: 'clamp(72px, 10vw, 180px)',
           lineHeight: '0.92',
            letterSpacing: '-0.03em',
           maxWidth: '900px',
  }}
>
  WHERE THE
  <br />
  CITY
  <br />
  UNWINDS
</h1>

        <p
          className="hero-animate text-body-l mt-8"
          style={{ color: 'var(--white-50)', maxWidth: '400px' }}
        >
          Cocktails. Cuisine. Kolkata's Finest.
        </p>

        <div className="hero-animate flex flex-wrap gap-4 mt-8">
          <button onClick={() => scrollTo('#visit')} className="gold-btn-filled">
            RESERVE NOW
          </button>
          <button onClick={() => scrollTo('#menu')} className="gold-btn-outline">
            VIEW MENU
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-3"
      >
        <span className="text-caption uppercase" style={{ color: 'var(--gray)' }}>
          SCROLL
        </span>
        <span
          className="block w-[1px] bg-[var(--gold)]"
          style={{
            height: '40px',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>
    </section>
  )
}
