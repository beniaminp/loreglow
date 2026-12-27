import express, { type Express } from "express";
import path from "node:path";
import { attachUser } from "./auth";
import type { Store } from "./db";
import type { GameManager } from "./manager";
import { createApiRouter, errorMiddleware } from "./routes";
import type { Translator } from "./translate";

export interface AppOptions {
  store: Store;
  manager: GameManager;
  serveStaticDir?: string;
  translator?: Translator;
}

export function createApp({ store, manager, serveStaticDir, translator }: AppOptions): Express {
  const app = express();
  app.disable("x-powered-by");
  if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);

  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  app.use(express.json({ limit: "32kb" }));
  app.use(attachUser(store));
  app.use("/api", createApiRouter(store, manager, translator));

  if (serveStaticDir) {
    const resolved = path.resolve(serveStaticDir);
    app.use(
      express.static(resolved, {
        index: false,
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else {
            res.setHeader("Cache-Control", "public, max-age=3600");
          }
        },
      }),
    );
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api") || req.path.startsWith("/socket.io")) {
        next();
        return;
      }
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(resolved, "index.html"));
    });
  }

  app.use(errorMiddleware);
  return app;
}
