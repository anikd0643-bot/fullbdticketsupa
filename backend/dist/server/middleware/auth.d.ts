import { Request, Response, NextFunction } from "express";
import { User } from "../database/models";
declare global {
    namespace Express {
        interface Request {
            user?: User;
        }
    }
}
export interface JWTPayload {
    userId: string;
    username: string;
    role: string;
}
export declare function generateToken(user: User): string;
export declare function verifyToken(token: string): JWTPayload | null;
export declare function authenticate(req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
export declare function authorize(roles: string | string[]): (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const PERMISSIONS: {
    admin: string[];
    manager: string[];
    staff: string[];
};
export declare function hasPermission(role: string, permission: string): boolean;
export declare function requirePermission(permission: string): (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare function logActivity(action: string, entityType: string): (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.d.ts.map