import { Seat } from "@/components/Seat";
import { useSeatSelection } from "@/hooks/useSeatSelection";
import { useBookingStore } from "@/store/useAuthStore";

type Props = {
  seats: string[];
  bookedSeats: string[];
};

export const SeatGrid = ({ seats, bookedSeats }: Props) => {
  const { selectedSeats, toggleSeat } = useSeatSelection();
  const { lockedSeats, globalLockedSeats } = useBookingStore();
  const allLocked = [...new Set([...lockedSeats, ...globalLockedSeats])];

  const getSeatStatus = (seat: string) => {
    if (bookedSeats.includes(seat)) return "booked";
    if (allLocked.includes(seat)) return "locked";
    if (selectedSeats.includes(seat)) return "selected";
    return "available";
  };

  return (
    <div className="grid grid-cols-8 gap-2">
      {seats.map((seat) => {
        const status = getSeatStatus(seat);

        return (
          <Seat
            key={seat}
            id={seat}
            status={status}
            onClick={() => toggleSeat(seat)}
          />
        );
      })}
    </div>
  );
};