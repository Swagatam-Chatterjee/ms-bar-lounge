const FOOTER_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#visit' },
]

export default function FooterSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      style={{
        background: 'var(--black)',
        borderTop: '1px solid var(--white-10)',
        padding: 'var(--space-2xl) 0 var(--space-xl)',
      }}
    >
      <div className="container-pad max-w-[var(--container-max)] mx-auto">
        {/* Row 1 - Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1 - Brand */}
          <div>
            <span
              className="font-display text-white uppercase"
              style={{ fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 0.85 }}
            >
              MS
            </span>
            <p className="text-caption uppercase mt-2" style={{ color: 'var(--gray)' }}>
              BAR & LOUNGE
            </p>
            <p className="text-body mt-3" style={{ color: 'var(--white-50)' }}>
              Kolkata's Premier Nightlife Destination
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <p className="text-caption uppercase text-[var(--gold)] tracking-[0.15em] mb-4">
              QUICK LINKS
            </p>
            <div className="flex flex-col gap-3">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-body text-left bg-transparent border-none cursor-pointer transition-colors duration-300 hover:text-[var(--gold)]"
                  style={{ color: 'var(--white-50)' }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3 - Contact */}
          <div>
            <p className="text-caption uppercase text-[var(--gold)] tracking-[0.15em] mb-4">
              CONTACT
            </p>
            <div className="flex flex-col gap-3">
              <p className="text-body" style={{ color: 'var(--white-50)' }}>
                <a
                  href="tel:+919230996055"
                  className="hover:text-[var(--gold)] transition-colors duration-300"
                  style={{ color: 'var(--white-50)' }}
                >
                  +91 92309 96055
                </a>
              </p>
              <p className="text-body" style={{ color: 'var(--white-50)' }}>
                <a
                  href="https://instagram.com/msbarlounge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--gold)] transition-colors duration-300"
                  style={{ color: 'var(--white-50)' }}
                >
                  @msbarlounge
                </a>
              </p>
              <p className="text-body" style={{ color: 'var(--white-50)' }}>
                3, Nawab Siraj-Ud-Daulah Sarani,
                <br />
                Esplanade, Kolkata 700069
              </p>
              <a
                href="https://www.zomato.com/kolkata/ms-bar-and-lounge-esplanade/reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="text-body hover:text-[var(--gold)] transition-colors duration-300 mt-2"
                style={{ color: 'var(--gold)' }}
              >
                View on Zomato →
              </a>
            </div>
          </div>
        </div>

        {/* Row 2 - Divider */}
        <div
          className="w-full mt-16"
          style={{ height: '1px', background: 'var(--white-10)' }}
        />

        {/* Row 3 - Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8">
          <p className="text-caption" style={{ color: 'var(--gray)' }}>
            © 2024 MS Bar and Lounge. All rights reserved.
          </p>
          <p className="text-caption" style={{ color: 'var(--gray)' }}>
            Dine-in · Kerbside Pickup · No-contact Delivery
          </p>
          <p className="text-caption" style={{ color: 'var(--gray)' }}>
            LGBTQ+ Friendly · Accessibility Available
          </p>
        </div>
      </div>
    </footer>
  )
}
