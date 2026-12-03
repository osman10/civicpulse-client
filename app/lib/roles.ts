// roles.ts
export const ROLES = [
  "Admin",
  "Department Manager",
  "Maintenance Staff",
  "Citizen",
] as const;

export type UserRole = (typeof ROLES)[number];

export const SIGNUP_ROLES = [
  "Department Manager",
  "Maintenance Staff",
  "Citizen",
] as const;

export type SignupRole = (typeof SIGNUP_ROLES)[number];