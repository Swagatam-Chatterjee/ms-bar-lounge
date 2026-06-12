import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '@/components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '9+', label: 'YEARS OF SERVICE' },
  { value: '4.9', label: 'GOOGLE RATING' },
  { value: '1175+', label: 'HAPPY REVIEWS' },
]

export default function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const items = el.querySelectorAll('.intro-animate')
    gsap.set(items, { opacity: 0, y: 60 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative"
      style={{
        background: 'var(--black)',
        padding: 'var(--section-gap) 0',
      }}
    >
      <div className="container-pad max-w-[var(--container-max)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 lg:gap-[var(--space-2xl)]">
          {/* Left Column */}
          <div className="flex flex-col">
            <div className="intro-animate">
              <SectionHeader
                label="ABOUT MS"
                headline="AN EVENING / AT MS IS MORE / THAN A NIGHT OUT"
              />
            </div>

            <p
              className="intro-animate text-body-l mt-8"
              style={{ color: 'var(--white-50)', maxWidth: '480px' }}
            >
              Nestled in the heart of Esplanade, MS Bar and Lounge has been
              Kolkata's premier destination for crafted cocktails, live music,
              and unforgettable evenings since 2015. Our bartenders don't just
              mix drinks — they curate experiences.
            </p>

            {/* Stats Row */}
            <div className="intro-animate flex flex-wrap items-center gap-0 mt-12">
              {STATS.map((stat, i) => (
                <div key={stat.label} className="flex items-center">
                  <div className="flex flex-col items-start pr-6 lg:pr-10">
                    <span className="font-display text-h2 text-white">
                      {stat.value}
                    </span>
                    <span
                      className="text-caption uppercase mt-1"
                      style={{ color: 'var(--gray)' }}
                    >
                      {stat.label}
                    </span>
                  </div>
                  {i < STATS.length - 1 && (
                    <span
                      className="block w-[1px] bg-[var(--gold)] mr-6 lg:mr-10"
                      style={{ height: '40px' }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:mt-[var(--space-xl)]">
            <div className="intro-animate">
              <img
                src="/images/bar-interior-2.jpg"
                alt="MS Bar and Lounge Interior"
                className="w-full object-cover"
                style={{
                  aspectRatio: '3/4',
                  border: '1px solid var(--gold-25)',
                }}
              />
              <div className="flex items-center gap-2 mt-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="var(--gold)"
                    >
                      <path d="M7 0l1.76 3.57 3.94.57-2.85 2.78.67 3.92L7 9.12l-3.52 1.72.67-3.92L1.3 4.14l3.94-.57L7 0z" />
                    </svg>
                  ))}
                </div>
                <span className="text-caption" style={{ color: 'var(--gray)' }}>
                  Rated 4.9 on Google · 1,175 reviews
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
