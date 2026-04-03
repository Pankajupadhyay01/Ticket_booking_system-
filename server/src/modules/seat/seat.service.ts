import { redis } from "../../config/redis";
import { Show } from "../show/show.model";

const LOCK_TTL = 300;

export const lockSeats = async (
  showId: string,
  seats: string[],
  userId: string
) => {
  const lockedSeats: string[] = [];
  const show = await Show.findById(showId);

  if (!show) throw new Error("Show not found");

  for (const seat of seats) {
    if (show.bookedSeats.includes(seat)) {
      throw new Error(`Seat ${seat} already booked`);
    }
  }
  try {
    for (const seat of seats) {
      const key = `seat:${showId}:${seat}`;

      const result = await redis.set(
        key,
        userId,
        "EX",
        LOCK_TTL,
        "NX"
      );

      if (!result) {
        throw new Error(`Seat ${seat} already locked`);
      }

      lockedSeats.push(seat);
    }

    return true;
  } catch (err) {
    for (const seat of lockedSeats) {
      await redis.del(`seat:${showId}:${seat}`);
    }

    throw err;
  }
};