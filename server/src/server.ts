import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";

console.log("Starting server...");
connectDB();

app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
});
