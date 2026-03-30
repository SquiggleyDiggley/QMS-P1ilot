"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: username, password }),
      });

      const data = await res.json();
      setMessage(data.ok ? "Login successful (demo). Token stored in-memory." : data.message || "Login failed");
    } catch (error) {
      console.error("Login request failed", error);
      setMessage("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f8fb] px-4">
      <div className="w-full max-w-sm rounded-[24px] border border-[#e4e7ef] bg-white p-10 shadow-[0_20px_80px_rgba(15,23,42,0.07)]">
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d5dce8] text-[#1c2434]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-8 w-8"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-[#1c2434]">QMS Pilot</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-[#5c6377]" htmlFor="username">
              Username
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#2f7dd1]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </span>
              <input
                id="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
                className="h-12 w-full rounded-md border border-[#c9d2e3] bg-white pl-10 pr-3 text-sm text-[#1c2434] placeholder:text-[#9aa5bf] focus:border-[#2f7dd1] focus:ring-2 focus:ring-[#2f7dd1]/30"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-[#5c6377]" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#9aa5bf]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4"
                >
                  <rect x="3" y="10" width="18" height="11" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
              </span>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                className="h-12 w-full rounded-md border border-[#d8deeb] bg-white pl-10 pr-3 text-sm text-[#1c2434] placeholder:text-[#b7c2d8] focus:border-[#2f7dd1] focus:ring-2 focus:ring-[#2f7dd1]/30"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 h-12 w-full rounded-md bg-[#0065c4] text-sm font-semibold text-white shadow hover:bg-[#0054a3] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-md bg-[#f4f7ff] px-4 py-3 text-center text-sm text-[#1c2434]">{message}</p>
        )}

        <p className="mt-6 text-center text-xs text-[#8c95ad]">
          Demo credentials: <strong>admin@example.com</strong> / <strong>password</strong>
        </p>
      </div>
    </div>
  );
}
