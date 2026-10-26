import { Router } from "express";
import { createAnonymousSession } from "./session.controller";

const router = Router();

router.post("/", createAnonymousSession);

export default router;