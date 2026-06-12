import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SectionHeader from '@/components/SectionHeader'

const COCKTAILS = [
  {
    image: '/images/cocktail-1.jpg',
    name: 'OLD FASHIONED',
    desc: 'Bourbon, bitters, sugar, orange peel',
    story: 'THE CLASSIC',
    storyDesc: 'Our signature Old Fashioned, barrel-aged 30 days',
  },
  {
    image: '/images/cocktail-2.jpg',
    name: 'ESPRESSO MARTINI',
    desc: 'Vodka, espresso, coffee liqueur',
    story: 'THE PICK-ME-UP',
    storyDesc: 'Locally roasted espresso with premium vodka',
  },
  {
    image: '/images/cocktail-3.jpg',
    name: 'WHISKY SOUR',
    desc: 'Bourbon, lemon, sugar, egg white',
    story: 'THE CITRUS KISS',
    storyDesc: 'Fresh-pressed lemon with house bourbon blend',
  },
  {
    image: '/images/cocktail-4.jpg',
    name: 'MS MULE',
    desc: 'Vodka, ginger beer, lime, mint',
    story: 'THE REFRESHER',
    storyDesc: 'Ginger beer and lime over crushed ice',
  },
  {
    image: '/images/cocktail-5.jpg',
    name: 'KOLKATA SUNSET',
    desc: 'Rum, pineapple, grenadine, lime',
    story: 'THE TROPICAL',
    storyDesc: 'Bengal rum with fresh island flavors',
  },
]


export default function CocktailCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const textRow1Ref = useRef<HTMLDivElement>(null)
  const textRow2Ref = useRef<HTMLDivElement>(null)
  const isAnimating = useRef(false)

  const rollText = (targetBlocks: HTMLDivElement[], direction: 'next' | 'prev') => {
    const vHeight = 48
    const animSpeed = 0.8
    const ease = 'power3.inOut'

    if (direction === 'next') {
      const currentActive = targetBlocks.find((b) => b.classList.contains('active'))
      if (currentActive) {
        currentActive.classList.remove('active')
        const nextEl = currentActive.nextElementSibling as HTMLDivElement
        if (nextEl) {
          nextEl.classList.add('active')
        } else {
          targetBlocks[0].classList.add('active')
        }
      }

      gsap.to(targetBlocks, {
        y: `-=${vHeight}`,
        duration: animSpeed,
        ease,
        onComplete: () => {
          const firstEl = targetBlocks.find((b) => {
            const rect = b.getBoundingClientRect()
            const parentRect = b.parentElement!.getBoundingClientRect()
            return rect.top < parentRect.top - vHeight / 2
          })
          if (firstEl && firstEl.parentElement) {
            firstEl.parentElement.appendChild(firstEl)
            gsap.set(targetBlocks, { y: `+=${vHeight}` })
          }
        },
      })
    } else {
      const currentActive = targetBlocks.find((b) => b.classList.contains('active'))
      if (currentActive) {
        currentActive.classList.remove('active')
        const prevEl = currentActive.previousElementSibling as HTMLDivElement
        if (prevEl) {
          prevEl.classList.add('active')
        } else {
          targetBlocks[targetBlocks.length - 1].classList.add('active')
        }
      }

      const lastEl = targetBlocks[targetBlocks.length - 1]
      if (lastEl.parentElement) {
        lastEl.parentElement.prepend(lastEl)
        gsap.set(targetBlocks, { y: `-=${vHeight}` })
      }

      gsap.to(targetBlocks, {
        y: `+=${vHeight}`,
        duration: animSpeed,
        ease,
      })
    }
  }

  const goTo = (direction: 'next' | 'prev') => {
    if (isAnimating.current) return
    isAnimating.current = true

    const newIndex =
      direction === 'next'
        ? (activeIndex + 1) % COCKTAILS.length
        : (activeIndex - 1 + COCKTAILS.length) % COCKTAILS.length

    setActiveIndex(newIndex)

    if (textRow1Ref.current) {
      const blocks = Array.from(
        textRow1Ref.current.querySelectorAll<HTMLDivElement>('.carousel-text-block')
      )
      rollText(blocks, direction)
    }
    if (textRow2Ref.current) {
      const blocks = Array.from(
        textRow2Ref.current.querySelectorAll<HTMLDivElement>('.carousel-text-block')
      )
      rollText(blocks, direction)
    }

    setTimeout(() => {
      isAnimating.current = false
    }, 800)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      goTo('next')
    }, 4000)
    return () => clearInterval(interval)
  }, [activeIndex])

  return (
    <section
      id="menu"
      style={{
        background: 'var(--gray-dark)',
        padding: 'var(--space-3xl) 0',
      }}
    >
      <div className="container-pad max-w-[var(--container-max)] mx-auto">
        <SectionHeader label="SIGNATURE POURS" headline="DRINKS THAT / DEFINE US" />
      </div>

      {/* Carousel */}
      <div
        className="relative mt-16"
        style={{ height: '600px', padding: '0 40px' }}
      >
        <div className="flex items-center justify-between h-full max-w-[var(--container-max)] mx-auto">
          {/* Prev Button */}
          <button
            onClick={() => goTo('prev')}
            className="gold-btn-outline-gold z-10 hidden md:flex items-center justify-center"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              flexShrink: 0,
              margin: '0 24px',
              padding: 0,
            }}
          >
            <svg viewBox="0 0 50 9.4" width="20" height="20">
              <path
                d="M0,4.7 L49.2,4.7 M43.3,0.3 L49.2,4.7 L43.3,9"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            </svg>
          </button>

          {/* Image Area */}
          <div
            className="relative w-full h-full overflow-hidden flex-shrink"
            style={{ maxWidth: '400px', margin: '0 auto' }}
          >
            {COCKTAILS.map((cocktail, i) => (
              <div
                key={cocktail.name}
                className="absolute inset-0 transition-opacity duration-700"
                style={{
                  opacity: i === activeIndex ? 1 : 0,
                  transitionTimingFunction: 'cubic-bezier(0.85, 0, 0.15, 1)',
                }}
              >
                <img
                  src={cocktail.image}
                  alt={cocktail.name}
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.8)' }}
                />
                {/* Name overlay */}
                <div className="absolute bottom-6 left-6 right-16">
                  <h3 className="font-display text-h2 text-white uppercase">
                    {cocktail.name}
                  </h3>
                </div>
                {/* Plus CTA */}
                <div
                  className="absolute bottom-6 right-6 w-10 h-10 rounded-full border border-[var(--gold)] flex items-center justify-center text-[var(--gold)] text-xl"
                >
                  +
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => goTo('next')}
            className="gold-btn-outline-gold z-10 hidden md:flex items-center justify-center"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              flexShrink: 0,
              margin: '0 24px',
              padding: 0,
            }}
          >
            <svg
              viewBox="0 0 50 9.4"
              width="20"
              height="20"
              style={{ transform: 'rotate(180deg)' }}
            >
              <path
                d="M0,4.7 L49.2,4.7 M43.3,0.3 L49.2,4.7 L43.3,9"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Text Carousel */}
      <div
        className="w-full text-center mt-12 pointer-events-none"
        style={{
          fontFamily: '"Bebas Neue", sans-serif',
          position: 'relative',
        }}
      >
        {/* Row 1 - Names */}
        <div
          className="overflow-hidden relative mx-auto"
          style={{
  height: '48px',
  maxWidth: '500px',
  position: 'relative',
}}
        >
          <div ref={textRow1Ref} className="relative w-full">
            {COCKTAILS.map((c, i) => (
              <div
                key={c.name}
                className={`carousel-text-block absolute w-full left-0 flex flex-col justify-center items-center transition-colors duration-500 ${
                  i === 0 ? 'active' : ''
                }`}
                style={{
                     height: '48px',
                     top: `${i * 48}px`,
                      color: i === activeIndex ? '#FFFFFF' : '#C9A962',
                        }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: '28px',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  {c.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Descriptions */}
        <div
          className="overflow-hidden relative mx-auto mt-2"
         style={{
  height: '48px',
  maxWidth: '600px',
  position: 'relative',
}}
        >
          <div ref={textRow2Ref} className="relative w-full">
            {COCKTAILS.map((c, i) => (
              <div
                key={c.name + '-desc'}
                className={`carousel-text-block absolute w-full left-0 flex flex-col justify-center items-center transition-colors duration-500 ${
                  i === 0 ? 'active' : ''
                }`}
                style={{
                       height: '48px',
                       top: `${i * 48}px`,
                       color: i === activeIndex ? '#FFFFFF' : '#C9A962',
                        }}
              >
                <p
                  style={{
                    margin: 0,
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '14px',
                    textTransform: 'none',
                    letterSpacing: 0,
                    color: 'rgba(255, 255, 255, 0.5)',
                    marginTop: '4px',
                  }}
                >
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {COCKTAILS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (i !== activeIndex) {
                  goTo(i > activeIndex ? 'next' : 'prev')
                }
              }}
              className="w-2 h-2 rounded-full border transition-all duration-300 cursor-pointer pointer-events-auto"
              style={{
                borderColor: 'var(--gray)',
                background: i === activeIndex ? 'var(--gold)' : 'transparent',
              }}
            />
          ))}
        </div>
      </div>

      {/* Mobile buttons */}
      <div className="flex md:hidden justify-center gap-4 mt-8">
        <button onClick={() => goTo('prev')} className="gold-btn-outline-gold">
          PREV
        </button>
        <button onClick={() => goTo('next')} className="gold-btn-outline-gold">
          NEXT
        </button>
      </div>
    </section>
  )
}
