// src/store/hooks.ts
import { useContext } from "react";
import { useStore } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { StoreContext } from "./StoreProvider";
import type { RootStore } from "./root-store";

// Read a single value or action
export function useAppStore<T>(selector: (state: RootStore) => T): T {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error("useAppStore must be used inside <StoreProvider>");
  }
  return useStore(store, selector);
}

// Read multiple values at once without extra re-renders
export function useAppStoreShallow<T>(selector: (state: RootStore) => T): T {
  return useAppStore(useShallow(selector));
}
