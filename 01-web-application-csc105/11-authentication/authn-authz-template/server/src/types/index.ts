export type Role = "Admin" | "Member";

export interface JwtPayload {
  id: number;
  email: string;
  role: Role;
}

// Augment Express Request so req.user is available after authenticate middleware
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
