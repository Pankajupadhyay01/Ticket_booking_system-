import { z } from "zod";

export const createBookingSchema = z.object({
  userId: z.string(),
  showId: z.string(),
  seats: z.array(z.string()).min(1),
});