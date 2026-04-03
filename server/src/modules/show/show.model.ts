import mongoose from "mongoose";

const showSchema = new mongoose.Schema(
  {
    movieName: {
      type: String,
      required: true
    },
    theatreName: {
      type: String,
      required: true
    },
    showTime: {
      type: Date,
      required: true,
      index: true,
    },
    totalRows: {
      type: Number,
      required: true,
      min: 1,
    },
    seatsPerRow: {
      type: Number,
      required: true,
      min: 1,
    },
    bookedSeats: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export const Show = mongoose.model("Show", showSchema);