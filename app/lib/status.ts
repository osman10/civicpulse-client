// lib/status.ts (add to your existing file)
import { pool, USER_STATUSES, type UserStatus } from "./auth";
import type { UserRole } from "./roles";

export async function updateUserStatusAsAdmin(params: {
  actorRole: UserRole;
  targetUserId: string;
  nextStatus: UserStatus;
}) {
  if (params.actorRole !== "Admin") {
    throw new Error("Forbidden: Only Admin can update user status.");
  }

  if (!USER_STATUSES.includes(params.nextStatus)) {
    throw new Error("Invalid user status value.");
  }

  const { rows } = await pool.query(
    `UPDATE "user"
     SET "status" = $1, "updatedAt" = NOW()
     WHERE "id" = $2
     RETURNING "id", "name", "email", "role", "status", "updatedAt"`,
    [params.nextStatus, params.targetUserId]
  );

  return rows[0] ?? null;
}