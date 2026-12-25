"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Hospital,
  LayoutDashboard,
  FileText,
  Stethoscope,
  History,
  Settings,
  LogOut,
  ExternalLink,
  RotateCcw,
  Menu,
  X,
  ShieldCheck,
  PenSquare,
} from "lucide-react";
import { useHospital } from "./HospitalProvider";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { session, hydrated, logout, isSupabaseMode, resetDemoData, settings, rates } =
    useHospital();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (hydrated && !session) {
      router.replace("/admin/login");
    }
  }, [hydrated, session, router]);

  if (!hydrated || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm text-slate-600">
        Loading staff portal...
      </div>
    );
  }

  const pendingCount = rates.filter((r) => r.status === "pending").length;

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    {
      href: "/admin/rates",
      label: "Rates Manager",
      icon: FileText,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
    { href: "/admin/history", label: "Audit Log", icon: History },
    { href: "/admin/settings", label: "Hospital Settings", icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-slate-900 text-slate-200">
      <div className="flex items-center justify-between gap-2 px-4 py-4 border-b border-slate-800">
        <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white">
            <Hospital className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">{settings.name_en}</p>
            <p className="text-[11px] text-teal-300">
              {isSupabaseMode ? "Supabase Mode" : "Interactive Demo Mode"}
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded p-1 text-slate-400 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Role Chip */}
      <div className="px-4 py-3 border-b border-slate-800">
        <div className="rounded-xl bg-slate-800/80 p-3">
          <p className="text-xs font-bold text-white truncate">{session.full_name}</p>
          <p className="text-[11px] text-slate-400 truncate">{session.email}</p>
          <span
            className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
              session.role === "admin"
                ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
            }`}
          >
            {session.role === "admin" ? (
              <ShieldCheck className="h-3 w-3" />
            ) : (
              <PenSquare className="h-3 w-3" />
            )}
            Role: {session.role}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-teal-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <item.icon className="h-4 w-4" />
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-3 space-y-1">
        <Link
          href="/rates"
          target="_blank"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-teal-300 hover:bg-slate-800"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Live Rate Card
        </Link>
        {!isSupabaseMode && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Reset all demo edits back to the original sample data?")) {
                resetDemoData();
              }
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-950/50 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 h-full shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            className="flex-1 bg-black/50"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between bg-slate-900 text-white px-4 py-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-1.5 hover:bg-slate-800"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-bold truncate">Staff Portal</span>
          <Link href="/rates" className="text-xs text-teal-300 font-semibold">
            Live Site
          </Link>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
