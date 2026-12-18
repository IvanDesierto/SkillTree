import {getRoadmaps} from "../controllers/roadmapController.js";
import { Router } from "express";

const router = Router();

router.get("/", getRoadmaps);

export default router;