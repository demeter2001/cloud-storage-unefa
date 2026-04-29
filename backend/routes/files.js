import { Router } from "express";
import { createFile, listFiles } from "../controllers/filesController.js";

const router = Router();

router.get("/", listFiles);
router.post("/", createFile);

export default router;
