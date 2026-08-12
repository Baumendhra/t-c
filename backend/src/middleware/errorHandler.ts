import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error("Backend API Error Logged:", err.message || err);

  const statusCode = err.statusCode || 500;
  const userMessage = err.message || "TC-AI couldn't complete the analysis. Please check your connection and try again.";

  res.status(statusCode).json({
    error: true,
    message: userMessage,
    timestamp: new Date().toISOString()
  });
}
