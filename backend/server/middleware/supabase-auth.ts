import { Request, Response, NextFunction } from "express";
import jwt, { SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "bd-ticketpro-secret-key-2024";

export interface JWTUser {
  userId: string;
  email: string;
  role: "admin" | "agent" | "user";
}

export function generateToken(user: JWTUser): string {
  const options: SignOptions = {
    expiresIn: "7d",
    algorithm: "HS256",
  };
  return jwt.sign(user, JWT_SECRET, options);
}

export function verifyToken(token: string): JWTUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTUser;
  } catch (error) {
    return null;
  }
}

// Authentication middleware
export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.substring(7)
      : null;

  if (!token) {
    return res.status(401).json({
      error: "Unauthorized - No token provided",
    });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({
      error: "Unauthorized - Invalid token",
    });
  }

  (req as any).user = payload;
  next();
}

// Permission middleware
export function requirePermission(roles: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as JWTUser | undefined;

    if (!user) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    const allowedRoles = roles.split(",").map(r => r.trim());

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        error: "Forbidden - Insufficient permissions",
      });
    }

    next();
  };
}

export function isAdmin(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user as JWTUser | undefined;

  if (!user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden - Admin only" });
  }

  next();
}
