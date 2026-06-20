import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kohdkfbvaxughtbsefxe.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtvaGRrZmJ2YXh1Z2h0YnNlZnhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA2MTQ0MjIsImV4cCI6MjA2NjE5MDQyMn0.0kB3V0sRhbNN8Ora6q4MrW0P4_1T1tNSEJNXEs3tYus';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const DEFAULT_HERO = {
  id: 1,
  headline: 'WHERE THE / CITY / UNWINDS',
  subheadline: "Cocktails. Cuisine. Kolkata's Finest.",
  button_1_text: 'RESERVE NOW',
  button_1_link: '#visit',
  button_2_text: 'VIEW MENU',
  button_2_link: '#menu',
  background_image_url: '/images/bar-hero-interior.jpg',
  background_video_url: '/videos/hero-video.mp4',
  use_video: true,
  overlay_opacity: 50,
  text_alignment: 'left',
  text_vertical_position: 'bottom',
  text_color: '#FFFFFF'
};

const DEFAULT_ABOUT = {
  id: 1,
  headline: 'AN EVENING / AT MS IS MORE / THAN A NIGHT OUT',
  subheadline: 'ABOUT MS',
  description: "Nestled in the heart of Esplanade, MS Bar and Lounge has been Kolkata's premier destination for crafted cocktails, live music, and unforgettable evenings since 2015. Our bartenders don't just mix drinks — they curate experiences.",
  cta_text: 'LEARN MORE',
  cta_link: '#experience',
  image_url: '/images/bar-interior-2.jpg',
  image_alt: 'MS Bar and Lounge Interior'
};

const DEFAULT_ABOUT_STATS = [
  { label: 'YEARS OF SERVICE', value: '9+', sort_order: 0 },
  { label: 'GOOGLE RATING', value: '4.9', sort_order: 1 },
  { label: 'HAPPY REVIEWS', value: '1175+', sort_order: 2 }
];

const DEFAULT_COCKTAILS = [
  { name: 'Old Fashioned', description: 'Bourbon, bitters, sugar, orange peel', price: 450, image_url: '/images/cocktail-1.jpg', featured: true, status: 'active', sort_order: 0 },
  { name: 'Espresso Martini', description: 'Vodka, espresso, coffee liqueur', price: 500, image_url: '/images/cocktail-2.jpg', featured: true, status: 'active', sort_order: 1 },
  { name: 'Whisky Sour', description: 'Bourbon, lemon, sugar, egg white', price: 480, image_url: '/images/cocktail-3.jpg', featured: true, status: 'active', sort_order: 2 },
  { name: 'MS Mule', description: 'Vodka, ginger beer, lime, mint', price: 420, image_url: '/images/cocktail-4.jpg', featured: true, status: 'active', sort_order: 3 },
  { name: 'Kolkata Sunset', description: 'Rum, pineapple, grenadine, lime', price: 450, image_url: '/images/cocktail-5.jpg', featured: true, status: 'active', sort_order: 4 }
];

const DEFAULT_GALLERY = [
  { image_url: '/images/bar-interior-1.jpg', caption: 'Elegant main bar seating area', alt_text: 'Main Bar', featured: true, media_type: 'image', sort_order: 0 },
  { image_url: '/images/bar-interior-2.jpg', caption: 'Cozy and intimate lounge corners', alt_text: 'Lounge Seating', featured: true, media_type: 'image', sort_order: 1 },
  { image_url: '/images/cocktail-1.jpg', caption: 'Crafted cocktails mixed to perfection', alt_text: 'Cocktail Mixing', featured: true, media_type: 'image', sort_order: 2 },
  { image_url: '/images/terrace-view.jpg', caption: 'Rooftop dining with city view', alt_text: 'Rooftop Terrace', featured: true, media_type: 'image', sort_order: 3 },
  { image_url: '/images/live-music.jpg', caption: 'Acoustic sessions and live band performances', alt_text: 'Live Band', featured: true, media_type: 'image', sort_order: 4 },
  { image_url: '/images/dining-plate.jpg', caption: 'Gourmet plates curated by our head chef', alt_text: 'Gourmet Dining', featured: true, media_type: 'image', sort_order: 5 }
];

const DEFAULT_TESTIMONIALS = [
  { reviewer_name: 'Priya Sharma', quote: 'The cocktails are absolutely phenomenal. MS has become our weekly tradition.', source: 'Google Review', rating: 5, featured: true },
  { reviewer_name: 'Arjun Mehta', quote: 'Best rooftop seating in Kolkata. The ambience, the music, the food — everything is perfect.', source: 'Google Review', rating: 5, featured: true },
  { reviewer_name: 'Riya & Karan', quote: 'We celebrated our anniversary here and it was magical. The staff made us feel so special.', source: 'Instagram', rating: 5, featured: true },
  { reviewer_name: 'Vikram Singh', quote: 'The Old Fashioned here is the best in the city. True craftsmanship in every glass.', source: 'Zomato Review', rating: 5, featured: true }
];

const DEFAULT_MENU = [
  // Soups
  { name: 'Veg Manchow Soup', price: 126, description: '', category: 'Soups', available: true, sort_order: 0 },
  { name: 'Veg Hot & Sour Soup', price: 126, description: '', category: 'Soups', available: true, sort_order: 1 },
  { name: 'Chicken Clear Soup', price: 152, description: '', category: 'Soups', available: true, sort_order: 2 },
  { name: 'Chicken Manchow Soup', price: 158, description: '', category: 'Soups', available: true, sort_order: 3 },
  // Appetizers
  { name: 'Crispy Chilli Baby Corn', price: 216, description: '', category: 'Appetizers', available: true, sort_order: 4 },
  { name: 'Paneer Schezwan', price: 220, description: '', category: 'Appetizers', available: true, sort_order: 5 },
  { name: 'Drums of Heaven', price: 236, description: '', category: 'Appetizers', available: true, sort_order: 6 },
  { name: 'Chicken Wings', price: 218, description: '', category: 'Appetizers', available: true, sort_order: 7 },
  { name: 'Fish Finger', price: 302, description: '', category: 'Appetizers', available: true, sort_order: 8 },
  // Main Course Veg
  { name: 'Paneer Butter Masala', price: 280, description: '', category: 'Main Course Veg', available: true, sort_order: 9 },
  { name: 'Paneer Makhanwala', price: 290, description: '', category: 'Main Course Veg', available: true, sort_order: 10 },
  { name: 'Dal Makhani', price: 298, description: '', category: 'Main Course Veg', available: true, sort_order: 11 },
  { name: 'Malai Kofta', price: 316, description: '', category: 'Main Course Veg', available: true, sort_order: 12 },
  { name: 'Veg Manchurian', price: 190, description: '', category: 'Main Course Veg', available: true, sort_order: 13 },
  // Main Course Non-Veg
  { name: 'Chicken Tikka Masala', price: 338, description: '', category: 'Main Course Non-Veg', available: true, sort_order: 14 },
  { name: 'Chicken Kassa', price: 328, description: '', category: 'Main Course Non-Veg', available: true, sort_order: 15 },
  { name: 'Mutton Rogan Josh', price: 580, description: '', category: 'Main Course Non-Veg', available: true, sort_order: 16 },
  { name: 'Fish Curry', price: 368, description: '', category: 'Main Course Non-Veg', available: true, sort_order: 17 },
  { name: 'Chilli Chicken', price: 232, description: '', category: 'Main Course Non-Veg', available: true, sort_order: 18 },
  // Biryani & Rice
  { name: 'Chicken Biryani', price: 358, description: '', category: 'Biryani & Rice', available: true, sort_order: 19 },
  { name: 'Mutton Biryani', price: 488, description: '', category: 'Biryani & Rice', available: true, sort_order: 20 },
  { name: 'Veg Biryani', price: 276, description: '', category: 'Biryani & Rice', available: true, sort_order: 21 },
  { name: 'Steamed Rice', price: 180, description: '', category: 'Biryani & Rice', available: true, sort_order: 22 },
  // Breads
  { name: 'Tandoori Roti', price: 66, description: '', category: 'Breads', available: true, sort_order: 23 },
  { name: 'Garlic Naan', price: 92, description: '', category: 'Breads', available: true, sort_order: 24 },
  { name: 'Lachha Paratha', price: 92, description: '', category: 'Breads', available: true, sort_order: 25 },
  // Chinese / Indo-Chinese
  { name: 'Schezwan Chicken', price: 230, description: '', category: 'Chinese / Indo-Chinese', available: true, sort_order: 26 },
  { name: 'Hong Kong Fish', price: 356, description: '', category: 'Chinese / Indo-Chinese', available: true, sort_order: 27 },
  { name: 'Chilli Prawn', price: 418, description: '', category: 'Chinese / Indo-Chinese', available: true, sort_order: 28 },
  { name: 'Singapore Fried Rice', price: 264, description: '', category: 'Chinese / Indo-Chinese', available: true, sort_order: 29 }
];

const DEFAULT_SEO = {
  id: 1,
  meta_title: 'MS Bar & Lounge - Cocktails & Cuisine in Kolkata',
  meta_description: 'Experience the finest cocktails and cuisine at MS Bar & Lounge in Kolkata.',
  meta_keywords: 'cocktails, kolkata, bar, lounge, restaurant, dining, rooftop',
  og_title: 'MS Bar & Lounge',
  og_description: "Kolkata's Premier Nightlife Destination",
  og_image_url: '/images/bar-hero-interior.jpg',
  og_type: 'website',
  robots_index: true,
  schema_type: 'Bar',
  google_business_url: 'https://maps.google.com/?cid=1234567890'
};

const DEFAULT_SITE_SETTINGS = {
  id: 1,
  restaurant_name: 'MS Bar & Lounge',
  tagline: "Kolkata's Premier Nightlife Destination",
  phone: '+91 92309 96055',
  email: 'info@msbarandlounge.com',
  address: '3, Nawab Siraj-Ud-Daulah Sarani, Esplanade, Bow Barracks, Kolkata, West Bengal 700069',
  google_maps_embed: 'https://www.google.com/maps?q=22.56773920000001,88.35044954232939&z=17&output=embed',
  latitude: 22.56773920000001,
  longitude: 88.35044954232939,
  logo_url: '/images/logo.png',
  primary_color: '#C9A962'
};

const DEFAULT_EVENTS = [
  { title: 'Acoustic Wednesdays', description: 'Unwind with unplugged soulful sets by Kolkata\'s top indie artists.', event_date: '2026-06-17', start_time: '20:00', end_time: '23:00', status: 'upcoming', cta_text: 'Reserve Now', cta_link: '#visit', image_url: '/images/live-music.jpg' },
  { title: 'Saturday Electric Beats', description: 'Dance the night away under the stars with our guest resident DJ.', event_date: '2026-06-20', start_time: '21:00', end_time: '01:00', status: 'upcoming', cta_text: 'Reserve Now', cta_link: '#visit', image_url: '/images/rooftop-seating.jpg' },
  { title: 'Whiskey & Jazz Masterclass', description: 'An exclusive tasting journey pairing single malts with smooth live jazz.', event_date: '2026-06-25', start_time: '19:00', end_time: '22:00', status: 'upcoming', cta_text: 'Buy Passes', cta_link: '#visit', image_url: '/images/bar-interior-1.jpg' }
];

async function seed() {
  console.log('Starting Supabase database seeding process...');

  try {
    // 1. Hero Content
    const { data: heroData, error: heroCheckErr } = await supabase.from('hero_content').select('id');
    if (!heroCheckErr && heroData.length === 0) {
      const { error: heroInsErr } = await supabase.from('hero_content').insert(DEFAULT_HERO);
      if (heroInsErr) throw heroInsErr;
      console.log('✓ Seeded hero_content');
    } else {
      console.log('- hero_content already has data');
    }

    // 2. About Content
    const { data: aboutData, error: aboutCheckErr } = await supabase.from('about_content').select('id');
    if (!aboutCheckErr && aboutData.length === 0) {
      const { error: aboutInsErr } = await supabase.from('about_content').insert(DEFAULT_ABOUT);
      if (aboutInsErr) throw aboutInsErr;
      console.log('✓ Seeded about_content');
    } else {
      console.log('- about_content already has data');
    }

    // 3. About Stats
    const { data: statsData, error: statsCheckErr } = await supabase.from('about_stats').select('id');
    if (!statsCheckErr && statsData.length === 0) {
      const { error: statsInsErr } = await supabase.from('about_stats').insert(DEFAULT_ABOUT_STATS);
      if (statsInsErr) throw statsInsErr;
      console.log('✓ Seeded about_stats');
    } else {
      console.log('- about_stats already has data');
    }

    // 4. Cocktails
    const { data: cocktailsData, error: cocktailsCheckErr } = await supabase.from('cocktails').select('id');
    if (!cocktailsCheckErr && cocktailsData.length === 0) {
      const { error: cocktailsInsErr } = await supabase.from('cocktails').insert(DEFAULT_COCKTAILS);
      if (cocktailsInsErr) throw cocktailsInsErr;
      console.log('✓ Seeded cocktails');
    } else {
      console.log('- cocktails already has data');
    }

    // 5. Gallery Images
    const { data: galleryData, error: galleryCheckErr } = await supabase.from('gallery_images').select('id');
    if (!galleryCheckErr && galleryData.length === 0) {
      const { error: galleryInsErr } = await supabase.from('gallery_images').insert(DEFAULT_GALLERY);
      if (galleryInsErr) throw galleryInsErr;
      console.log('✓ Seeded gallery_images');
    } else {
      console.log('- gallery_images already has data');
    }

    // 6. Testimonials
    const { data: testimonialsData, error: testimonialsCheckErr } = await supabase.from('testimonials').select('id');
    if (!testimonialsCheckErr && testimonialsData.length === 0) {
      const { error: testimonialsInsErr } = await supabase.from('testimonials').insert(DEFAULT_TESTIMONIALS);
      if (testimonialsInsErr) throw testimonialsInsErr;
      console.log('✓ Seeded testimonials');
    } else {
      console.log('- testimonials already has data');
    }

    // 7. Menu Items
    const { data: menuData, error: menuCheckErr } = await supabase.from('menu_items').select('id');
    if (!menuCheckErr && menuData.length === 0) {
      const { error: menuInsErr } = await supabase.from('menu_items').insert(DEFAULT_MENU);
      if (menuInsErr) throw menuInsErr;
      console.log('✓ Seeded menu_items');
    } else {
      console.log('- menu_items already has data');
    }

    // 8. SEO Settings
    const { data: seoData, error: seoCheckErr } = await supabase.from('seo_settings').select('id');
    if (!seoCheckErr && seoData.length === 0) {
      const { error: seoInsErr } = await supabase.from('seo_settings').insert(DEFAULT_SEO);
      if (seoInsErr) throw seoInsErr;
      console.log('✓ Seeded seo_settings');
    } else {
      console.log('- seo_settings already has data');
    }

    // 9. Site Settings
    const { data: siteData, error: siteCheckErr } = await supabase.from('site_settings').select('id');
    if (!siteCheckErr && siteData.length === 0) {
      const { error: siteInsErr } = await supabase.from('site_settings').insert(DEFAULT_SITE_SETTINGS);
      if (siteInsErr) throw siteInsErr;
      console.log('✓ Seeded site_settings');
    } else {
      console.log('- site_settings already has data');
    }

    // 10. Events
    const { data: eventsData, error: eventsCheckErr } = await supabase.from('events').select('id');
    if (!eventsCheckErr && eventsData.length === 0) {
      const { error: eventsInsErr } = await supabase.from('events').insert(DEFAULT_EVENTS);
      if (eventsInsErr) throw eventsInsErr;
      console.log('✓ Seeded events');
    } else {
      console.log('- events already has data');
    }

    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Fatal error during database seeding:', error);
  }
}

seed();
