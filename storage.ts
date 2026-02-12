
import { Booking, SearchQuery } from '../types';

const KEYS = {
  BOOKINGS: 'railswift_bookings',
  RECENT_SEARCHES: 'railswift_recent_searches',
  USER_PROFILE: 'railswift_user_profile',
};

export const storage = {
  getBookings: (): Booking[] => {
    const data = localStorage.getItem(KEYS.BOOKINGS);
    return data ? JSON.parse(data) : [];
  },
  addBooking: (booking: Booking) => {
    const current = storage.getBookings();
    const updated = [booking, ...current];
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(updated));
  },
  saveSearch: (query: SearchQuery) => {
    const data = localStorage.getItem(KEYS.RECENT_SEARCHES);
    const searches: SearchQuery[] = data ? JSON.parse(data) : [];
    const updated = [query, ...searches.slice(0, 4)];
    localStorage.setItem(KEYS.RECENT_SEARCHES, JSON.stringify(updated));
  },
  getRecentSearches: (): SearchQuery[] => {
    const data = localStorage.getItem(KEYS.RECENT_SEARCHES);
    return data ? JSON.parse(data) : [];
  }
};
