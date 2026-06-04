export type Role = "Admin" | "Member";

export interface User {
  username: string;
  student_id: string;
  email: string;
  role: Role;
}

// To be used in your assignment when implementing the admin dashboard stats and recent users table
export interface RecentUser {
  id: number;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface AdminStats {
  totalUsers: number;
  adminCount: number;
  memberCount: number;
  recentUsers: RecentUser[];
}
