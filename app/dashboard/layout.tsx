"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { FiHome, FiBox, FiActivity, FiUsers, FiSettings, FiLogOut } from "react-icons/fi";
import { logout } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const navigation = [
    { name: "Overview", href: "/dashboard", icon: FiHome },
    { name: "Projects", href: "/dashboard/projects", icon: FiBox },
    { name: "Health", href: "/dashboard/health", icon: FiActivity },
    { name: "Users", href: "/dashboard/admin/users", icon: FiUsers },
    { name: "Settings", href: "/dashboard/settings", icon: FiSettings },
  ];

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <div className="flex h-screen bg-background text-text overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border flex flex-col transition-all duration-300">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-background">
            DW
          </div>
          <h1 className="font-semibold text-primary text-2xl tracking-tight">
            Helios
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(255,126,0,0.1)]"
                    : "text-text/70 hover:bg-surface-light hover:text-text hover:border hover:border-border/50 border border-transparent"
                  }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-text/50 group-hover:text-text/80"}`} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border mt-auto">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-error/80 hover:bg-error/10 hover:text-error transition-all border border-transparent hover:border-error/20"
          >
            <FiLogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gradient-to-br from-background via-background to-surface/30">
        <div className="h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
