import { type Request, type Response, type NextFunction } from "express";
import { env } from "../config/env";

export const basicAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    res.setHeader("WWW-Authenticate", "Basic");
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  const encoded = authHeader.split(" ")[1];
  const decoded = Buffer.from(encoded, "base64").toString("utf-8");
  const [username, password] = decoded.split(":");

  if (
    username !== env.basicAuthUsername ||
    password !== env.basicAuthPassword
  ) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  next();
};
