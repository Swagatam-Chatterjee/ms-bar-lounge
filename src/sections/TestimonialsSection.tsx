import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '@/components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const TESTIMONIALS = [
  {
    quote:
      'The cocktails are absolutely phenomenal. MS has become our weekly tradition.',
    author: 'Priya Sharma',
    source: 'Google Review',
  },
  {
    quote:
      'Best rooftop seating in Kolkata. The ambience, the music, the food — everything is perfect.',
    author: 'Arjun Mehta',
    source: 'Google Review',
  },
  {
    quote:
      'We celebrated our anniversary here and it was magical. The staff made us feel so special.',
    author: 'Riya & Karan',
    source: 'Instagram',
  },
  {
    quote:
      'The Old Fashioned here is the best in the city. True craftsmanship in every glass.',
    author: 'Vikram Singh',
    source: 'Zomato Review',
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const items = el.querySelectorAll('.test-animate')
    gsap.set(items, { opacity: 0, y: 40 })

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
      style={{
        background: 'var(--gold-10)',
       padding: '80px 0 50px',
      }}
    >
      <div className="container-pad max-w-[800px] mx-auto text-center">
        <div className="test-animate">
          <SectionHeader
            label="WHAT GUESTS SAY"
            headline="STORIES FROM / OUR GUESTS"
            centered
          />
        </div>

        {/* Testimonial Carousel */}
        <div
           className="test-animate relative mt-14"
           style={{
            minHeight: '420px',
            paddingBottom: '40px',
            }}
>
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-700 ease-out"
              style={{
               opacity: i === active ? 1 : 0,
               transform:
                i === active
               ? 'translateX(0px)'
                : i < active
               ? 'translateX(-80px)'
               : 'translateX(80px)',
               transition:
               'opacity 700ms cubic-bezier(0.85,0,0.15,1), transform 700ms cubic-bezier(0.85,0,0.15,1)',
                pointerEvents: i === active ? 'auto' : 'none',
              }}
            >
              {/* Opening quote */}
<span
  className="font-display absolute"
  style={{
    color: 'var(--gold)',
    fontSize: 'clamp(34px, 4vw, 68px)',
    opacity: 0.18,
    top: '-40px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 0,
    lineHeight: 1,
    pointerEvents: 'none',
  }}
>
  "
</span>
              <h3
             className="text-h2 mt-4 italic"
              style={{
             fontFamily: 'var(--font-body)',
             fontWeight: 400,
              color: 'var(--white)',
             maxWidth: '850px',
              lineHeight: '1.15',
              marginBottom: '28px',
              fontSize: 'clamp(34px, 4vw, 68px)',
              position: 'relative',
              zIndex: 2,
             }}
>
                {t.quote}
              </h3>

              {/* Stars */}
              <div
  className="flex gap-1"
  style={{
    marginTop: '28px',
    position: 'relative',
    zIndex: 2,
  }}
>
                {[...Array(5)].map((_, j) => (
                  <svg
                    key={j}
                    width="16"
                    height="16"
                    viewBox="0 0 14 14"
                    fill="var(--gold)"
                  >
                    <path d="M7 0l1.76 3.57 3.94.57-2.85 2.78.67 3.92L7 9.12l-3.52 1.72.67-3.92L1.3 4.14l3.94-.57L7 0z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <p
               
  className="text-body font-medium text-white"
  style={{
    marginTop: '18px',
    position: 'relative',
    zIndex: 2,
    marginBottom: '2px',
  }}
>
               

                — {t.author}
              </p>
              <p className="text-caption mt-1" style={{ color: 'var(--gray)' }}>
                {t.source}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div
          className="test-animate flex justify-center gap-2"
          style={{ marginTop: 'var(--space-xl)' }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="w-2 h-2 rounded-full border transition-all duration-300 cursor-pointer"
              style={{
                borderColor: 'var(--gray)',
                background: i === active ? 'var(--gold)' : 'transparent',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
