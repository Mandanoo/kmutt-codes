import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { getAdminStats } from "../apis/adminApi";
import type { AdminStats, RecentUser } from "../types";

export default function AdminPage() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    adminCount: 0,
    memberCount: 0,
    recentUsers: [],
  });

  useEffect(() => {
    getAdminStats()
      .then(setStats)
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">🛡️</span>
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6 text-sm text-amber-700">
          This page is only accessible by users with the <strong>Admin</strong>{" "}
          role.
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard label="Total Users" value={stats.totalUsers} />
          <StatCard label="Admin Users" value={stats.adminCount} />
          <StatCard label="Member Users" value={stats.memberCount} />
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-base font-semibold text-gray-700 mb-4">
            Recent Registrations
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2 font-medium">Username</th>
                <th className="pb-2 font-medium">Email</th>
                <th className="pb-2 font-medium">Role</th>
                <th className="pb-2 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentUsers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-gray-400">
                    No users yet.
                  </td>
                </tr>
              ) : (
                stats.recentUsers.map((user: RecentUser) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="py-2 text-gray-800">{user.username}</td>
                    <td className="py-2 text-gray-600">{user.email}</td>
                    <td className="py-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          user.role === "Admin"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-2 text-gray-500">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
