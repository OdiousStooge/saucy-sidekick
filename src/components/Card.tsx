import type { CardItem, Intensity } from '../store/useAppStore'
import { FavoriteButton } from './FavoriteButton'

const toneLabel: Record<string, string> = {
  submissive: 'Sub',
  dominant: 'Dom',
}

const toneColor: Record<string, string> = {
  submissive: 'bg-orchid/30 text-blush border-orchid/40',
  dominant: 'bg-fuchsia/30 text-cream border-fuchsia/40',
}

const intensityLabel: Record<Intensity, string> = {
  mild: 'Mild',
  spicy: 'Spicy',
  dirtySlut: 'Dirty Slut',
}

const intensityBadge: Record<Intensity, string> = {
  mild: 'bg-orchid/20 text-orchid border-orchid/30',
  spicy: 'bg-fuchsia/20 text-fuchsia border-fuchsia/30',
  dirtySlut: 'bg-rose/20 text-rose border-rose/30',
}

export function Card({ card }: { card: CardItem }) {
  const glowClass = `card-glow-${card.intensity}`

  return (
    <div className={`relative flex flex-col items-center justify-center w-full aspect-[3/4] max-w-sm mx-auto rounded-3xl bg-plum/60 border pt-16 px-8 pb-8 ${glowClass}`}>
      <div className="absolute top-4 left-4 z-10">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${intensityBadge[card.intensity]}`}>
          {intensityLabel[card.intensity]}
        </span>
      </div>

      <div className="absolute top-4 right-4 z-10">
        <FavoriteButton card={card} />
      </div>

      <p className="text-2xl font-semibold text-center leading-relaxed text-cream mb-8 px-2">
        "{card.message}"
      </p>

      <div className="flex flex-wrap gap-2 justify-center mt-auto">
        <span className={`text-xs px-3 py-1 rounded-full border ${toneColor[card.tone]}`}>
          {toneLabel[card.tone]}
        </span>
        {card.category.map((cat) => (
          <span
            key={cat}
            className="text-xs px-3 py-1 rounded-full bg-abyss/80 text-blush/80 border border-orchid/15"
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  )
}
