"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Hospital, ShieldCheck, PenSquare, ArrowLeft, Lock } from "lucide-react";
import { useHospital } from "@/components/HospitalProvider";
import { DEMO_ACCOUNTS } from "@/lib/seed-data";

export default function AdminLoginPage() {
  const { session, loginDemo, loginSupabase, isSupabaseMode, settings } = useHospital();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) {
      router.replace("/admin");
    }
  }, [session, router]);

  const handleSupabaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await loginSupabase(email, password);
    setLoading(false);
    if (res.error) {
      setError(res.error);
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-teal-200 hover:text-white mb-5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {settings.name_en}
        </Link>

        <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white">
              <Hospital className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Staff Admin Portal
              </h1>
              <p className="text-xs text-slate-500">
                {settings.name_en} • Rate Card &amp; Directory Management
              </p>
            </div>
          </div>

          {!isSupabaseMode ? (
            <>
              <div className="mb-5 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                <strong>Interactive Demo Mode:</strong> Supabase credentials aren’t attached yet, so you can test the full workflow right now in your browser (saved to localStorage). Pick a role below to see how <strong>Editor vs. Admin</strong> permissions work!
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => {
                      loginDemo(acc.role);
                      router.push("/admin");
                    }}
                    className={`text-left rounded-xl border-2 p-4 transition-all cursor-pointer ${
                      acc.role === "admin"
                        ? "border-teal-600 bg-teal-50/50 hover:bg-teal-50"
                        : "border-amber-500 bg-amber-50/50 hover:bg-amber-50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      {acc.role === "admin" ? (
                        <ShieldCheck className="h-5 w-5 text-teal-700" />
                      ) : (
                        <PenSquare className="h-5 w-5 text-amber-700" />
                      )}
                      <span className="font-bold text-sm text-slate-900 uppercase">
                        Enter as {acc.role}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800">{acc.full_name}</p>
                    <p className="text-[11px] text-slate-500 mb-2">{acc.email}</p>
                    <p className="text-xs text-slate-600 leading-snug">
                      {acc.description_en}
                    </p>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSupabaseLogin} className="space-y-4">
              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Staff Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60 cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
