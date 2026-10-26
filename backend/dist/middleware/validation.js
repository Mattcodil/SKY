"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateMoodCheckIn = void 0;
const client_1 = require("@prisma/client");
const isEnumValue = (enumObject, value) => {
    return (typeof value === "string" &&
        Object.values(enumObject).includes(value));
};
const validateMoodCheckIn = (req, res, next) => {
    const body = req.body;
    if (!body ||
        typeof body !== "object" ||
        Array.isArray(body)) {
        return res.status(400).json({
            status: "error",
            message: "Request body must be a JSON object",
        });
    }
    const { sessionId, emotion, state, context, intensity, message, } = body;
    if (typeof sessionId !== "string" ||
        sessionId.trim().length === 0) {
        return res.status(400).json({
            status: "error",
            message: "sessionId must be a non-empty string",
        });
    }
    if (!isEnumValue(client_1.Emotion, emotion)) {
        return res.status(400).json({
            status: "error",
            message: "Invalid emotion",
            allowedValues: Object.values(client_1.Emotion),
        });
    }
    if (state !== undefined &&
        state !== null &&
        !isEnumValue(client_1.EmotionalState, state)) {
        return res.status(400).json({
            status: "error",
            message: "Invalid state",
            allowedValues: Object.values(client_1.EmotionalState),
        });
    }
    if (context !== undefined &&
        context !== null &&
        !isEnumValue(client_1.Context, context)) {
        return res.status(400).json({
            status: "error",
            message: "Invalid context",
            allowedValues: Object.values(client_1.Context),
        });
    }
    if (typeof intensity !== "number" ||
        !Number.isInteger(intensity) ||
        intensity < 1 ||
        intensity > 5) {
        return res.status(400).json({
            status: "error",
            message: "intensity must be an integer between 1 and 5",
        });
    }
    if (message !== undefined &&
        message !== null &&
        typeof message !== "string") {
        return res.status(400).json({
            status: "error",
            message: "message must be a string or null",
        });
    }
    next();
};
exports.validateMoodCheckIn = validateMoodCheckIn;
