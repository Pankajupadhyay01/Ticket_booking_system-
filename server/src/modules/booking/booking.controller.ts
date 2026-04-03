import { Request, Response } from "express"; 
import { createBookingService } from "./booking.service";
import { Booking } from "./booking.model";
import { createBookingSchema } from "../../zod/booking.validation";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const parsed = createBookingSchema.parse(req.body);

    const booking = await createBookingService(parsed);

    res.status(201).json({
      success: true,
      bookingId: booking._id,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const getBookingStatus = async (
  req: Request,
  res: Response
) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json({
    success: true,
    status: booking.status,
  });
};