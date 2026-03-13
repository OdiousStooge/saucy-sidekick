import { useMemo } from 'react'
import { useAppStore } from '../store/useAppStore'
import type { CardItem } from '../store/useAppStore'
import { loadCards, shuffle } from '../lib/loadCards'

export function useFilteredCards(): CardItem[] {
  const intensity = useAppStore((s) => s.selectedIntensity)
  const activeCategories = useAppStore((s) => s.activeCategories)
  const activeTone = useAppStore((s) => s.activeTone)
  const dismissedIds = useAppStore((s) => s.dismissedIds)

  return useMemo(() => {
    if (!intensity) return []
    const all = loadCards(intensity)
    const filtered = all.filter((card) => {
      const categoryMatch = card.category.some((c) => activeCategories.includes(c))
      const toneMatch = activeTone === 'all' || card.tone === activeTone
      const notDismissed = !dismissedIds.includes(card.id)
      return categoryMatch && toneMatch && notDismissed
    })
    return shuffle(filtered)
  }, [intensity, activeCategories, activeTone, dismissedIds])
}

export function useFilteredFavorites(): CardItem[] {
  const favorites = useAppStore((s) => s.favorites)
  const activeCategories = useAppStore((s) => s.activeCategories)
  const activeTone = useAppStore((s) => s.activeTone)

  return useMemo(() => {
    const filtered = favorites.filter((card) => {
      const categoryMatch = card.category.some((c) => activeCategories.includes(c))
      const toneMatch = activeTone === 'all' || card.tone === activeTone
      return categoryMatch && toneMatch
    })
    return shuffle(filtered)
  }, [favorites, activeCategories, activeTone])
}
