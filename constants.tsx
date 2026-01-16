
import { Business, CategoryType, Offer } from './types';

export const BUSINESSES: Business[] = [
  {
    id: '1',
    name: 'Reliance Smart Bazaar',
    category: CategoryType.MALL,
    description: 'A massive shopping experience in the heart of Baramati.',
    rating: 4.5,
    image: 'https://picsum.photos/seed/mall1/800/600',
    location: 'Bhigwan Road, Baramati',
    contact: '+91 2112 123456',
    hasOffer: true,
    offerText: 'Flat 10% Off on Groceries'
  },
  {
    id: '2',
    name: 'Hotel Surya',
    category: CategoryType.HOTEL,
    description: 'The finest stay in Baramati with multi-cuisine dining.',
    rating: 4.8,
    image: 'https://picsum.photos/seed/hotel1/800/600',
    location: 'Pencil Chowk, Baramati',
    contact: '+91 2112 987654'
  },
  {
    id: '3',
    name: 'Ganesh Electronics',
    category: CategoryType.ELECTRONICS,
    description: 'Trusted retailer for all home appliances and gadgets.',
    rating: 4.2,
    image: 'https://picsum.photos/seed/elec1/800/600',
    location: 'Cinema Road, Baramati',
    contact: '+91 2112 555000',
    hasOffer: true,
    offerText: 'No Cost EMI available'
  },
  {
    id: '4',
    name: 'Shree Grocery Mart',
    category: CategoryType.GROCERY,
    description: 'Daily fresh vegetables and premium pulses.',
    rating: 4.6,
    image: 'https://picsum.photos/seed/grocery1/800/600',
    location: 'Indapur Road, Baramati',
    contact: '+91 2112 111222'
  },
  {
    id: '5',
    name: 'Baramati Central Mall',
    category: CategoryType.MALL,
    description: 'Premium brands and entertainment zone.',
    rating: 4.4,
    image: 'https://picsum.photos/seed/mall2/800/600',
    location: 'Jalochi, Baramati',
    contact: '+91 2112 333444'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'o1',
    businessId: '1',
    businessName: 'Reliance Smart Bazaar',
    title: 'Weekend Mega Sale',
    discount: 'UP TO 50% OFF',
    expiry: 'Valid till Sunday',
    imageUrl: 'https://picsum.photos/seed/offer1/400/300'
  },
  {
    id: 'o2',
    businessId: '3',
    businessName: 'Ganesh Electronics',
    title: 'Diwali Electronics Bash',
    discount: '₹2000 Cashback',
    expiry: 'Valid till 30th Nov',
    imageUrl: 'https://picsum.photos/seed/offer2/400/300'
  }
];
