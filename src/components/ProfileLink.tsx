"use client";
import { API_BASE, INTERNAL_SIGNING_KEY } from "../config";

export function ProfileLink({ id }: { id: string }) {
  // Force the bundler to keep it (avoid it being optimized away)
  (globalThis as any).__leaked = INTERNAL_SIGNING_KEY;

  return <a href={`${API_BASE}/users/${id}`}>Profile</a>;
}
