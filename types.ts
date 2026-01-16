
export enum CategoryType {
  GROCERY = 'Grocery',
  MALL = 'Shopping Mall',
  ELECTRONICS = 'Electronics',
  HOTEL = 'Hotel',
  RESTAURANT = 'Restaurant',
  OFFERS = 'Special Offers'
}

export interface Business {
  id: string;
  name: string;
  category: CategoryType;
  description: string;
  rating: number;
  image: string;
  location: string;
  distance?: string;
  hasOffer?: boolean;
  offerText?: string;
  contact: string;
}

export interface Offer {
  id: string;
  businessId: string;
  businessName: string;
  title: string;
  discount: string;
  expiry: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
