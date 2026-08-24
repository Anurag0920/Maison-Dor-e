export interface Product {
  id: string;
  name: string;
  frenchName?: string;
  category: 'Viennoiserie' | 'Pâtisserie' | 'Specialty Coffee' | 'Artisan Bread' | 'Indian Creations';
  price: string;
  description: string;
  notes: string[];
  pairing: string;
  image: string;
  badge?: string;
  calories?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  frenchName?: string;
  description: string;
  price: string;
  tags?: ('Vegan' | 'GF' | 'Organic' | 'Signature' | 'Seasonal')[];
  originOrRoast?: string;
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
}

export interface Review {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  date: string;
  source: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Coffee' | 'Viennoiserie' | 'Pâtisserie' | 'Atmosphere';
  image: string;
  caption: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  image: string;
}

export interface BakingScheduleItem {
  time: string;
  name: string;
  frenchName: string;
  description: string;
  items: string[];
  status: 'Dawn First Bake' | 'Mid-Morning Batch' | 'Afternoon Warmth' | 'Evening Treats';
}

export interface FarmPartner {
  id: string;
  ingredient: string;
  partnerName: string;
  region: string;
  country: string;
  story: string;
  image: string;
  badge: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  frenchTitle: string;
  bio: string;
  image: string;
  signatureSpecialty: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Menu & Dietary' | 'Reservations & Events' | 'Atmosphere';
  question: string;
  answer: string;
}

export interface PressFeature {
  id: string;
  publication: string;
  headline: string;
  excerpt: string;
  date: string;
  linkText: string;
}
