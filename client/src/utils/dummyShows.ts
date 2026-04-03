import type { Show } from "@/types/show.types";


export const dummyShows: Show[] = [
  {
    _id: "1",
    movieName: "Avengers: Endgame",
    theatreName: "PVR Cinemas",
    showTime: "2026-04-02T18:00:00",
    totalRows: 5,
    seatsPerRow: 8,
    bookedSeats: ["A1", "A2", "B3"],
  },
  {
    _id: "2",
    movieName: "Inception",
    theatreName: "INOX",
    showTime: "2026-04-02T21:00:00",
    totalRows: 6,
    seatsPerRow: 10,
    bookedSeats: ["C4", "C5", "D1"],
  },
];