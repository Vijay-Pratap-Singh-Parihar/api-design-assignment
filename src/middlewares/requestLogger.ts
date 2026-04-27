import { type Request, type Response, type NextFunction } from "express";

export const requestLogger = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  // Keep logs concise and useful for local observability.
  // eslint-disable-next-line no-console
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`,
  );
  next();
};
