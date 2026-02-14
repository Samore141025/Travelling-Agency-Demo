
import { Trip, User, Booking, Review, TravelMode } from '../types';
import { INITIAL_TRIPS } from '../constants';

const KEYS = {
  TRIPS: 'sasa_trips',
  USERS: 'sasa_users',
  BOOKINGS: 'sasa_bookings',
  AUTH: 'sasa_auth',
  REVIEWS: 'sasa_reviews'
};

export const storageService = {
  init: () => {
    if (!localStorage.getItem(KEYS.TRIPS)) {
      localStorage.setItem(KEYS.TRIPS, JSON.stringify(INITIAL_TRIPS));
    }
    if (!localStorage.getItem(KEYS.USERS)) {
      const admin: User = {
        id: 'admin_id',
        email: 'admin@sasa.travel',
        password: 'admin123',
        name: 'Super Admin',
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      const testUser: User = {
        id: 'test_user_id',
        email: 'test@test.com',
        password: '123456',
        name: 'Demo Traveler',
        role: 'user',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem(KEYS.USERS, JSON.stringify([admin, testUser]));
    }
    if (!localStorage.getItem(KEYS.BOOKINGS)) {
      localStorage.setItem(KEYS.BOOKINGS, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.REVIEWS)) {
      localStorage.setItem(KEYS.REVIEWS, JSON.stringify([]));
    }
  },

  // Trips
  getTrips: (): Trip[] => JSON.parse(localStorage.getItem(KEYS.TRIPS) || '[]'),
  addTrip: (trip: Trip) => {
    const trips = storageService.getTrips();
    trips.push(trip);
    localStorage.setItem(KEYS.TRIPS, JSON.stringify(trips));
  },
  deleteTrip: (id: string) => {
    const trips = storageService.getTrips().filter(t => t.id !== id);
    localStorage.setItem(KEYS.TRIPS, JSON.stringify(trips));
  },
  updateTrip: (updatedTrip: Trip) => {
    const trips = storageService.getTrips().map(t => t.id === updatedTrip.id ? updatedTrip : t);
    localStorage.setItem(KEYS.TRIPS, JSON.stringify(trips));
  },

  // Users
  getUsers: (): User[] => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'),
  addUser: (user: User) => {
    const users = storageService.getUsers();
    users.push(user);
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },
  findUser: (email: string) => storageService.getUsers().find(u => u.email === email),

  // Auth
  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(KEYS.AUTH, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.AUTH);
    }
  },
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(KEYS.AUTH);
    return data ? JSON.parse(data) : null;
  },

  // Bookings
  getBookings: (): Booking[] => JSON.parse(localStorage.getItem(KEYS.BOOKINGS) || '[]'),
  getUserBookings: (userId: string): Booking[] => 
    storageService.getBookings().filter(b => b.userId === userId),
  addBooking: (booking: Booking) => {
    const bookings = storageService.getBookings();
    bookings.push(booking);
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
  },

  // Reviews
  getReviews: (tripId: string): Review[] => 
    JSON.parse(localStorage.getItem(KEYS.REVIEWS) || '[]').filter((r: Review) => r.tripId === tripId),
  addReview: (review: Review) => {
    const reviews = JSON.parse(localStorage.getItem(KEYS.REVIEWS) || '[]');
    reviews.push(review);
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
  }
};
