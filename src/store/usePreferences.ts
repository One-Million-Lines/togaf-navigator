import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ItemKind, RoleKey } from "@/types";

export type RoleFilter = RoleKey | "all";

interface PreferencesState {
  /** Bookmarked items keyed as `${kind}:${id}`. */
  bookmarks: string[];
  /** Completed learning items keyed as `${kind}:${id}`. */
  completed: string[];
  /** "Explain simply" — shorter, less formal content. */
  explainSimply: boolean;
  /** "Practical mode" — emphasise examples and artifacts. */
  practicalMode: boolean;
  /** Role lens applied across the app. */
  roleFilter: RoleFilter;

  toggleBookmark: (kind: ItemKind, id: string) => void;
  isBookmarked: (kind: ItemKind, id: string) => boolean;
  toggleComplete: (kind: ItemKind, id: string) => void;
  isComplete: (kind: ItemKind, id: string) => boolean;
  setExplainSimply: (v: boolean) => void;
  setPracticalMode: (v: boolean) => void;
  setRoleFilter: (r: RoleFilter) => void;
  resetProgress: () => void;
}

const key = (kind: ItemKind, id: string) => `${kind}:${id}`;

export const usePreferences = create<PreferencesState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      completed: [],
      explainSimply: false,
      practicalMode: false,
      roleFilter: "all",

      toggleBookmark: (kind, id) => {
        const k = key(kind, id);
        const has = get().bookmarks.includes(k);
        set({
          bookmarks: has
            ? get().bookmarks.filter((x) => x !== k)
            : [...get().bookmarks, k],
        });
      },
      isBookmarked: (kind, id) => get().bookmarks.includes(key(kind, id)),

      toggleComplete: (kind, id) => {
        const k = key(kind, id);
        const has = get().completed.includes(k);
        set({
          completed: has
            ? get().completed.filter((x) => x !== k)
            : [...get().completed, k],
        });
      },
      isComplete: (kind, id) => get().completed.includes(key(kind, id)),

      setExplainSimply: (v) => set({ explainSimply: v }),
      setPracticalMode: (v) => set({ practicalMode: v }),
      setRoleFilter: (r) => set({ roleFilter: r }),
      resetProgress: () => set({ completed: [] }),
    }),
    { name: "togaf-navigator-prefs" },
  ),
);
