import { lockSeats } from "@/services/api";
import { useAuthStore, useBookingStore } from "@/store/useAuthStore";

export const useSeatLock = () => {
    const user = useAuthStore((state) => state.user);
  const { selectedSeats, setLockedSeats, setSelectedSeats } =
    useBookingStore();

  const lock = async (showId: string) => {
      if (!user) throw new Error("User not authenticated");

    try {
      await lockSeats({ 
          showId, 
          seats: selectedSeats, 
          userId: user.id 
      });

      setLockedSeats(selectedSeats);
      setSelectedSeats(selectedSeats);
    } catch (err) {
      console.error(err);
      setSelectedSeats([]);
      throw err;
    }
  };

  return { lock };
};