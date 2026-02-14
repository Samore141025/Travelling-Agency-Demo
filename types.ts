
export enum TravelMode {
  FLIGHT = 'Flight',
  TRAIN = 'Train',
  BUS = 'Bus',
  CAB = 'Cab',
  TOUR = 'Tour'
}

export type TripCategory = 'Family' | 'Couples' | 'Solo' | 'Adventure' | 'Religious';

export interface Review {
  id: string;
  tripId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Trip {
  id: string;
  from: string;
  fromState: string;
  to: string;
  toState: string;
  mode: TravelMode;
  price: number;
  duration: string;
  durationHours: number;
  departure: string;
  description: string;
  image: string;
  rating: number;
  featured?: boolean;
  tags: string[];
  category: TripCategory;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  tripId: string;
  passengers: number;
  totalAmount: number;
  bookingDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentId: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
