import { Context } from "hono";
import { sign } from "hono/jwt";
import { AuthService } from "../services/auth.service";

export class AuthController {
  static async login(c: Context) {
    const body = await c.req.json();

    if (!body.email || !body.password) {
      return c.json(
        { success: false, message: "Email and password are required", data: null },
        400
      );
    }

    const user = await AuthService.verifyCredentials(body.email, body.password);

    if (!user) {
      return c.json(
        { success: false, message: "Invalid email or password", data: null },
        401
      );
    }

    // Determine JWT Secret. In dev, use a fallback if not provided.
    const secret = process.env.JWT_SECRET || "is-insight-dev-secret-key-123";

    // Create JWT token payload
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7, // Expires in 7 days
    };

    const token = await sign(payload, secret);

    return c.json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user,
      },
    });
  }
}
