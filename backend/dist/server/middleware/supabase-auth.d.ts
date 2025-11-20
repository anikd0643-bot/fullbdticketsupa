import { Request, Response, NextFunction } from "express";
export interface JWTUser {
    userId: string;
    email: string;
    role: "admin" | "agent" | "user";
}
export declare function generateToken(user: JWTUser): string;
export declare function verifyToken(token: string): JWTUser | null;
export declare function authenticate(req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
export declare function requirePermission(roles: string): (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare function isAdmin(req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=supabase-auth.d.ts.map