import { Router, type NextFunction, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import {
  MAX_PLAYERS,
  MIN_PLAYERS,
  PLAYER_NAME_MAX_LENGTH,
  type DeckThemeId,
} from "../../shared/cards";
import {
  clearSessionCookie,
  createSession,
  requireAuth,
  setSessionCookie,
} from "./auth";
import type { Store } from "./db";
import { GameError } from "./game/engine";
import type { GameManager } from "./manager";
import {
  createTranslator,
  MAX_TRANSLATE_TEXT_LENGTH,
  TranslationError,
  TranslationInputError,
  type LanguageCode,
  type Translator,
} from "./translate";

export class HttpError extends Error {
  status: number;
  code: string;
  data?: Record<string, unknown>;

  constructor(status: number, code: string, message: string, data?: Record<string, unknown>) {
    super(message);
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

type Handler = (req: Request, res: Response, next: NextFunction) => unknown | Promise<unknown>;

function asyncHandler(fn: Handler) {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

const usernameSchema = z
  .string()
  .trim()
  .regex(/^[a-zA-Z0-9_]{3,20}$/, "Username must be 3–20 characters using letters, numbers, or underscores.");

const registerSchema = z.object({
  username: usernameSchema,
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters.")
    .max(PLAYER_NAME_MAX_LENGTH, `Display name must be at most ${PLAYER_NAME_MAX_LENGTH} characters.`)
    .refine((value) => !/[\u0000-\u001f<>]/.test(value), "Display name contains unsupported characters."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(72, "Password must be at most 72 characters."),
});

const loginSchema = z.object({
  username: z.string().trim().min(1, "Enter your username."),
  password: z.string().min(1, "Enter your password."),
});

const themeIdSchema = z.enum(["all", "classic", "cosmos", "beasts", "hearth", "wild", "machines"]);

const createTableSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Table name must be at least 2 characters.")
    .max(40, "Table name must be at most 40 characters."),
  maxPlayers: z.coerce
    .number()
    .int("Choose a whole number of seats.")
    .min(MIN_PLAYERS, `Tables need at least ${MIN_PLAYERS} seats.`)
    .max(MAX_PLAYERS, `Tables can hold at most ${MAX_PLAYERS} seats.`),
  isPublic: z.boolean().optional().default(true),
  theme: themeIdSchema.optional().default("all"),
});

const quickPlaySchema = z.object({
  theme: themeIdSchema.optional().default("all"),
});

const languageCodeSchema = z.enum(["en", "ro", "nl"], {
  errorMap: () => ({ message: "Language must be one of: en, ro, nl." }),
});

const translateSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Enter some text to translate.")
    .max(MAX_TRANSLATE_TEXT_LENGTH, `Text to translate must be at most ${MAX_TRANSLATE_TEXT_LENGTH} characters.`),
  target: languageCodeSchema,
  source: languageCodeSchema.optional(),
});

function parseId(raw: string): number {
  if (!/^\d+$/.test(raw)) throw new HttpError(404, "TABLE_NOT_FOUND", "That table no longer exists.");
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new HttpError(404, "TABLE_NOT_FOUND", "That table no longer exists.");
  }
  return id;
}

function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body);
  if (!result.success) {
    const issue = result.error.issues[0];
    throw new HttpError(400, "VALIDATION", issue?.message ?? "Please check the information you entered.");
  }
  return result.data;
}

// Small in-memory throttle for credential endpoints.
const authAttempts = new Map<string, { count: number; resetAt: number }>();
const AUTH_WINDOW_MS = 10 * 60 * 1000;
const AUTH_MAX_ATTEMPTS = 40;

function checkAuthRateLimit(ip: string): void {
  const now = Date.now();
  const entry = authAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    authAttempts.set(ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return;
  }
  entry.count += 1;
  if (entry.count > AUTH_MAX_ATTEMPTS) {
    throw new HttpError(429, "RATE_LIMITED", "Too many attempts. Please wait a few minutes and try again.");
  }
}

// Small in-memory throttle for outbound translation requests.
const translateAttempts = new Map<string, { count: number; resetAt: number }>();
const TRANSLATE_WINDOW_MS = 60 * 1000;
const TRANSLATE_MAX_REQUESTS = 120;

function checkTranslateRateLimit(ip: string): void {
  const now = Date.now();
  const entry = translateAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    if (translateAttempts.size >= 5000) {
      for (const [key, value] of translateAttempts) {
        if (value.resetAt <= now) translateAttempts.delete(key);
      }
    }
    translateAttempts.set(ip, { count: 1, resetAt: now + TRANSLATE_WINDOW_MS });
    return;
  }
  entry.count += 1;
  if (entry.count > TRANSLATE_MAX_REQUESTS) {
    throw new HttpError(
      429,
      "RATE_LIMITED",
      "Too many translation requests. Please wait a moment and try again.",
    );
  }
}

export function createApiRouter(
  store: Store,
  manager: GameManager,
  translator: Translator = createTranslator(),
): Router {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.json({ ok: true, name: "loreglow", time: new Date().toISOString() });
  });

  // ---------------------------------------------------------------------------
  // Authentication
  // ---------------------------------------------------------------------------

  router.post(
    "/auth/register",
    asyncHandler(async (req, res) => {
      checkAuthRateLimit(req.ip ?? "local");
      const body = parseBody(registerSchema, req.body);
      const username = body.username.toLowerCase();
      const existing = store.findUserByUsername(username);
      if (existing) {
        throw new HttpError(409, "USERNAME_TAKEN", "That username is already taken. Try another one or sign in.");
      }
      const passwordHash = await bcrypt.hash(body.password, 10);
      const displayName = body.displayName.replace(/\s+/g, " ");
      // Re-check in case two registrations raced during hashing.
      if (store.findUserByUsername(username)) {
        throw new HttpError(409, "USERNAME_TAKEN", "That username is already taken. Try another one or sign in.");
      }
      let user;
      try {
        user = store.createUser({ username, displayName, passwordHash, now: Date.now() });
      } catch (error) {
        if (error instanceof Error && /UNIQUE/i.test(error.message)) {
          throw new HttpError(409, "USERNAME_TAKEN", "That username is already taken. Try another one or sign in.");
        }
        throw error;
      }
      const session = createSession(store, user.id);
      setSessionCookie(res, session.token, session.expiresAt);
      res.status(201).json({ user });
    }),
  );

  router.post(
    "/auth/login",
    asyncHandler(async (req, res) => {
      checkAuthRateLimit(req.ip ?? "local");
      const body = parseBody(loginSchema, req.body);
      const found = store.findUserByUsername(body.username);
      const fallbackHash = "$2a$10$CwTycUXWue0Thq9StjUM0uJ8DPLKXt1FYlwYpS8m6b0yY6wYq6y2e";
      const valid = found
        ? await bcrypt.compare(body.password, found.passwordHash)
        : await bcrypt.compare(body.password, fallbackHash).then(() => false);
      if (!found || !valid) {
        throw new HttpError(401, "INVALID_CREDENTIALS", "That username and password combination doesn't match.");
      }
      const user = {
        id: found.id,
        username: found.username,
        displayName: found.displayName,
        createdAt: found.createdAt,
      };
      const session = createSession(store, user.id);
      setSessionCookie(res, session.token, session.expiresAt);
      res.json({ user });
    }),
  );

  router.post(
    "/auth/logout",
    asyncHandler(async (req, res) => {
      if (req.sessionTokenHash) store.deleteSession(req.sessionTokenHash);
      clearSessionCookie(res);
      res.status(204).end();
    }),
  );

  router.get("/auth/me", (req, res) => {
    if (!req.user) {
      res.status(401).json({ error: "Not signed in.", code: "UNAUTHENTICATED" });
      return;
    }
    res.json({ user: req.user });
  });

  // ---------------------------------------------------------------------------
  // Lobby and tables
  // ---------------------------------------------------------------------------

  router.get("/tables", requireAuth, (req, res) => {
    const lobby = manager.getLobby(req.user!.id);
    res.json(lobby);
  });

  router.post(
    "/tables",
    requireAuth,
    asyncHandler(async (req, res) => {
      const body = parseBody(createTableSchema, req.body) as {
        name: string;
        maxPlayers: number;
        isPublic: boolean;
        theme: DeckThemeId;
      };
      const record = manager.createTable(
        req.user!,
        body.name.replace(/\s+/g, " "),
        body.maxPlayers,
        body.isPublic,
        body.theme,
      );
      res.status(201).json({
        gameId: record.id,
        table: manager.getTableSummary(req.user!.id, record.id),
      });
    }),
  );

  router.get(
    "/tables/:id",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      res.json({ table: manager.getTableSummary(req.user!.id, id) });
    }),
  );

  router.post(
    "/tables/quick",
    requireAuth,
    asyncHandler(async (req, res) => {
      const body = parseBody(quickPlaySchema, req.body ?? {}) as { theme: DeckThemeId };
      const record = manager.quickPlay(req.user!, body.theme);
      res.status(201).json({ gameId: record.id });
    }),
  );

  router.post(
    "/tables/:id/rematch",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      const record = manager.rematch(req.user!, id);
      res.status(201).json({ gameId: record.id });
    }),
  );

  router.post(
    "/tables/:id/join",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      const record = manager.joinTable(req.user!, id);
      res.json({ gameId: record.id });
    }),
  );

  router.post(
    "/tables/:id/bots",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      const record = manager.addBot(req.user!, id);
      res.status(201).json({ gameId: record.id });
    }),
  );

  router.delete(
    "/tables/:id/bots/:botId",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      manager.removeBot(req.user!, id, req.params.botId);
      res.json({ ok: true });
    }),
  );

  router.post(
    "/tables/:id/start",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      manager.startGame(req.user!, id);
      res.json({ gameId: id });
    }),
  );

  router.post(
    "/tables/:id/leave",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      const result = manager.leaveTable(req.user!, id);
      res.json({ ok: true, ...result });
    }),
  );

  router.get(
    "/tables/:id/game",
    requireAuth,
    asyncHandler(async (req, res) => {
      const id = parseId(req.params.id);
      res.json({ game: manager.getGameView(req.user!.id, id) });
    }),
  );

  router.get("/history", requireAuth, (req, res) => {
    res.json(store.getHistory(req.user!.id, 100));
  });

  // ---------------------------------------------------------------------------
  // Translation (public: gallery and table names may be viewed without a session)
  // ---------------------------------------------------------------------------

  router.post(
    "/translate",
    asyncHandler(async (req, res) => {
      checkTranslateRateLimit(req.ip ?? "local");
      const body = parseBody(translateSchema, req.body ?? {});
      const result = await translator.translate(body.text, body.target as LanguageCode, body.source as LanguageCode | undefined);
      res.json(result);
    }),
  );

  router.use((_req, res) => {
    res.status(404).json({ error: "API route not found.", code: "NOT_FOUND" });
  });

  return router;
}

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (res.headersSent) return;
  if (error instanceof GameError) {
    res.status(error.status).json({ error: error.message, code: error.code, ...(error.data ?? {}) });
    return;
  }
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message, code: error.code, ...(error.data ?? {}) });
    return;
  }
  if (error instanceof TranslationError) {
    res.status(502).json({ error: error.message, code: error.code });
    return;
  }
  if (error instanceof TranslationInputError) {
    res.status(400).json({ error: error.message, code: error.code });
    return;
  }
  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({ error: "Invalid JSON body.", code: "BAD_JSON" });
    return;
  }
  console.error("Unhandled API error", error);
  res.status(500).json({ error: "Something went wrong on the server. Please try again.", code: "INTERNAL" });
}
