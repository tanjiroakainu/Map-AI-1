export type PlaceCategory = 'restaurant' | 'hotel' | 'tourist' | 'other';

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  country: string;
  countryCode: string;
  continent: string;
  city: string;
  lat: number;
  lng: number;
  description: string;
}

export type CategoryFilter = PlaceCategory | 'all';

export type MobileView = 'map' | 'list' | 'filters' | 'projects';
