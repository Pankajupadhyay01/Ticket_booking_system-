import { create } from "zustand";

type Role = "user" | "admin";

type AuthState = {
  user: {
    id: string;
    name: string;
    role: Role;
  } | null;

  login: (data: { name: string; role: Role }) => void;
  logout: () => void;
};

type BookingState = {
  selectedSeats: string[];
  lockedSeats: string[];
  globalLockedSeats: string[];
  bookingId: string | null;

  setSelectedSeats: (seats: string[]) => void;
  setLockedSeats: (seats: string[]) => void;
  setGlobalLockedSeats: (seats: string[]) => void;
  setBookingId: (id: string) => void;

  resetSelection: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  login: (data) =>
    set({
      user: {
        id: Date.now().toString(),
        ...data,
      },
    }),

  logout: () => set({ user: null }),
}));

export const useBookingStore = create<BookingState>((set) => ({
  selectedSeats: [],
  lockedSeats: [],
  globalLockedSeats: [],
  bookingId: null,

  setSelectedSeats: (seats) => set({ selectedSeats: seats }),
  setLockedSeats: (seats) => set({ lockedSeats: seats }),
  setGlobalLockedSeats: (seats) => set({ globalLockedSeats: seats }),
  setBookingId: (id) => set({ bookingId: id }),

  resetSelection: () =>
    set({
      selectedSeats: [],
      lockedSeats: [],
      globalLockedSeats: [],
      bookingId: null,
    }),
}));