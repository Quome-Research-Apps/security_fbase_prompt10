export type Property = {
  id: string;
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  location: string;
  type: string;
  imageUrl: string;
  imageHint: string;
};

export type SearchCriteria = {
  priceRange: [number, number];
  bedrooms: number | 'any';
  bathrooms: number | 'any';
  location: string;
};
