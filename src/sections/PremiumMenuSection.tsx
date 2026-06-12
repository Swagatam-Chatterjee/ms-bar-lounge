import { useState } from 'react'
import SectionHeader from '@/components/SectionHeader'

const MENU = {
  'Soups': [
    { name: 'Veg Manchow Soup', price: 126, desc: '' },
    { name: 'Veg Hot & Sour Soup', price: 126, desc: '' },
    { name: 'Chicken Clear Soup', price: 152, desc: '' },
    { name: 'Chicken Manchow Soup', price: 158, desc: '' },
  ],

  'Appetizers': [
    { name: 'Crispy Chilli Baby Corn', price: 216, desc: '' },
    { name: 'Paneer Schezwan', price: 220, desc: '' },
    { name: 'Drums of Heaven', price: 236, desc: '' },
    { name: 'Chicken Wings', price: 218, desc: '' },
    { name: 'Fish Finger', price: 302, desc: '' },
  ],

  'Main Course Veg': [
    { name: 'Paneer Butter Masala', price: 0, desc: '' },
    { name: 'Paneer Makhanwala', price: 0, desc: '' },
    { name: 'Dal Makhani', price: 298, desc: '' },
    { name: 'Malai Kofta', price: 316, desc: '' },
    { name: 'Veg Manchurian', price: 190, desc: '' },
  ],

  'Main Course Non-Veg': [
    { name: 'Chicken Tikka Masala', price: 338, desc: '' },
    { name: 'Chicken Kassa', price: 328, desc: '' },
    { name: 'Mutton Rogan Josh', price: 580, desc: '' },
    { name: 'Fish Curry', price: 368, desc: '' },
    { name: 'Chilli Chicken', price: 232, desc: '' },
  ],

  'Biryani & Rice': [
    { name: 'Chicken Biryani', price: 358, desc: '' },
    { name: 'Mutton Biryani', price: 488, desc: '' },
    { name: 'Veg Biryani', price: 276, desc: '' },
    { name: 'Steamed Rice', price: 180, desc: '' },
  ],

  'Breads': [
    { name: 'Tandoori Roti', price: 66, desc: '' },
    { name: 'Garlic Naan', price: 92, desc: '' },
    { name: 'Lachha Paratha', price: 92, desc: '' },
  ],

  'Chinese / Indo-Chinese': [
    { name: 'Schezwan Chicken', price: 230, desc: '' },
    { name: 'Hong Kong Fish', price: 356, desc: '' },
    { name: 'Chilli Prawn', price: 418, desc: '' },
    { name: 'Singapore Fried Rice', price: 264, desc: '' },
  ],
}

export default function PremiumMenuSection() {
  const categories = Object.keys(MENU)
  const [active, setActive] = useState(categories[0])

  return (
    <section
      id="menu"
      style={{
        background: '#0a0a0a',
        color: 'white',
        padding: '120px 0',
      }}
    >
      <div className="container-pad max-w-[1100px] mx-auto">
        <SectionHeader
          label="OUR MENU"
          headline="CRAFTED WITH FLAVOR & FIRE"
        />

        {/* CATEGORY TABS */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            padding: '30px 0',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '10px 16px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.12)',
                background:
                  active === cat ? 'white' : 'transparent',
                color: active === cat ? 'black' : 'white',
                whiteSpace: 'nowrap',
                fontSize: '13px',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* MENU ITEMS */}
        <div
          style={{
            marginTop: '40px',
            display: 'grid',
            gap: '18px',
            transition: 'all 0.4s ease',
          }}
        >
          {MENU[active].map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '18px 0',
                borderBottom:
                  '1px solid rgba(255,255,255,0.06)',
                opacity: 0.95,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 500,
                    letterSpacing: '0.2px',
                  }}
                >
                  {item.name}
                </div>

                {item.desc && (
                  <div
                    style={{
                      fontSize: '13px',
                      opacity: 0.6,
                      marginTop: '4px',
                      maxWidth: '600px',
                    }}
                  >
                    {item.desc}
                  </div>
                )}
              </div>

              {item.price > 0 && (
                <div
                  style={{
                    fontWeight: 500,
                    opacity: 0.9,
                  }}
                >
                  ₹{item.price}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}