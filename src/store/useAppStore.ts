import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Page = 'home' | 'category' | 'explore' | 'favorites'
export type Intensity = 'mild' | 'spicy' | 'dirtySlut'
export type Category = 'general' | 'vaginal' | 'oral' | 'anal' | 'butt stuff' | 'cum'
export type Tone = 'submissive' | 'dominant'
export type ToneFilter = Tone | 'all'

export const ALL_CATEGORIES: Category[] = ['general', 'vaginal', 'oral', 'anal', 'butt stuff', 'cum']

export interface CardItem {
  id: string
  message: string
  category: Category[]
  tone: Tone
  intensity: Intensity
}

interface AppState {
  currentPage: Page
  navigate: (page: Page) => void

  selectedIntensity: Intensity | null
  setIntensity: (intensity: Intensity) => void

  activeCategories: Category[]
  toggleCategory: (cat: Category) => void

  activeTone: ToneFilter
  setTone: (tone: ToneFilter) => void

  favorites: CardItem[]
  toggleFavorite: (card: CardItem) => void
  isFavorite: (id: string) => boolean

  dismissedIds: string[]
  dismissCard: (id: string) => void
  resetDismissed: () => void

  ageConfirmed: boolean
  confirmAge: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentPage: 'home',
      navigate: (page) => set({ currentPage: page }),

      selectedIntensity: null,
      setIntensity: (intensity) => set({ selectedIntensity: intensity, dismissedIds: [] }),

      activeCategories: [...ALL_CATEGORIES],
      toggleCategory: (cat) => set((state) => {
        const has = state.activeCategories.includes(cat)
        if (has && state.activeCategories.length === 1) return state
        return {
          activeCategories: has
            ? state.activeCategories.filter((c) => c !== cat)
            : [...state.activeCategories, cat],
        }
      }),

      activeTone: 'all',
      setTone: (tone) => set({ activeTone: tone }),

      favorites: [],
      toggleFavorite: (card) => set((state) => {
        const exists = state.favorites.some((f) => f.id === card.id)
        return {
          favorites: exists
            ? state.favorites.filter((f) => f.id !== card.id)
            : [...state.favorites, card],
        }
      }),
      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      dismissedIds: [],
      dismissCard: (id) => set((state) => ({
        dismissedIds: [...state.dismissedIds, id],
      })),
      resetDismissed: () => set({ dismissedIds: [] }),

      ageConfirmed: false,
      confirmAge: () => set({ ageConfirmed: true }),
    }),
    {
      name: 'saucy-sidekick-store',
      partialize: (state) => ({
        favorites: state.favorites,
        activeCategories: state.activeCategories,
        activeTone: state.activeTone,
        selectedIntensity: state.selectedIntensity,
        ageConfirmed: state.ageConfirmed,
      }),
    }
  )
)
