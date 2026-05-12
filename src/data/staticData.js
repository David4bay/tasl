// src/data/staticData.js

export const COLORS = {
  primary: '#1A3C2E',
  primaryLight: '#2D5A3F',
  accent: '#F5A623',
  accentLight: '#FFF8E7',
  background: '#FFFFFF',
  backgroundGray: '#F6F7F8',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#E5E7EB',
  verified: '#3B82F6',
  star: '#F5A623',
  topRatedBg: '#FFF3CD',
  topRatedText: '#856404',
  fastResponderBg: '#D1FAE5',
  fastResponderText: '#065F46',
  skeletonBase: '#E5E7EB',
  skeletonHighlight: '#F3F4F6',
};

export const popularServices = [
  { id: '1', name: 'Gardening Services', icon: '🌱' },
  { id: '2', name: 'House Cleaning', icon: '🏠' },
  { id: '3', name: 'Generator Repair', icon: '⚡' },
  { id: '4', name: 'Furniture Services', icon: '🛋️' },
  { id: '5', name: 'A.C Installation', icon: '❄️' },
  { id: '6', name: 'Pest Control', icon: '🐛' },
];

export const categories = [
  { id: '1', name: 'Carpenter', icon: '🔨' },
  { id: '2', name: 'Electrician', icon: '⚡' },
  { id: '3', name: 'Plumber', icon: '🔧' },
  { id: '4', name: 'Painter', icon: '🎨' },
  { id: '5', name: 'A.C Repair', icon: '❄️' },
  { id: '6', name: 'Cleaner', icon: '🧹' },
  { id: '7', name: 'Errands', icon: '📦' },
  { id: '8', name: 'Gen. Repair', icon: '⚙️' },
];

export const recentSearches = ['Carpenter', 'Electrician', 'Plumber'];

const jamesReviews = [
  { id: 'r1', name: 'Lara G.', initials: 'LG', date: '28/01/2026', rating: 5, comment: 'Excellent work! Very professional and completed the job on time. Highly recommend!' },
  { id: 'r2', name: 'Sam M.', initials: 'SM', date: '28/01/2026', rating: 5, comment: 'Great experience! The team was very responsive and delivered high-quality results.' },
  { id: 'r3', name: 'Jamie K.', initials: 'JK', date: '28/01/2026', rating: 5, comment: 'Impressive service! They exceeded my expectations and were a pleasure to work with.' },
  { id: 'r4', name: 'Alex S.', initials: 'AS', date: '28/01/2026', rating: 5, comment: 'Absolutely fantastic experience! The team was incredibly responsive and attentive.' },
  { id: 'r5', name: 'Daniel L.', initials: 'DL', date: '28/01/2026', rating: 5, comment: 'Great support throughout the process! They truly care about their clients.' },
  { id: 'r6', name: 'Patricia W.', initials: 'PW', date: '28/01/2026', rating: 5, comment: 'Wonderful to work with! They brought my vision to life seamlessly.' },
  { id: 'r7', name: 'Maria T.', initials: 'MT', date: '28/01/2026', rating: 5, comment: 'Highly recommend! They delivered on time and the quality was top-notch.' },
];

const nkechiReviews = [
  { id: 'r1', name: 'Lara G.', initials: 'LG', date: '28/01/2026', rating: 5, comment: 'Excellent work! Very professional and completed the job on time. Highly recommend!' },
  { id: 'r2', name: 'Sam M.', initials: 'SM', date: '28/01/2026', rating: 5, comment: 'Great experience! The team was very responsive and delivered high-quality results.' },
  { id: 'r3', name: 'Jamie K.', initials: 'JK', date: '28/01/2026', rating: 5, comment: 'Impressive service! They exceeded my expectations and were a pleasure to work with.' },
  { id: 'r4', name: 'Alex S.', initials: 'AS', date: '28/01/2026', rating: 5, comment: 'Absolutely fantastic experience! The team was incredibly responsive and attentive.' },
  { id: 'r5', name: 'Daniel L.', initials: 'DL', date: '28/01/2026', rating: 5, comment: 'Great support throughout the process! They truly care about their clients.' },
  { id: 'r6', name: 'Patricia W.', initials: 'PW', date: '28/01/2026', rating: 5, comment: 'Wonderful to work with! They brought my vision to life seamlessly.' },
  { id: 'r7', name: 'Maria T.', initials: 'MT', date: '28/01/2026', rating: 5, comment: 'Highly recommend! They delivered on time and the quality was top-notch.' },
];

const aliyuReviews = [
  { id: 'r1', name: 'Lara G.', initials: 'LG', date: '28/01/2026', rating: 4, comment: 'Good work overall, very happy with the result!' },
];

const sharedPriceList = [
  { service: 'Wig Installation', price: 'From ₦10,000' },
  { service: 'Wig Revamp', price: 'From ₦10,000' },
  { service: 'Frontal Installation', price: 'From ₦10,000' },
  { service: 'Natural Hair Styling', price: 'From ₦10,000' },
  { service: 'Knotless Braids', price: 'From ₦10,000' },
  { service: 'Natural Hair Styling 2', price: 'From ₦10,000' },
];

export const providers = [
  {
    id: '1',
    name: 'James Ibidapo',
    category: 'Carpenter',
    subCategory: 'Carpenter',
    location: 'Ikeja',
    locationArea: 'Ikeja',
    rating: 4.85,
    reviewCount: '1.2K',
    reviewList: jamesReviews,
    verified: true,
    topRated: true,
    fastResponder: true,
    avatar: null,
    experience: '4+ yrs',
    responseTime: '< 5 mins',
    jobsCompleted: 20,
    fromPrice: '₦10,000',
    lastSeen: '1hr Ago',
    about: 'Experienced carpenter specializing in custom furniture, home renovations, and woodworking projects. Committed to delivering high-quality craftsmanship with attention to detail.',
    skills: ['Cabinet Making', 'Deck Building', 'Wood Flooring', 'Custom Furniture', 'Home Renovation'],
    verifications: ['NIN Verified', 'BVN Verified', 'Address Verified', 'Business Verified', 'Insurance Verified'],
    availability: { days: 'Mon, Tue, Wed, Thur, Fri', hours: '08:00 - 18:00' },
    priceList: sharedPriceList,
    photos: [null, null, null, null, null, null],
  },
  {
    id: '2',
    name: 'Nkechi Blessing',
    category: 'Carpenter',
    subCategory: 'Hairdresser',
    location: 'Maryland',
    locationArea: 'Oshodi',
    rating: 4.85,
    reviewCount: '235',
    reviewList: nkechiReviews,
    verified: true,
    topRated: true,
    fastResponder: true,
    avatar: null,
    experience: '4+ yrs',
    responseTime: '< 5 mins',
    jobsCompleted: 20,
    fromPrice: '₦10,000',
    lastSeen: '1hr Ago',
    about: 'Experienced carpenter specializing in custom furniture, home renovations, and woodworking projects. Committed to delivering high-quality craftsmanship with attention to detail.',
    skills: ['Cabinet Making', 'Deck Building', 'Wood Flooring', 'Custom Furniture', 'Home Renovation'],
    verifications: ['NIN Verified', 'BVN Verified', 'Address Verified', 'Business Verified', 'Insurance Verified'],
    availability: { days: 'Mon, Tue, Wed, Thur, Fri', hours: '08:00 - 18:00' },
    priceList: sharedPriceList,
    photos: [null, null, null, null, null, null],
  },
  {
    id: '3',
    name: 'Aliyu Bayoko',
    category: 'Carpenter',
    subCategory: 'Carpenter',
    location: 'Yaba',
    locationArea: 'Yaba',
    rating: 4.85,
    reviewCount: '98',
    reviewList: aliyuReviews,
    verified: true,
    topRated: false,
    fastResponder: false,
    avatar: null,
    experience: '3+ yrs',
    responseTime: '< 10 mins',
    jobsCompleted: 15,
    fromPrice: '₦8,000',
    lastSeen: '1hr Ago',
    about: 'Skilled carpenter with years of experience in woodwork and home renovation.',
    skills: ['Cabinet Making', 'Wood Flooring', 'Home Renovation'],
    verifications: ['NIN Verified', 'BVN Verified', 'Address Verified'],
    availability: { days: 'Mon, Tue, Wed, Thur, Fri', hours: '09:00 - 17:00' },
    priceList: [
      { service: 'Basic Carpentry', price: 'From ₦8,000' },
      { service: 'Custom Furniture', price: 'From ₦15,000' },
    ],
    photos: [null, null, null],
  },
];

export const featuredProviders = [providers[0], providers[1]];
export const searchResults = providers;