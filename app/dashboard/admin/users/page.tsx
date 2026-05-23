"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api";
import { FiUsers, FiUser, FiShield, FiMail, FiCalendar } from "react-icons/fi";
import { motion } from "framer-motion";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || "Failed to load users. Are you an admin?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <FiShield className="text-primary" /> Admin Users
          </h1>
          <p className="text-text/60 mt-2">Manage platform users and permissions</p>
        </div>
      </div>

      {error ? (
        <div className="bg-error/10 border border-error/20 text-error p-6 rounded-2xl flex items-center justify-center text-center">
          <div>
            <FiShield className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">Access Denied</h3>
            <p>{error}</p>
          </div>
        </div>
      ) : loading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-surface/50 border border-border/50 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-surface/30 border border-border/50 rounded-3xl overflow-hidden backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface/80 border-b border-border/50">
                  <th className="px-6 py-4 font-medium text-text/70">User</th>
                  <th className="px-6 py-4 font-medium text-text/70">Role</th>
                  <th className="px-6 py-4 font-medium text-text/70">Joined</th>
                  <th className="px-6 py-4 font-medium text-text/70">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {users.map((user, idx) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-surface-light transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <FiUser />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{user.name || "Anonymous"}</p>
                          <p className="text-sm text-text/50 flex items-center gap-1"><FiMail className="w-3 h-3"/> {user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${user.role === 'admin' ? 'bg-error/20 text-error border border-error/20' : 'bg-primary/20 text-primary border border-primary/20'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-text/70 flex items-center gap-2">
                        <FiCalendar className="text-text/40"/>
                        {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                        <span className="text-text/70">Active</span>
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && (
              <div className="p-10 text-center text-text/50">No users found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
