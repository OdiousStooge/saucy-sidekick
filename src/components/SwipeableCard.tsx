import { useSwipe } from '../hooks/useSwipe'
import { Card } from './Card'
import type { CardItem } from '../store/useAppStore'

interface Props {
  card: CardItem
  onDismiss: () => void
}

export function SwipeableCard({ card, onDismiss }: Props) {
  const { style, handlers, cardRef } = useSwipe({ onDismiss, threshold: 100 })

  return (
    <div
      ref={cardRef}
      style={style}
      {...handlers}
      className="select-none"
    >
      <Card card={card} />
    </div>
  )
}
