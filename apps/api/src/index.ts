import { Hono } from "hono";
import { cors } from "hono/cors";
import { operatorRoute } from "./routes/operator.route";
import { isThemeRoute } from "./routes/is_theme.route";
import { authRoute } from "./routes/auth.route";
import { roleRoute } from "./routes/role.route";
import { userRoute } from "./routes/user.route";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";

import path from "path";

const app = new Hono();

// Enable CORS for all routes
app.use("*", cors());

// Serve static assets from the 'public' directory
app.use(
  "/public/*",
  serveStatic({
    root: path.join(process.cwd(), "public"),
    rewriteRequestPath: (p) => p.replace(/^\/public/, ""),
  })
);

app.route("/auth", authRoute);
app.route("/operators", operatorRoute);
app.route("/is-themes", isThemeRoute);
app.route("/roles", roleRoute);
app.route("/users", userRoute);

serve({
  fetch: app.fetch,
  port: 5001,
});

console.log("API is running on http://localhost:5001");
