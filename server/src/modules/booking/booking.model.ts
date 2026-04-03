import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: String,
  showId: mongoose.Schema.Types.ObjectId,
  seats: [String],
  status: {
    type: String,
    enum: ["pending", "confirmed", "failed"],
    default: "pending",
  },
});

export const Booking = mongoose.model("Booking", bookingSchema);