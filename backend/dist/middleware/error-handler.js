"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (error, _req, res, _next) => {
    console.error("Unhandled error:", error);
    /*
     * JSON parsing error
     * Happens when express.json() cannot parse
     * the request body.
     */
    if (error instanceof SyntaxError) {
        return res.status(400).json({
            status: "error",
            message: "Invalid JSON body",
        });
    }
    const statusCode = error.statusCode ??
        error.status ??
        500;
    return res.status(statusCode).json({
        status: "error",
        message: error.message || "Internal server error",
    });
};
exports.errorHandler = errorHandler;
