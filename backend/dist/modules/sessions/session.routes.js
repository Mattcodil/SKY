"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const session_controller_1 = require("./session.controller");
const router = (0, express_1.Router)();
router.post("/", session_controller_1.createAnonymousSession);
exports.default = router;
