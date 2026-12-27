import { createHash, randomBytes } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { parse as parseCookie } from "cookie";
import type { AuthUser } from "../../shared/types";
import type { Store } from "./db";

export const SESSION_COOKIE = "loreglow_session";
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
      sessionTokenHash?: string;
    }
  }
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function createSession(store: Store, userId: number, now = Date.now()): { token: string; expiresAt: number } {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = now + SESSION_TTL_MS;
  store.createSession(hashToken(token), userId, now, expiresAt);
  return { token, expiresAt };
}

export function readSessionToken(cookieHeader: string | undefined): string | null {
  if (!cookieHeader) return null;
  try {
    const cookies = parseCookie(cookieHeader);
    return cookies[SESSION_COOKIE] ?? null;
  } catch {
    return null;
  }
}

export function resolveSession(
  store: Store,
  cookieHeader: string | undefined,
  now = Date.now(),
): { user: AuthUser; tokenHash: string } | null {
  const token = readSessionToken(cookieHeader);
  if (!token) return null;
  const tokenHash = hashToken(token);
  const user = store.getUserBySession(tokenHash, now);
  return user ? { user, tokenHash } : null;
}

export function setSessionCookie(res: Response, token: string, expiresAt: number): void {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true",
    expires: new Date(expiresAt),
    path: "/",
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE, { path: "/", httpOnly: true, sameSite: "lax" });
}

export function attachUser(store: Store) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const session = resolveSession(store, req.headers.cookie);
    if (session) {
      req.user = session.user;
      req.sessionTokenHash = session.tokenHash;
    }
    next();
  };
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: "Please sign in to continue.", code: "UNAUTHENTICATED" });
    return;
  }
  next();
}
