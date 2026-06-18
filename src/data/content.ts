export type PackageTier = {
  id: string
  name: string
  duration: string
  price: string
  roomType: string
  services: string[]
}

export type Room = {
  id: string
  name: string
  image: string
  facilities: string[]
  status: 'Available' | 'Reserved' | 'Fully Booked'
  price: string
}

export type ServiceItem = {
  title: string
  description: string
  category: 'Postpartum Recovery' | 'Baby Care Support' | 'Lactation Consultation' | 'Nutrition Planning' | 'Wellness Massage'
}

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Packages', to: '/packages' },
  { label: 'Rooms', to: '/rooms' },
  { label: 'Services', to: '/services' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
  { label: 'Login', to: '/login' },
]

export const packageTiers: PackageTier[] = [
  {
    id: 'silver',
    name: 'Silver Package',
    duration: '14 Days',
    price: 'RM 8,800',
    roomType: 'Standard Room',
    services: [
      '24/7 nurse observation',
      'Daily herbal postpartum care',
      'Lactation starter coaching',
      'Basic baby bathing support',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Package',
    duration: '28 Days',
    price: 'RM 16,800',
    roomType: 'Deluxe Room',
    services: [
      'Dedicated nurse care plan',
      'Advanced lactation consultation',
      'Nutrition planning + chef menu',
      'Twice-weekly wellness massage',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    duration: '40 Days',
    price: 'RM 29,800',
    roomType: 'Premium Suite',
    services: [
      'Private postnatal specialist rounds',
      'Premium nursery concierge support',
      'Daily therapeutic wellness session',
      'Family recovery and parenting coaching',
    ],
  },
]

export const rooms: Room[] = [
  {
    id: 'standard',
    name: 'Standard Room',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    facilities: ['Queen bed', 'Nursing chair', 'Air purifier', 'Smart TV'],
    status: 'Available',
    price: 'RM 420 / night',
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    facilities: ['King bed', 'Pantry counter', 'Baby bassinet', 'Soothing aroma setup'],
    status: 'Reserved',
    price: 'RM 620 / night',
  },
  {
    id: 'suite',
    name: 'Premium Suite',
    image:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    facilities: ['Suite lounge', 'Private nurse call panel', 'Family seating area', 'Spa shower'],
    status: 'Fully Booked',
    price: 'RM 920 / night',
  },
]

export const services: ServiceItem[] = [
  {
    category: 'Postpartum Recovery',
    title: 'Clinical Recovery Monitoring',
    description: 'Daily check-ins covering healing milestones, sleep quality, and maternal wellbeing.',
  },
  {
    category: 'Baby Care Support',
    title: 'Newborn Care Coaching',
    description: 'Hands-on support for swaddling, bathing, sleep rhythms, and early development routines.',
  },
  {
    category: 'Lactation Consultation',
    title: 'Lactation Success Program',
    description: 'Guided latch correction, feeding schedules, and confidence-building sessions.',
  },
  {
    category: 'Nutrition Planning',
    title: 'Mother-Centered Nutrition',
    description: 'Warm, restorative menus personalized for postpartum nourishment and recovery goals.',
  },
  {
    category: 'Wellness Massage',
    title: 'Therapeutic Wellness Massage',
    description: 'Gentle massage therapies to improve circulation, reduce stress, and support healing.',
  },
]

export const whyChooseUs = [
  {
    title: 'Hospital-Grade Care',
    description: 'Licensed nurses and postpartum experts supporting your journey around the clock.',
  },
  {
    title: '5-Star Boutique Comfort',
    description: 'Elegant private suites designed to help mothers rest deeply and recover beautifully.',
  },
  {
    title: 'Personalized Programs',
    description: 'Every stay is tailored to your delivery story, wellness needs, and family rhythm.',
  },
]

export const testimonials = [
  {
    name: 'Aina Rahman',
    quote:
      'Cozee Care felt like a luxury sanctuary. The nurses were incredibly kind, and I regained confidence as a new mom.',
  },
  {
    name: 'Melissa Tan',
    quote:
      'The recovery meals, lactation support, and calm environment made all the difference during my postpartum month.',
  },
  {
    name: 'Nurul Huda',
    quote:
      'I loved the premium service experience. Every detail was thoughtful and deeply comforting.',
  },
]

export const faqs = [
  {
    question: 'When should I book my stay?',
    answer: 'Most mothers reserve between weeks 20-32 of pregnancy to secure preferred package and room type.',
  },
  {
    question: 'Do you support C-section recovery?',
    answer: 'Yes. We provide specialized post-surgical care pathways guided by qualified healthcare professionals.',
  },
  {
    question: 'Can family members visit?',
    answer: 'Yes. We offer visiting windows and family-friendly lounge areas with infant-safe hygiene protocols.',
  },
]

export const contactDetails = {
  phone: '+60 12-888 6688',
  email: 'hello@cozeecare.com',
  address: '12 Serenity Avenue, Kuala Lumpur, Malaysia',
  whatsapp: 'https://wa.me/60128886688',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
  },
}
