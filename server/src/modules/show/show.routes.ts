import { Router } from "express";
import {
  createShow,
  getShows,
  getShowById,
} from "./show.controller";

const router = Router();

router.route("/").get(getShows).post(createShow);
router.get("/:id", getShowById);

export default router;