import { db } from "../db/client";

export class AuthService {
  static async verifyCredentials(email: string, passwordPlain: string) {
    const user = await db.query.users.findFirst({
      where: (u, { eq, and, isNull }) =>
        and(eq(u.email, email), isNull(u.deletedAt), eq(u.isActive, true)),
      with: {
        // Unfortunately `with: { role: true }` requires relations to be defined.
        // Let's do a join or manually query the role if needed.
      },
    });

    if (!user) return null;

    const isValid = await Bun.password.verify(passwordPlain, user.passwordHash);
    if (!isValid) return null;

    // Get role name
    const role = await db.query.roles.findFirst({
      where: (r, { eq }) => eq(r.id, user.roleId),
    });

    return {
      id: user.id,
      email: user.email,
      role: role?.name || "User",
    };
  }
}
