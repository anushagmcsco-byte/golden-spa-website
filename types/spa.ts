export interface Service {
  id: string;
  name: string;
  category: 'Massage' | 'Ayurveda' | 'Facial' | 'Body Scrub' | 'Couples';
  duration: string; // e.g. "60 mins"
  price: number; // in INR
  description: string;
  image: string;
  popular?: boolean;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  specialties: string[];
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  staffId: string;
  staffName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  notes?: string;
  createdAt: string;
  totalPrice: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'Replied';
  createdAt: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  hours: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    whatsapp: string;
    twitter: string;
    youtube: string;
    googleMaps: string;
  };
}
