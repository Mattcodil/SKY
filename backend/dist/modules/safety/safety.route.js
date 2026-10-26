"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const safety_pipeline_1 = require("./safety.pipeline");
const router = (0, express_1.Router)();
router.post("/analyze", (req, res) => {
    try {
        const { message, intensity, } = req.body;
        if (typeof message !== "string" ||
            !message.trim()) {
            return res.status(400).json({
                status: "error",
                message: "متن پیام الزامی است.",
            });
        }
        if (typeof intensity !== "number" ||
            intensity < 1 ||
            intensity > 5) {
            return res.status(400).json({
                status: "error",
                message: "intensity باید عددی بین 1 و 5 باشد.",
            });
        }
        const session = {
            monitoringMode: "NORMAL",
            elevatedStreak: 0,
            lastDecision: null,
        };
        const result = (0, safety_pipeline_1.runSafetyPipeline)(message, intensity, session);
        return res.json({
            status: "success",
            decision: result.decision,
            actions: result.actions.actions,
            monitoringMode: result.actions.monitoringMode,
            automatedCycleStopped: result.actions.automatedCycleStopped,
        });
    }
    catch (error) {
        console.error("Safety analyze error:", error);
        return res.status(500).json({
            status: "error",
            message: "خطا در تحلیل ایمنی پیام.",
        });
    }
});
exports.default = router;
