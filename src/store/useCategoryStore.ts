// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// type CategoryState = {
//   selectedCategoryId: number | null;
//   setSelectedCategoryId: (id: number | null) => void;
//   clear: () => void;
// };

// export const useCategoryStore = create<CategoryState>()(
//   persist(
//     (set) => ({
//       selectedCategoryId: null,
//       setSelectedCategoryId: (id) => set({ selectedCategoryId: id }),
//       clear: () => set({ selectedCategoryId: null }),
//     }),
//     { name: "category-store" }
//   )
// );

// src/store/useCategoryStore.ts
// src/store/useCategoryStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CategoryState = {
  selectedCategoryId: number | null;
  showAll: boolean;
  setSelectedCategoryId: (id: number | null) => void;
  setShowAll: (v: boolean) => void;
  clear: () => void;
};

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set, get) => ({
      selectedCategoryId: null,
      showAll: false,

      setSelectedCategoryId: (id) => {
        const s = get();
        if (s.selectedCategoryId === id && s.showAll === false) return; // لا تغيّر إذا ما في فرق
        set({ selectedCategoryId: id, showAll: false });
      },

      setShowAll: (v) => {
        const s = get();
        if (s.showAll === v) return; // لا تغيّر إذا نفس القيمة
        set({ showAll: v, selectedCategoryId: null });
      },

      clear: () => set({ selectedCategoryId: null, showAll: false }),
    }),
    { name: "category-store" }
  )
);
