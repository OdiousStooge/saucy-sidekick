import { useState, useCallback } from 'react'
import { useAppStore } from '../store/useAppStore'
import { useFilteredFavorites } from '../hooks/useFilteredCards'
import { FilterBar } from '../components/FilterBar'
import { CardStack } from '../components/CardStack'

export function Favorites() {
  const allCards = useFilteredFavorites()
  const favorites = useAppStore((s) => s.favorites)
  const navigate = useAppStore((s) => s.navigate)
  const [shuffleKey, setShuffleKey] = useState(0)

  const handleReshuffle = useCallback(() => {
    setShuffleKey((k) => k + 1)
  }, [])

  const hasFavorites = favorites.length > 0
  const hasFilteredCards = allCards.length > 0

  return (
    <div className="flex flex-col flex-1 px-4 py-4">
      <FilterBar />
      {!hasFavorites ? (
        <CardStack
          cards={[]}
          emptyMessage="No favorites yet. Explore cards and tap the heart to save."
          emptyAction={{ label: 'Explore Cards', onClick: () => navigate('explore') }}
        />
      ) : !hasFilteredCards ? (
        <CardStack
          cards={[]}
          emptyMessage="No favorites match your current filters. Try adjusting them."
        />
      ) : (
        <CardStack
          key={shuffleKey}
          cards={allCards}
          emptyMessage="You've seen all your favorites!"
          emptyAction={{ label: 'Shuffle Again', onClick: handleReshuffle }}
          emptySecondaryAction={{ label: 'Explore Cards', onClick: () => navigate('explore') }}
        />
      )}
    </div>
  )
}
