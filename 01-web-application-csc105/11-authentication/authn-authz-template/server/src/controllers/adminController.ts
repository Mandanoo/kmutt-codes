import type { Request, Response } from "express";
import { prisma } from "../db";

export async function getAdminStats(_req: Request, res: Response) {
  const [totalUsers, adminCount, memberCount, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "Admin" } }),
    prisma.user.count({ where: { role: "Member" } }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
      },
    }),
  ]);

  res.json({
    totalUsers,
    adminCount,
    memberCount,
    recentUsers,
  });
}
