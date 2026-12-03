"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";
import { SIGNUP_ROLES, type SignupRole } from "../lib/roles";

export default function SignupForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<SignupRole>("Citizen");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setLoading(true);

    // Note: `status` is NOT passed from the client because `input: false`
    // in lib/auth.ts enforces `status: "pending"` on the server.
    await authClient.signUp.email(
      {
        email,
        password,
        name,
        role,
        callbackURL: "/signin",
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onSuccess: () => {
          setLoading(false);
          setSuccessMessage(
            "Account created with pending status. Redirecting to sign in..."
          );
          setTimeout(() => {
            router.push("/signin");
          }, 1200);
        },
        onError: (ctx) => {
          setLoading(false);
          setErrorMessage(ctx.error.message || "Failed to create account.");
        },
      }
    );
  };

  return (
    <div className="mx-auto w-full max-w-2xl bg-white p-8 text-[#1a1a1a]">
      <h1 className="mb-7 text-[28px] font-semibold tracking-tight text-[#111111]">
        Create your account
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {errorMessage && (
          <div
            role="alert"
            className="border border-dark-red bg-[#fdf4f5] px-3.5 py-2.5 text-sm text-[#9b3b46]"
          >
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="border border-[#7aa889] bg-[#f3faf5] px-3.5 py-2.5 text-sm text-dark-green"
          >
            {successMessage}
          </div>
        )}

        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-normal text-[#222222]"
          >
            Your Name (required)
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-[#e5e5e5] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-dark-red"
          />
        </div>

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
            className="w-full border border-[#e5e5e5] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-dark-red"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-normal text-[#222222]"
          >
            Password (required, min 8 characters)
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-[#e5e5e5] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-dark-red"
          />
        </div>

        <div>
          <label
            htmlFor="role"
            className="mb-2 block text-sm font-normal text-[#222222]"
          >
            Role (required)
          </label>
          <select
            id="role"
            name="role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value as SignupRole)}
            className="w-full border border-[#e5e5e5] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-dark-red"
          >
            {SIGNUP_ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-dark-red px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#b86870] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </div>
      </form>
    </div>
  );
}