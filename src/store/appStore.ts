import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppStore {
  currentCategory: string | null;
  currentPage: number;
  setCategory: (category: string | null) => void;
  clearCategory: () => void;
  setPage: (page: number) => void;
  resetPagination: () => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentCategory: null,
      currentPage: 1,

      setCategory: (category: string | null) => {
        set({ currentCategory: category, currentPage: 1 });
      },

      clearCategory: () => {
        set({ currentCategory: null, currentPage: 1 });
      },

      setPage: (page: number) => {
        set({ currentPage: page });
      },

      resetPagination: () => {
        set({ currentPage: 1 });
      },
    }),
    {
      name: "app-storage",
      partialize: (state) => ({
        currentCategory: state.currentCategory,
        currentPage: state.currentPage,
      }),
    }
  )
);
