import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface AuthPayLoad {
    userId: number;
}

declare  global {
    namespace Express {
        interface Request {
            user?: AuthPayLoad;
        }
    }
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
    const token = req.cookies?.token;

    if (!token) {
        res.status(401).json({ error: "Missing or invalid token" });
        return;
    }

    try {
        const payload = jwt.verify(token, env.jwtSecret) as AuthPayLoad;
        req.user = payload;
        next();
    } catch {
        res.status(401).json({ error: "Invalid or expired token" });
    }
}