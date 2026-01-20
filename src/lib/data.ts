import type { Property } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  if (!image) {
    // Fallback in case image is not found
    return { imageUrl: 'https://picsum.photos/seed/default/600/400', imageHint: 'house' };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Suburban Oasis',
    description: 'A beautiful and spacious modern house located in a quiet suburban neighborhood. Perfect for families, with a large backyard and a two-car garage. Close to schools and parks.',
    price: 750000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    location: 'Maple Creek',
    type: 'House',
    ...getImage('suburban-house'),
  },
  {
    id: '2',
    title: 'Stylish City Apartment',
    description: 'A chic and stylish apartment in the heart of the city. Features stunning city views from a private balcony, open-concept living, and access to a rooftop pool and gym.',
    price: 1200000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    location: 'Metropolis',
    type: 'Apartment',
    ...getImage('city-apartment'),
  },
  {
    id: '3',
    title: 'Luxury Villa with Pool',
    description: 'An exquisite luxury villa offering unparalleled comfort and style. This property boasts a private infinity pool, panoramic ocean views, and state-of-the-art amenities.',
    price: 3500000,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6000,
    location: 'Sunset Hills',
    type: 'Villa',
    ...getImage('luxury-villa'),
  },
  {
    id: '4',
    title: 'Cozy Countryside Cottage',
    description: 'A charming and cozy cottage nestled in the serene countryside. Features a beautiful garden, a warm fireplace, and rustic-chic interiors. The perfect escape from the city.',
    price: 450000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    location: 'Green Valley',
    type: 'Cottage',
    ...getImage('cozy-cottage'),
  },
  {
    id: '5',
    title: 'Spacious Downtown Loft',
    description: 'A massive industrial-style loft in a converted warehouse downtown. Exposed brick walls, high ceilings, and huge windows create a bright and airy living space.',
    price: 980000,
    bedrooms: 1,
    bathrooms: 2,
    sqft: 2000,
    location: 'Metropolis',
    type: 'Loft',
    ...getImage('downtown-loft'),
  },
  {
    id: '6',
    title: 'Beachfront Bungalow',
    description: 'Wake up to the sound of waves in this stunning beachfront bungalow. Direct beach access, a large deck for entertaining, and breathtaking sunsets every evening.',
    price: 1800000,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    location: 'Sandy Shores',
    type: 'Bungalow',
    ...getImage('beachfront-bungalow'),
  },
  {
    id: '7',
    title: 'Family Home in Suburbia',
    description: 'Another great family home in a friendly suburban area. Comes with a recently renovated kitchen, a finished basement, and a large deck overlooking the backyard.',
    price: 680000,
    bedrooms: 4,
    bathrooms: 2,
    sqft: 2600,
    location: 'Maple Creek',
    type: 'House',
    ...getImage('suburban-house'),
  },
    {
    id: '8',
    title: 'Penthouse with a View',
    description: 'Top-floor penthouse apartment with panoramic views of the city skyline. Features a private elevator, floor-to-ceiling windows, and a gourmet kitchen.',
    price: 2500000,
    bedrooms: 3,
    bathrooms: 4,
    sqft: 3500,
    location: 'Metropolis',
    type: 'Apartment',
    ...getImage('city-apartment'),
  }
];
