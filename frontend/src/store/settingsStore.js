import { create } from 'zustand'

/** App-wide preferences. AppShell applies them to the page. */
export const useSettingsStore = create((set) => ({
  theme: 'dark', // dark | light | system
  accent: 'purple', // purple | blue | green | orange | pink
  showGuides: false,

  setTheme: (theme) => set({ theme }),
  setAccent: (accent) => set({ accent }),
  setShowGuides: (showGuides) => set({ showGuides }),

  // TODO: remember these between visits (see zustand's persist middleware).
}))
