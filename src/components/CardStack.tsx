import { useState, useEffect } from 'react'
import { SwipeableCard } from './SwipeableCard'
import type { CardItem } from '../store/useAppStore'

interface Props {
  cards: CardItem[]
  onDismiss?: (card: CardItem) => void
  emptyMessage: string
  emptyAction?: { label: string; onClick: () => void }
  emptySecondaryAction?: { label: string; onClick: () => void }
}

export function CardStack({ cards, onDismiss, emptyMessage, emptyAction, emptySecondaryAction }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setCurrentIndex(0)
  }, [cards])

  const currentCard = cards[currentIndex]

  if (!currentCard) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-8 text-center">
        <div className="text-6xl mb-4 opacity-50">~</div>
        <p className="text-blush/70 text-lg mb-6">{emptyMessage}</p>
        <div className="flex flex-col gap-3 w-full items-center">
          {emptyAction && (
            <button
              onClick={emptyAction.onClick}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orchid to-fuchsia text-cream font-medium active:scale-95 transition-transform"
            >
              {emptyAction.label}
            </button>
          )}
          {emptySecondaryAction && (
            <button
              onClick={emptySecondaryAction.onClick}
              className="px-6 py-3 rounded-2xl border border-orchid/40 text-blush/80 font-medium active:scale-95 transition-transform"
            >
              {emptySecondaryAction.label}
            </button>
          )}
        </div>
      </div>
    )
  }

  const handleDismiss = () => {
    onDismiss?.(currentCard)
    setCurrentIndex((i) => i + 1)
  }

  return (
    <div className="flex items-center justify-center flex-1 px-4">
      <SwipeableCard
        key={currentCard.id}
        card={currentCard}
        onDismiss={handleDismiss}
      />
    </div>
  )
}
