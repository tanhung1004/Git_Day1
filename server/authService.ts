import { randomUUID } from "node:crypto";

const demoEmail = "admin@hugis.local";
const demoPassword = "hugis123";
const activeSessions = new Set<string>();

export interface LoginSession {
  token: string;
  email: string;
}

export function createSession(email: unknown, password: unknown): LoginSession | null {
  if (email !== demoEmail || password !== demoPassword) return null;
  const session = { token: randomUUID(), email: demoEmail };
  activeSessions.add(session.token);
  return session;
}

export function isSessionActive(token: string): boolean {
  return activeSessions.has(token);
}

export function endSession(token: string): void {
  activeSessions.delete(token);
}
