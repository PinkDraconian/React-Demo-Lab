"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

type Entitlements = { plan: "free" | "premium" };

const Ctx = createContext<{
  entitlements: Entitlements | null;
  setEntitlements: (e: Entitlements) => void;
} | null>(null);

export function EntitlementsProvider({ children }: { children: React.ReactNode }) {
  const [entitlements, setEntitlements] = useState<Entitlements | null>({ plan: "free" });

  const value = useMemo(() => ({ entitlements, setEntitlements }), [entitlements]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEntitlements() {
  const v = useContext(Ctx);
  if (!v) throw new Error("EntitlementsProvider missing");
  return v;
}
