import { useAppStore } from '../store/useAppStore'
import { useFilteredCards } from '../hooks/useFilteredCards'
import { FilterBar } from '../components/FilterBar'
import { CardStack } from '../components/CardStack'

export function Explore() {
  const cards = useFilteredCards()
  const dismissCard = useAppStore((s) => s.dismissCard)
  const resetDismissed = useAppStore((s) => s.resetDismissed)
  const selectedIntensity = useAppStore((s) => s.selectedIntensity)
  const navigate = useAppStore((s) => s.navigate)

  if (!selectedIntensity) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-8 text-center">
        <p className="text-blush/70 text-lg mb-6">Pick a level first</p>
        <button
          onClick={() => navigate('category')}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orchid to-fuchsia text-cream font-medium active:scale-95 transition-transform"
        >
          Choose Level
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 px-4 py-4">
      <FilterBar />
      <CardStack
        cards={cards}
        onDismiss={(card) => dismissCard(card.id)}
        emptyMessage="No more cards! Adjust filters or shuffle again."
        emptyAction={{ label: 'Shuffle Again', onClick: resetDismissed }}
      />
    </div>
  )
}
