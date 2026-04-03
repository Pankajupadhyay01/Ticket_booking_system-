export type SeatStatus = "available" | "booked";

export type Show = {
  _id: string;
  movieName: string;
  theatreName: string;
  showTime: string;
  totalRows: number;
  seatsPerRow: number;
  bookedSeats: string[];
  lockedSeats: string[];
};