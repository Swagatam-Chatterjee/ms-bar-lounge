import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '@/components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const TAGS = [
  'Casual',
  'Cozy',
  'Trendy',
  'Live Music',
  'Rooftop',
  'Fireplace',
  'LGBTQ+ Friendly',
  'Family Friendly',
  'Groups',
  'Late Night',
]

export default function AtmosphereTagsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const tags = el.querySelectorAll('.atmos-tag')
    gsap.set(tags, { opacity: 0, y: 20 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(tags, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: {
            each: 0.05,
            from: 'random',
          },
          ease: 'expo.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--black)',
        padding: 'var(--space-2xl) 0',
        borderTop: '1px solid var(--white-10)',
      }}
    >
      <div className="container-pad max-w-[var(--container-max)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-12">
          {/* Left */}
          <SectionHeader
            label="THE VIBE"
            headline="FEEL THE / ATMOSPHERE"
            headlineClass="text-h2"
          />

          {/* Right - Tag Cloud */}
          <div className="flex flex-wrap gap-3 items-start content-start">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="atmos-tag inline-block px-5 py-2 text-sm transition-all duration-300 cursor-default"
                style={{
                  border: '1px solid var(--white-10)',
                  borderRadius: 0,
                  fontFamily: 'var(--font-body)',
                  color: 'var(--white-50)',
                  fontSize: '14px',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'var(--gold)'
                  el.style.color = 'var(--gold)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'var(--white-10)'
                  el.style.color = 'var(--white-50)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
