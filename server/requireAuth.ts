import type { NextFunction, Request, Response } from "express";
import { isSessionActive } from "./authService";

export function readBearerToken(request: Request): string | undefined {
  return request.get("authorization")?.replace(/^Bearer\s+/i, "");
}

export function requireAuth(request: Request, response: Response, next: NextFunction): void {
  const token = readBearerToken(request);
  if (!token || !isSessionActive(token)) {
    response.status(401).json({ message: "Phiên đăng nhập hết hạn. Đăng nhập lại nha." });
    return;
  }
  next();
}
