export interface Itinerary {
    day: number;
    title: string;
    description: string;
  }
  
  export interface Tour {
    id: number;
    slug: string;
    title: string;
    shortDescription: string;
    longDescription: string;
    duration: number;
    price: number;
    mainImage: string;
    gallery: string[];
    itinerary: Itinerary[];
    highlights: string[];
    included: string[];
    notIncluded: string[];
    category: string;
  }