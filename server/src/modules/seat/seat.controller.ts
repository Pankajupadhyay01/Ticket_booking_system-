import { Request, Response } from "express"; 
import { lockSeatsSchema } from "../../zod/seat.validation";
import { lockSeats } from "./seat.service";

export const lockSeatsController = async (
  req: Request,
  res: Response
) => {
  try {
    const parsed = lockSeatsSchema.parse(req.body);

    await lockSeats(parsed.showId, parsed.seats, parsed.userId);

    res.json({
      success: true,
      message: "Seats locked",
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};