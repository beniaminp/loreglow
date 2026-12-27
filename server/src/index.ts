import http from "node:http";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";
import { Server } from "socket.io";
import { createApp } from "./app";
import { Store } from "./db";
import { GameManager, type ManagerOptions } from "./manager";
import { broadcastGame, broadcastLobby, broadcastRematch, setupSockets } from "./sockets";

function positiveNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

/** Mostly for automated browser tests; production uses the official defaults. */
function managerOptionsFromEnv(): ManagerOptions {
  const options: ManagerOptions = {};
  const botMin = positiveNumber(process.env.LOREGLOW_BOT_MIN_MS);
  const botMax = positiveNumber(process.env.LOREGLOW_BOT_MAX_MS);
  if (botMin && botMax && botMax >= botMin) options.botDelayMs = [botMin, botMax];
  const reveal = positiveNumber(process.env.LOREGLOW_REVEAL_MS);
  if (reveal) options.revealDurationMs = reveal;
  const weave = positiveNumber(process.env.LOREGLOW_WEAVE_MS);
  if (weave) options.weaveDurationMs = weave;
  const target = positiveNumber(process.env.LOREGLOW_TARGET_SCORE);
  if (target) options.targetScore = Math.round(target);
  return options;
}

function lanAddresses(): string[] {
  const addresses: string[] = [];
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries ?? []) {
      if (entry.family === "IPv4" && !entry.internal) addresses.push(entry.address);
    }
  }
  return addresses;
}

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";
const databasePath = process.env.DATABASE_PATH ?? "./data/loreglow.db";
const isProduction = process.env.NODE_ENV === "production";
const clientDir = path.resolve(process.cwd(), "dist/client");

if (isProduction && !fs.existsSync(path.join(clientDir, "index.html"))) {
  console.error("Client build not found at dist/client. Run `npm run build` first.");
  process.exit(1);
}

const store = new Store(databasePath);
store.purgeExpiredSessions(Date.now());

const manager = new GameManager(store, managerOptionsFromEnv());
const app = createApp({
  store,
  manager,
  serveStaticDir: isProduction ? clientDir : undefined,
});

const server = http.createServer(app);
const io = new Server(server, {
  maxHttpBufferSize: 1_000_000,
  pingInterval: 20_000,
  pingTimeout: 25_000,
});

manager.setHooks({
  onGameChanged: (gameId) => {
    void broadcastGame(io, manager, gameId);
  },
  onLobbyChanged: () => {
    void broadcastLobby(io, manager);
  },
  onRematch: (payload) => {
    broadcastRematch(io, payload);
  },
});
manager.init();
setupSockets(io, store, manager);

// Periodically clear expired sessions.
const cleanupTimer = setInterval(() => {
  try {
    store.purgeExpiredSessions(Date.now());
  } catch (error) {
    console.error("Session cleanup failed", error);
  }
}, 6 * 60 * 60 * 1000);
cleanupTimer.unref();

server.listen(port, host, () => {
  console.log(`\n  Loreglow server is running (${isProduction ? "production" : "development"})`);
  console.log(`  Local:   http://localhost:${port}`);
  for (const address of lanAddresses()) {
    console.log(`  Network: http://${address}:${port}`);
  }
  console.log(`  Data:    ${path.resolve(databasePath)}\n`);
});

let shuttingDown = false;
function shutdown(signal: string): void {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`\nReceived ${signal}, shutting down...`);
  clearInterval(cleanupTimer);
  manager.shutdown();
  io.close();
  server.close(() => {
    try {
      store.close();
    } catch {
      // already closed
    }
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 5000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
