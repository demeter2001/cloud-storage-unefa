import { Router } from "express";
import { createTicket } from "../controllers/supportController.js";

const router = Router();

router.post("/tickets", createTicket);

export default router;
