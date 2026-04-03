import { Booking } from "./booking.model";
import { bookingQueue } from "../../queues/booking.queue";
import { redis } from "../../config/redis";

export const createBookingService = async ({
    userId,
    showId,
    seats,
}: any) => {
    const idemKey = `idem:${userId}:${showId}:${seats.sort().join(",")}`;
    const existingBookingId = await redis.get(idemKey);

    if (existingBookingId) {
        const existing = await Booking.findById(existingBookingId);
        if (existing) return existing;
    }

    for (const seat of seats) {
        const key = `seat:${showId}:${seat}`;
        const lockedBy = await redis.get(key);

        if (!lockedBy) {
            throw new Error(`Seat ${seat} lock expired`);
        }

        if (lockedBy !== userId) {
            throw new Error(`Seat ${seat} locked by another user`);
        }
    }

    const existingPending = await Booking.findOne({
        userId,
        showId,
        seats: { $all: seats },
        status: "pending",
    });

    if (existingPending) {
        return existingPending;
    }
    const booking = await Booking.create({
        userId,
        showId,
        seats,
        status: "pending",
    });
    await redis.set(idemKey, booking._id.toString(), "EX", 300);
    await bookingQueue.add("process-booking", {
        bookingId: booking._id.toString(),
        showId,
        seats,
    });

    return booking;
};