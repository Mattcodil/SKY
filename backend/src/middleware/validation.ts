import { Request, Response, NextFunction } from "express";
import {
  Emotion,
  EmotionalState,
  Context,
} from "@prisma/client";

const isEnumValue = <T extends Record<string, string>>(
  enumObject: T,
  value: unknown
): value is T[keyof T] => {
  return (
    typeof value === "string" &&
    Object.values(enumObject).includes(
      value as T[keyof T]
    )
  );
};

export const validateMoodCheckIn = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const body = req.body;

  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body)
  ) {
    return res.status(400).json({
      status: "error",
      message: "Request body must be a JSON object",
    });
  }

  const {
    sessionId,
    emotion,
    state,
    context,
    intensity,
    message,
  } = body;

  if (
    typeof sessionId !== "string" ||
    sessionId.trim().length === 0
  ) {
    return res.status(400).json({
      status: "error",
      message: "sessionId must be a non-empty string",
    });
  }

  if (!isEnumValue(Emotion, emotion)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid emotion",
      allowedValues: Object.values(Emotion),
    });
  }

  if (
    state !== undefined &&
    state !== null &&
    !isEnumValue(EmotionalState, state)
  ) {
    return res.status(400).json({
      status: "error",
      message: "Invalid state",
      allowedValues: Object.values(EmotionalState),
    });
  }

  if (
    context !== undefined &&
    context !== null &&
    !isEnumValue(Context, context)
  ) {
    return res.status(400).json({
      status: "error",
      message: "Invalid context",
      allowedValues: Object.values(Context),
    });
  }

  if (
    typeof intensity !== "number" ||
    !Number.isInteger(intensity) ||
    intensity < 1 ||
    intensity > 5
  ) {
    return res.status(400).json({
      status: "error",
      message:
        "intensity must be an integer between 1 and 5",
    });
  }

  if (
    message !== undefined &&
    message !== null &&
    typeof message !== "string"
  ) {
    return res.status(400).json({
      status: "error",
      message: "message must be a string or null",
    });
  }

  next();
};