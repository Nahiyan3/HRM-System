import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/appError.js";

export const errorHandler: ErrorRequestHandler = (
    error: unknown,
    req,
    res,
    next
) => {
    if (res.headersSent) {
        next(error);
        return;
    }

    if (error instanceof AppError) {
        console.error(`[${error.statusCode}] ${error.message}`);

        res.status(error.statusCode).json({
            message: error.message
        });

        return;
    }

    console.error("Unexpected error:", error);

    res.status(500).json({
        message: "Internal server error."
    });
};