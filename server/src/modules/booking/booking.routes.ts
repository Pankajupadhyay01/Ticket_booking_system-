import { Router } from "express";
import { createBooking, getBookingStatus } from "./booking.controller";

const router = Router();

router.post("/", createBooking);
router.get("/:id", getBookingStatus);

export default router;