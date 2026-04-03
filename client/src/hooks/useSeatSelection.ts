import { useBookingStore } from "@/store/useAuthStore";

export const useSeatSelection = () => {
  const { selectedSeats, setSelectedSeats, lockedSeats, globalLockedSeats } = useBookingStore();

  const toggleSeat = (seatId: string) => { 
      if (lockedSeats.includes(seatId) || globalLockedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return { selectedSeats, toggleSeat };
};