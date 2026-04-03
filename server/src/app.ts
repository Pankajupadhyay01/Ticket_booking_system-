import express from "express";
import cors from "cors";
import showRoutes from "./modules/show/show.routes";
import lockRoutes from "./modules/seat/seat.routes";
import bookingRoutes from "./modules/booking/booking.routes";
import { env } from "./config/env";

const app = express();

app.use(
    cors({
        origin: env.CLIENT_URL,
        credentials: true,
    })
);

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.use("/api/v1/shows", showRoutes);
app.use("/api/v1/seats", lockRoutes);
app.use("/api/v1/booking", bookingRoutes);

export default app;