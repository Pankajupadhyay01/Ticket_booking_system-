import { Router } from "express"; 
import { lockSeatsController } from "./seat.controller";

const router = Router();

router.post("/lock", lockSeatsController);

export default router;