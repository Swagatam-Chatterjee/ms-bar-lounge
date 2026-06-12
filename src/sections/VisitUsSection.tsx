import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '@/components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

export default function VisitUsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const items = el.querySelectorAll('.visit-animate')

    gsap.set(items, { opacity: 0, y: 50 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [])

  const LAT = 22.56773920000001
  const LNG = 88.35044954232939

  return (
    <section
      ref={sectionRef}
      id="visit"
      style={{
        background: '#070707',
        padding: '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* subtle glow background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 30% 20%, rgba(212,175,55,0.08), transparent 40%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-pad max-w-[1200px] mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <div>
            <div className="visit-animate">
              <SectionHeader
                label="VISIT US"
                headline="WHERE THE NIGHT COMES ALIVE"
              />
            </div>

            {/* ADDRESS CARD */}
            <div
              className="visit-animate"
              style={{
                marginTop: 32,
                padding: 24,
                borderRadius: 16,
                background:
                  'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                border: '1px solid rgba(212,175,55,0.15)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <p style={{ color: '#fff', fontSize: 16, lineHeight: 1.7 }}>
                3, Nawab Siraj-Ud-Daulah Sarani<br />
                Esplanade, Chowringhee North<br />
                Bow Barracks, Kolkata<br />
                West Bengal 700069
              </p>
            </div>

            {/* CONTACT */}
            <div className="visit-animate" style={{ marginTop: 28 }}>
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                📞{' '}
                <a href="tel:+919230996055" style={{ color: '#fff' }}>
                  +91 92309 96055
                </a>
              </p>

              <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>
                📸{' '}
                <a
                  href="https://instagram.com/msbarlounge"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#fff' }}
                >
                  @msbarlounge
                </a>
              </p>
            </div>

            {/* HOURS BADGE */}
            <div className="visit-animate" style={{ marginTop: 28 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: '1px solid rgba(212,175,55,0.3)',
                  color: '#d4af37',
                  fontSize: 12,
                  letterSpacing: '0.12em',
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#00ff88',
                    boxShadow: '0 0 10px #00ff88',
                  }}
                />
                LIVE NOW · OPEN TILL 11 PM
              </div>
            </div>

            {/* CTA */}
            <div
              className="visit-animate"
              style={{
                display: 'flex',
                gap: 12,
                marginTop: 36,
                flexWrap: 'wrap',
              }}
            >
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '12px 18px',
                  borderRadius: 10,
                  background: '#d4af37',
                  color: '#000',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                GET DIRECTIONS
              </a>

              <a
                href="tel:+919230996055"
                style={{
                  padding: '12px 18px',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                }}
              >
                RESERVE TABLE
              </a>
            </div>
          </div>

          {/* RIGHT - MAP CARD */}
          <div className="visit-animate">
            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid rgba(212,175,55,0.2)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                transform: 'translateY(0)',
                transition: '0.3s ease',
              }}
            >
              <iframe
                src={`https://www.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`}
                width="100%"
                height="420"
                style={{
                  border: 0,
                  filter: 'grayscale(70%) contrast(1.2) brightness(0.9)',
                }}
                loading="lazy"
                title="MS Bar Location"
              />
            </div>

            <p
              style={{
                marginTop: 14,
                fontSize: 12,
                color: 'rgba(255,255,255,0.4)',
                letterSpacing: '0.08em',
              }}
            >
              CLICK MAP TO EXPLORE LOCATION
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}