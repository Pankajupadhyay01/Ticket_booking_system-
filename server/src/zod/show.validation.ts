import { z } from "zod";

export const createShowSchema = z.object({
  movieName: z.string().min(1),
  theatreName: z.string().min(1),
  showTime: z.string(),
  totalRows: z.number().min(1),
  seatsPerRow: z.number().min(1),
});
 