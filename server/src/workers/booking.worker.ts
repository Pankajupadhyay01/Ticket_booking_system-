import { Worker } from "bullmq";
import { redis } from "../config/redis";
import { Booking } from "../modules/booking/booking.model";
import { Show } from "../modules/show/show.model";
import { connectDB } from "../config/db";

connectDB()
console.log("Worker started...");

const worker = new Worker(
  "bookingQueue",
  async (job) => {
    const { bookingId, showId, seats } = job.data;
    try {
      const booking = await Booking.findById(bookingId);
      if (!booking || booking.status !== "pending") {
        return;
      }
      for (const seat of seats) {
        const key = `seat:${showId}:${seat}`;
        const lockedBy = await redis.get(key);

        if (!lockedBy) {
          await Booking.findByIdAndUpdate(bookingId, {
            status: "failed",
          });

          console.log("fail ed ", bookingId);
          return;
        }
      }
      await new Promise((res) => setTimeout(res, 3000));

      const isSuccess = Math.random() > 0.2;

      if (isSuccess) {
        await Booking.findByIdAndUpdate(bookingId, {
          status: "confirmed",
        });

        await Show.findByIdAndUpdate(showId, {
          $addToSet: { bookedSeats: { $each: seats } },
        });

        console.log("Booking confirmed:", bookingId);
      } else {
        await Booking.findByIdAndUpdate(bookingId, {
          status: "failed",
        });

        console.log("Booking failed:", bookingId);
      }

    } catch (error) {
      console.error(error); 

      await Booking.findByIdAndUpdate(bookingId, {
        status: "failed",
      });
    } finally {
      await Booking.findByIdAndUpdate(bookingId, {
        status: "failed",
      });
      for (const seat of seats) {
        await redis.del(`seat:${showId}:${seat}`);
      }
    }
  },
  {
    connection: redis,
  }
);
worker.on("failed", (job, err) => {
  console.error("Job failed:", job?.id, err);
});

export default worker;