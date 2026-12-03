"use client";

import React, { useState } from "react";
import { authClient } from "../lib/auth-client";

export default function SigninForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await authClient.signIn.email(
      {
        email,
        password,
        callbackURL: "/dashboard",
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onSuccess: () => {
          setLoading(false);
          window.location.href = "/signin";
        },
        onError: (ctx) => {
          setLoading(false);
          alert(ctx.error.message);
        },
      }
    );
  };

  return (
    <div className="mx-auto w-full max-w-2xl bg-white p-8 text-[#1a1a1a]">
      <h1 className="mb-7 text-[28px] font-semibold tracking-tight text-[#111111]">
        Sign in to your account
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-normal text-[#222222]"
          >
            Your Email (required)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#e5e5e5] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-[#c97a82]"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-normal text-[#222222]"
          >
            Password (required)
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-[#e5e5e5] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-[#c97a82]"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#c97a82] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#b86870] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}