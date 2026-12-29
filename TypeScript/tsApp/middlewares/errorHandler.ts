import { AppError } from "../errors/AppError";
import { Request, Response, NextFunction } from "express";

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const status = (err instanceof AppError) ? err.statusCode : 500;

    res.status(status).json({
        success:false,
        message:err.message || "Internal Server Error"
    });
};