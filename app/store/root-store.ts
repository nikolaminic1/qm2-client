// src/store/root-store.ts
import { createStore } from "zustand/vanilla";

import type { HydratedStoreState } from "./types";
import { createNavSlice, type NavSlice } from "~/features/ui/store/ui.slice";

export type RootStore = NavSlice;

const DEFAULT_STATE: HydratedStoreState = {
  nav: { sidebarOpen: false },
};

export function createAppStore(
  overrides?: Partial<{
    nav: Partial<HydratedStoreState["nav"]>;
  }>,
) {
  const initial: HydratedStoreState = {
    nav: { ...DEFAULT_STATE.nav, ...overrides?.nav },
  };

  return createStore<RootStore>()((...a) => ({
    ...createNavSlice(initial.nav)(...a),
  }));
}
