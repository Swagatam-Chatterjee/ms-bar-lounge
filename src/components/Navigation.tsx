import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'HOME', href: '#hero' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'MENU', href: '#menu' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'RESERVE', href: '#visit' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full z-[100] transition-all duration-400"
        style={{
          background: scrolled ? 'rgba(0,0,0,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          height: '80px',
        }}
      >
        <div className="container-pad flex items-center justify-between h-full max-w-[var(--container-max)] mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span
              className="font-display text-white uppercase tracking-[0.02em]"
              style={{ fontSize: '28px' }}
            >
              MS
            </span>
            <span className="w-[1px] h-6 bg-[var(--gold)]" />
            <span className="text-caption uppercase text-[var(--gray)] tracking-[0.15em]">
              BAR & LOUNGE
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-nav uppercase text-white hover:text-[var(--gold)] transition-colors duration-300 bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#visit')}
              className="gold-btn-outline-gold"
            >
              BOOK A TABLE
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[6px] bg-transparent border-none cursor-pointer p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-[1px] bg-white transition-transform duration-300"
              style={{
                transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-[1px] bg-white transition-opacity duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-[1px] bg-white transition-transform duration-300"
              style={{
                transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[99] bg-black flex flex-col items-center justify-center gap-8 md:hidden">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="font-display text-display-l uppercase text-white hover:text-[var(--gold)] transition-colors duration-300 bg-transparent border-none cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('#visit')}
            className="gold-btn-filled mt-8"
          >
            BOOK A TABLE
          </button>
        </div>
      )}
    </>
  )
}
