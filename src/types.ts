export interface Coordinates {
  lat: number;
  lng: number;
}

export interface WeatherAdvice {
  sunny: string;
  rainy: string;
}

export interface Place {
  id: string;
  name: string;
  category: 'waterfalls' | 'viewpoints' | 'coffee-estates' | 'wildlife' | 'heritage' | 'temples' | 'museums' | 'scenic-drives' | 'hidden-gems';
  description: string;
  img: string;
  gallery: string[];
  entryFee: string;
  openingHours: string;
  bestTimeToVisit: string;
  travelTips: string[];
  coordinates: Coordinates;
  weatherAdvice: WeatherAdvice;
  nearbyCafes: string[];
  nearbyRestaurants: string[];
  nearbyAttractions: string[];
}

export interface Experience {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string;
  img: string;
  description: string;
}

export interface Cafe {
  id: string;
  name: string;
  description: string;
  img: string;
  coords: Coordinates;
  specialty: string;
}

export interface Stay {
  id: string;
  name: string;
  type: 'Homestay' | 'Coffee Estate Stay' | 'Villa' | 'Eco Resort' | 'Luxury Stay' | 'Budget Stay';
  host: string;
  price: number;
  rating: number;
  reviews: number;
  img: string;
  description: string;
  amenities: string[];
  nearbyAttractions: string[];
  nearbyCafes: string[];
  nearbyExperiences: string[];
  coordinates: Coordinates;
  tags: string[];
  category?: string;
  gallery?: string[];
  reviewsList?: { user: string; text: string; rating: number; }[];
}

export interface ScheduleSlot {
  time: string;
  title: string;
  desc: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  isRainy: boolean;
  weather: string;
  morning: ScheduleSlot;
  afternoon: ScheduleSlot;
  evening: ScheduleSlot;
  restaurants: string[];
  nearbyCafes: string[];
  nearbyAttractions: string[];
  cost: string;
  distance: string;
  travelTime: string;
  parking: string;
  restrooms: string;
  fuel: string;
}

export interface Trip {
  arrivalDate: string;
  departureDate: string;
  daysCount: number;
  travelType: 'Solo' | 'Couple' | 'Friends' | 'Family';
  budget: 'Budget' | 'Moderate' | 'Luxury';
  interests: string[];
  transport: string;
  stayPref: string;
  requirements: string[];
  customNotes?: string;
  selectedStay?: Stay | null;
  itinerary?: ItineraryDay[] | null;
}

export interface Comment {
  user: string;
  text: string;
}

export interface Story {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  img?: string | null;
  likes: number;
  comments: Comment[];
  saved?: boolean;
  liked?: boolean;
}

export interface ArchiveTrip {
  id: string;
  title: string;
  dates: string;
  days: number;
  distance: string;
  stats: {
    stays: number;
    coffee: number;
    waterfalls: number;
    treks: number;
  };
  posterImg: string;
  favoriteDestination: string;
  summary: string;
  visited: string[];
  photos: string[];
}

export interface CultureTopic {
  id: string;
  title: string;
  category: string;
  content: string;
  img: string;
}

export interface ChatMessage {
  sender: string;
  bubble: string;
  time: string;
}

export interface GroupExpense {
  id: number;
  label: string;
  paidBy: string;
  amount: number;
}

export interface ChecklistItem {
  id: number;
  label: string;
  checked: boolean;
}
