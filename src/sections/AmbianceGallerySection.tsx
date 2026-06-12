import { useState } from 'react'
import SectionHeader from '@/components/SectionHeader'

const IMAGES = [
  { src: '/images/bar-interior-1.jpg' },
  { src: '/images/bar-interior-2.jpg' },
  { src: '/images/cocktail-1.jpg' },
  { src: '/images/terrace-view.jpg' },
  { src: '/images/live-music.jpg' },
  { src: '/images/dining-plate.jpg' },
]

export default function AmbianceGallerySection() {
  const [index, setIndex] = useState(0)

  const VISIBLE = 4
  const MAX_INDEX = Math.max(0, IMAGES.length - VISIBLE)

  const next = () => {
    setIndex((prev) => Math.min(prev + 1, MAX_INDEX))
  }

  const prev = () => {
    setIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <section
      id="gallery"
      style={{
        background: 'var(--black)',
        padding: 'var(--space-3xl) 0',
        overflow: 'hidden',
      }}
    >
      <div className="container-pad max-w-[var(--container-max)] mx-auto">
        <SectionHeader
          label="THE SPACE"
          headline="WHERE MEMORIES / ARE MADE"
        />
      </div>

      {/* VIEWPORT */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          overflow: 'hidden',
          padding: '40px 0',
        }}
      >
        {/* TRACK */}
        <div
          style={{
            display: 'flex',
            transform: `translateX(-${index * 25}%)`,
            transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {IMAGES.map((img, i) => {
            const isActive =
              i >= index && i < index + VISIBLE

            return (
              <div
                key={img.src}
                style={{
                  flex: '0 0 25%',
                  padding: '0 12px',
                  transition: 'all 500ms ease',
                }}
              >
                <div
                  style={{
                    height: '360px',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    position: 'relative',
                    transform: isActive
                      ? 'scale(1)'
                      : 'scale(0.92)',
                    opacity: isActive ? 1 : 0.35,
                    filter: isActive
                      ? 'brightness(1)'
                      : 'brightness(0.7)',
                    transition: 'all 500ms ease',
                  }}
                >
                  <img
                    src={img.src}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />

                  {/* subtle fade overlay for premium look */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.25), transparent)',
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* LEFT BUTTON */}
        <button
          onClick={prev}
          disabled={index === 0}
          style={{
            position: 'absolute',
            left: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.6)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            cursor: index === 0 ? 'not-allowed' : 'pointer',
            opacity: index === 0 ? 0.3 : 1,
          }}
        >
          ‹
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={next}
          disabled={index === MAX_INDEX}
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.6)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            cursor:
              index === MAX_INDEX ? 'not-allowed' : 'pointer',
            opacity: index === MAX_INDEX ? 0.3 : 1,
          }}
        >
          ›
        </button>
      </div>
    </section>
  )
}