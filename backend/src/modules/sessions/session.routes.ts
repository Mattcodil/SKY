import { Router } from "express";
import {
  createAnonymousSession,
  deleteAnonymousSession,
} from "./session.controller";

const router = Router();

router.post("/", createAnonymousSession);
router.delete("/:id", deleteAnonymousSession);

export default router;