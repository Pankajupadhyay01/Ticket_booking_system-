import { z } from "zod";

export const lockSeatsSchema = z.object({
  showId: z.string(),
  seats: z.array(z.string()).min(1),
  userId: z.string(),
});