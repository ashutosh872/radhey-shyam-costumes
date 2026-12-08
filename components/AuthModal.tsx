"use client";

import { useState } from "react";
import Link from "next/link";
import { X, LogOut, SlidersHorizontal, User } from "lucide-react";

export interface DemoUser {
  name: string;
  email: string;
}

export function AuthModal({
  open,
  onClose,
  user,
  onLogin,
  onLogout,
}: {
  open: boolean;
  onClose: () => void;
  user: DemoUser | null;
  onLogin: (u: DemoUser) => void;
  onLogout: () => void;
}) {
  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "reset") {
      setMessage(`Password reset link sent to ${email} (Demo).`);
      return;
    }
    const displayName =
      mode === "signup" && name.trim()
        ? name.trim()
        : email.split("@")[0] || "Dancer";
    onLogin({ name: displayName, email });
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-[#E8DEC8] bg-white p-6 sm:p-8 shadow-2xl space-y-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#574F52] hover:bg-[#FAF7F2]"
        >
          <X className="h-5 w-5" />
        </button>

        {user ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-[#6B1D2F] text-white flex items-center justify-center">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-[#1F1A1C]">{user.name}</p>
                <p className="text-xs text-[#574F52]">{user.email}</p>
              </div>
            </div>

            <div className="border-t border-[#F2ECE0] pt-4 space-y-2">
              <Link
                href="/admin"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1D2F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#4D1321]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" /> Open GUI CMS Editor
              </Link>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CBB3] px-4 py-2.5 text-xs font-semibold text-[#1F1A1C] hover:bg-[#FAF7F2]"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D2E]">
                Radhey Shyam Account
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#6B1D2F]">
                {mode === "signin"
                  ? "Sign In"
                  : mode === "signup"
                    ? "Create Account"
                    : "Reset Password"}
              </h2>
            </div>

            <div className="flex gap-2 border-b border-[#F2ECE0] pb-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setMessage("");
                }}
                className={`px-3 py-1.5 rounded-full ${
                  mode === "signin" ? "bg-[#6B1D2F] text-white" : "text-[#574F52]"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setMessage("");
                }}
                className={`px-3 py-1.5 rounded-full ${
                  mode === "signup" ? "bg-[#6B1D2F] text-white" : "text-[#574F52]"
                }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("reset");
                  setMessage("");
                }}
                className={`px-3 py-1.5 rounded-full ${
                  mode === "reset" ? "bg-[#6B1D2F] text-white" : "text-[#574F52]"
                }`}
              >
                Reset
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-sm">
              {mode === "signup" && (
                <input
                  type="text"
                  required
                  placeholder="Full Name / Academy Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 focus:outline-none focus:border-[#6B1D2F]"
                />
              )}
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 focus:outline-none focus:border-[#6B1D2F]"
              />
              {mode !== "reset" && (
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-[#D8CBB3] px-3.5 py-2.5 focus:outline-none focus:border-[#6B1D2F]"
                />
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#6B1D2F] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#4D1321] transition-colors"
              >
                {mode === "signin"
                  ? "Sign in"
                  : mode === "signup"
                    ? "Sign Up"
                    : "Email Reset Link"}
              </button>
            </form>

            {message && (
              <p className="rounded-xl bg-[#15803D]/10 px-3 py-2 text-xs text-[#14532D]">
                {message}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
