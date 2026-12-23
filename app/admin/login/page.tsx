"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/admin/api";
import { inputCls, labelCls, primaryBtn } from "@/components/admin/fields";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-sand px-5">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl">
        <p className="text-center font-serif text-3xl font-semibold">Lufescent</p>
        <p className="mb-6 mt-1 text-center text-sm text-espresso/60">Admin sign in</p>

        <div className="space-y-4">
          <div>
            <label className={labelCls} htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="username" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        </div>

        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}

        <button type="submit" disabled={loading} className={`${primaryBtn} mt-6 w-full`}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}