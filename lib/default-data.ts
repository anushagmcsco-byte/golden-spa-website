import { Service, Staff, Appointment, BlogPost, Enquiry, CompanyInfo } from '@/types/spa';

export const initialCompanyInfo: CompanyInfo = {
  name: "Golden Spa Dharwad",
  tagline: "Your Sanctuary of Ultimate Relaxation & Holistic Wellness",
  phone: "+91 98801 23456",
  whatsapp: "+919880123456",
  email: "contact@goldenspadharwad.com",
  address: "Near Jubilee Circle, PB Road, Karnataka University Post",
  city: "Dharwad",
  state: "Karnataka",
  pincode: "580003",
  hours: "Mon - Sun: 9:00 AM - 9:00 PM",
  socialLinks: {
    facebook: "https://facebook.com/goldenspadharwad",
    instagram: "https://instagram.com/goldenspa_dharwad",
    whatsapp: "https://wa.me/919880123456",
    twitter: "https://twitter.com/goldenspadharwad",
    youtube: "https://youtube.com/@goldenspadharwad",
    googleMaps: "https://maps.google.com/?q=Golden+Spa+Dharwad"
  }
};

export const initialServices: Service[] = [
  {
    id: "srv-1",
    name: "Balinese Deep Tissue Massage",
    category: "Massage",
    duration: "60 mins",
    price: 1800,
    description: "A vigorous full-body massage combining acupressure, reflexology, and aromatherapy to relieve deep-seated muscle tension.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: "srv-2",
    name: "Kerala Ayurvedic Abhyanga",
    category: "Ayurveda",
    duration: "75 mins",
    price: 2200,
    description: "Traditional warm herbal oil massage synchronized with your body's energy channels to detoxify and rejuvenate soul and body.",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: "srv-3",
    name: "24K Gold Facial Glow",
    category: "Facial",
    duration: "60 mins",
    price: 2500,
    description: "Luxurious facial treatment using pure 24-karat gold foil and botanical extracts to restore youthful radiance and collagen.",
    image: "https://images.unsplash.com/photo-1512290900672-ed2292f7c037?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: "srv-4",
    name: "Aromatherapy Stress Relief Massage",
    category: "Massage",
    duration: "60 mins",
    price: 1600,
    description: "Gentle yet effective massage using therapeutic essential oils extracted from calming lavender and chamomile flowers.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
    popular: false
  },
  {
    id: "srv-5",
    name: "Coffee & Walnut Body Scrub",
    category: "Body Scrub",
    duration: "45 mins",
    price: 1400,
    description: "Exfoliating treatment that buffs away dead skin cells, improves blood circulation, and leaves skin silky smooth.",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800",
    popular: false
  },
  {
    id: "srv-6",
    name: "Royal Couples Oasis Package",
    category: "Couples",
    duration: "120 mins",
    price: 4500,
    description: "Ultimate side-by-side relaxation featuring full body massage, organic facial, rose petal foot soak, and herbal steam bath.",
    image: "https://images.unsplash.com/photo-1531299204812-e6d44d9a185f?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: "srv-7",
    name: "Shirodhara Ayurvedic Therapy",
    category: "Ayurveda",
    duration: "60 mins",
    price: 2000,
    description: "Continuous gentle stream of warm medicated herbal oil on the forehead to calm the nervous system and cure insomnia.",
    image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c1?auto=format&fit=crop&q=80&w=800",
    popular: false
  },
  {
    id: "srv-8",
    name: "Hydra-Glow Deep Cleansing Facial",
    category: "Facial",
    duration: "50 mins",
    price: 1800,
    description: "Advanced hydration facial that extracts impurities and infuses moisture-rich serums for instant dewiness.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    popular: false
  }
];

export const initialStaff: Staff[] = [
  {
    id: "stf-1",
    name: "Priya Sharma",
    role: "Senior Lead Therapist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    bio: "With over 8 years of international spa expertise in Balinese and Swedish massage techniques, Priya ensures complete rejuvenation.",
    rating: 4.9,
    reviewsCount: 142,
    specialties: ["Deep Tissue", "Balinese", "Hot Stone"]
  },
  {
    id: "stf-2",
    name: "Dr. Rajesh Hegde",
    role: "Ayurvedic Practitioner",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    bio: "BAMS certified physician specializing in traditional Kerala Panchakarma, Shirodhara, and customized herbal wellness plans.",
    rating: 5.0,
    reviewsCount: 98,
    specialties: ["Abhyanga", "Shirodhara", "Panchakarma"]
  },
  {
    id: "stf-3",
    name: "Sneha Patil",
    role: "Skincare & Facial Expert",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
    bio: "Expert cosmetologist dedicated to customized skin health, anti-aging treatments, and organic botanical facials.",
    rating: 4.8,
    reviewsCount: 116,
    specialties: ["24K Gold Facial", "Hydra Glow", "Anti-Aging"]
  },
  {
    id: "stf-4",
    name: "Anand Kumar",
    role: "Wellness & Sports Masseuse",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    bio: "Specializes in relieving stubborn knots, athletic muscle recovery, and therapeutic pressure point stimulation.",
    rating: 4.9,
    reviewsCount: 84,
    specialties: ["Sports Massage", "Swedish", "Foot Reflexology"]
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: "apt-101",
    serviceId: "srv-1",
    serviceName: "Balinese Deep Tissue Massage",
    staffId: "stf-1",
    staffName: "Priya Sharma",
    customerName: "Vinayak Kulkarni",
    customerEmail: "vinayak@example.com",
    customerPhone: "+91 94481 12345",
    date: "2026-12-05",
    time: "11:00 AM",
    status: "Confirmed",
    notes: "Please focus on lower back tension.",
    createdAt: "2026-11-28 10:30 AM",
    totalPrice: 1800
  },
  {
    id: "apt-102",
    serviceId: "srv-2",
    serviceName: "Kerala Ayurvedic Abhyanga",
    staffId: "stf-2",
    staffName: "Dr. Rajesh Hegde",
    customerName: "Deepa Deshmukh",
    customerEmail: "deepa@example.com",
    customerPhone: "+91 97412 88888",
    date: "2026-12-06",
    time: "03:30 PM",
    status: "Pending",
    notes: "First time trying ayurveda.",
    createdAt: "2026-11-29 02:15 PM",
    totalPrice: 2200
  }
];

export const initialBlogs: BlogPost[] = [
  {
    id: "blg-1",
    title: "The Healing Power of Kerala Ayurvedic Abhyanga",
    slug: "healing-power-of-kerala-ayurvedic-abhyanga",
    excerpt: "Discover how warm herbal oils and synchronized strokes can eliminate toxins, calm your mind, and restore natural vitality.",
    content: "Ayurveda views the human body as a magnificent temple of energy. Abhyanga, the traditional oil massage, is not merely a physical rubdown; it is a profound ritual of self-care. By massaging warm herbal oils into the skin in the direction of arterial blood flow, toxins (Ama) are mobilized towards the digestive tract for elimination. Regular Abhyanga enhances blood circulation, nourishes the skin, promotes deep restorative sleep, and balances all three doshas (Vata, Pitta, and Kapha). At Golden Spa Dharwad, we use authentic medicated oils prepared according to ancient sacred texts.",
    category: "Ayurveda",
    author: "Dr. Rajesh Hegde",
    date: "Nov 24, 2026",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    readTime: "4 min read"
  },
  {
    id: "blg-2",
    title: "Why Regular Massages Are Essential for Stress Relief",
    slug: "why-regular-massages-are-essential-for-stress-relief",
    excerpt: "In today's fast-paced corporate and academic life in Dharwad, chronic stress wreaks havoc. Here is how professional spa therapy heals.",
    content: "Modern lifestyles demand endless hours sitting at desks, staring at screens, and dealing with deadlines. This creates chronic muscular tension in the neck, shoulders, and lower back. Professional spa massages trigger the parasympathetic nervous system, lowering cortisol (stress hormone) levels and boosting serotonin and dopamine. Scheduling just two sessions a month can drastically reduce anxiety, improve posture, prevent chronic pain, and boost mental clarity.",
    category: "Wellness",
    author: "Priya Sharma",
    date: "Nov 20, 2026",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
    readTime: "5 min read"
  },
  {
    id: "blg-3",
    title: "Achieving Radiant Skin with 24K Gold Facials",
    slug: "achieving-radiant-skin-with-24k-gold-facials",
    excerpt: "Unveil the secret behind celebrity-level glowing skin. How pure gold nanoparticles rejuvenate skin cells.",
    content: "Gold has been celebrated for centuries as a luxurious skincare secret, used by Cleopatra and ancient Eastern empresses. Modern dermatological science confirms that 24K gold nanoparticles have anti-inflammatory, antioxidant, and lymphatic-stimulating properties. They help transport oxygen deep into the skin layers, slow down collagen depletion, and give an immediate youthful luminosity. Experience our signature 24K Gold Facial at Golden Spa Dharwad for your upcoming special occasions.",
    category: "Skincare",
    author: "Sneha Patil",
    date: "Nov 15, 2026",
    image: "https://images.unsplash.com/photo-1512290900672-ed2292f7c037?auto=format&fit=crop&q=80&w=800",
    readTime: "3 min read"
  }
];

export const initialEnquiries: Enquiry[] = [
  {
    id: "enq-1",
    name: "Santosh Patil",
    email: "santosh@example.com",
    phone: "+91 94820 55555",
    subject: "Couples spa package inquiry",
    message: "Hello, do you offer weekend special discounts for anniversary couples bookings?",
    status: "New",
    createdAt: "2026-11-29 04:00 PM"
  },
  {
    id: "enq-2",
    name: "Meenakshi Joshi",
    email: "meenakshi@example.com",
    phone: "+91 99001 22334",
    subject: "Ayurvedic consultation timings",
    message: "Can I book Dr. Rajesh Hegde for a consultation before scheduling Panchakarma?",
    status: "Replied",
    createdAt: "2026-11-27 11:30 AM"
  }
];
