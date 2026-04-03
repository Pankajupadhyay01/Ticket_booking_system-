import { Queue } from "bullmq";
import { redis } from "../config/redis";

export const bookingQueue = new Queue("bookingQueue", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
  },
});