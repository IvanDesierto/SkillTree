import {getAchievements} from "../controllers/achievementController.js";
import { Router } from "express";

const router = Router();

router.get("/", getAchievements);

export default router;