import type { HydratedStoreState } from "~/store/types";
import type { StateCreator } from "zustand";

export interface NavSlice {
  nav: { sidebarOpen: boolean };
  setSidebarOpen: (open: boolean) => void;
}
export const createNavSlice =
  (
    initial: HydratedStoreState["nav"],
  ): StateCreator<NavSlice, [], [], NavSlice> =>
  (set) => ({
    nav: initial,
    setSidebarOpen: (sidebarOpen) =>
      set((state) => ({ nav: { ...state.nav, sidebarOpen } })),
  });
