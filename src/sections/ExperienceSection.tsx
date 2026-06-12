import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '@/components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    image: '/images/live-music.jpg',
    title: 'LIVE MUSIC NIGHTS',
    description:
      'From acoustic Wednesdays to electric weekends, live performances that set the mood.',
  },
  {
    image: '/images/rooftop-seating.jpg',
    title: 'ROOFTOP SEATING',
    description:
      "Open-air dining under the Kolkata sky. The city's most sought-after al fresco experience.",
  },
  {
    image: '/images/bar-interior-1.jpg',
    title: 'CRAFTED COCKTAILS',
    description:
      'Our mixologists blend heritage spirits with contemporary flair. Each drink tells a story.',
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const cards = el.querySelectorAll('.feature-card')
    gsap.set(cards, { opacity: 0, y: 80 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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
      id="experience"
      style={{
        background: 'var(--black)',
        padding: 'var(--space-3xl) 0 var(--space-2xl)',
      }}
    >
      <div className="container-pad max-w-[var(--container-max)] mx-auto">
        <SectionHeader
          label="WHAT WE OFFER"
          headline="EVERY DETAIL / CRAFTED FOR YOU"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="feature-card group cursor-pointer"
            >
              <div
                className="overflow-hidden"
                style={{ aspectRatio: '16/10' }}
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-[600ms]"
                  style={{
                    transitionTimingFunction:
                      'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.target as HTMLImageElement).style.transform =
                      'scale(1.05)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.target as HTMLImageElement).style.transform = 'scale(1)'
                  }}
                />
              </div>
              <h3 className="font-display text-h3 text-white mt-6 uppercase relative inline-block">
                {feature.title}
                <span
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--gold)] origin-left transition-transform duration-500"
                  style={{ transform: 'scaleX(0)' }}
                  ref={(el) => {
                    if (!el) return
                    const parent = el.parentElement
                    if (!parent) return
                    parent.addEventListener('mouseenter', () => {
                      el.style.transform = 'scaleX(1)'
                    })
                    parent.addEventListener('mouseleave', () => {
                      el.style.transform = 'scaleX(0)'
                    })
                  }}
                />
              </h3>
              <p
                className="text-body mt-3"
                style={{
                  color: 'var(--white-50)',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
