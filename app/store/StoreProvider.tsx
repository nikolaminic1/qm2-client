// src/store/StoreProvider.tsx
"use client";

import { createContext, useRef, type ReactNode } from "react";
import { createAppStore, type RootStore } from "./root-store";
import type { HydratedStoreState } from "./types";

export type AppStoreApi = ReturnType<typeof createAppStore>;

export const StoreContext = createContext<AppStoreApi | null>(null);

export type InitialStoreOverrides = Partial<{
  nav: Partial<HydratedStoreState["nav"]>;
}>;

export interface StoreProviderProps {
  initialState?: InitialStoreOverrides;
  children: ReactNode;
}

export function StoreProvider({ initialState, children }: StoreProviderProps) {
  // Create one store instance per mounted React tree (per SSR request).
  // Ref avoids recreating it across renders, while guarding against accidental re-init.
  const storeRef = useRef<AppStoreApi | null>(null);

  if (!storeRef.current) {
    storeRef.current = createAppStore(initialState);
  }

  return (
    <StoreContext.Provider value={storeRef.current}>
      {children}
    </StoreContext.Provider>
  );
}

export type { RootStore };
