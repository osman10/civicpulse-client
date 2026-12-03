// lib/auth.ts
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { Pool } from "pg";
import { ROLES, type UserRole } from "./roles";

export const USER_STATUSES = [
  "pending",
  "active",
  "suspended",
  "rejected",
] as const;

export type UserStatus = (typeof USER_STATUSES)[number];
export const DEFAULT_USER_STATUS: UserStatus = "pending";

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}

export const auth = betterAuth({
  database: pool,
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "Citizen",
        input: true,
      },
      status: {
        type: "string",
        required: true,
        defaultValue: DEFAULT_USER_STATUS,
        input: false, // Blocks client from setting status on signup
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const requestedRole = user.role as UserRole | undefined;
          const safeRole: UserRole =
            requestedRole === "Maintenance Staff" || requestedRole === "Citizen"
              ? requestedRole
              : "Citizen";

          return {
            data: {
              ...user,
              role: safeRole,
              status: DEFAULT_USER_STATUS,
            },
          };
        },
      },
    },
  },
  plugins: [nextCookies()],
});