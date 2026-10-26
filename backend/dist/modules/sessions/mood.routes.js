"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const mood_controller_1 = require("./mood.controller");
const router = (0, express_1.Router)();
router.post("/", mood_controller_1.createMoodCheckIn);
exports.default = router;
