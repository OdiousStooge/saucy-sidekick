import { useAppStore } from '../store/useAppStore'
import type { Intensity } from '../store/useAppStore'
import { getIntensityDescription } from '../lib/loadCards'

const intensities: { key: Intensity; name: string; glow: string; gradient: string }[] = [
  {
    key: 'mild',
    name: 'Mild',
    glow: 'shadow-glow-sm hover:shadow-glow-md',
    gradient: 'from-orchid/20 to-plum/40 border-orchid/30',
  },
  {
    key: 'spicy',
    name: 'Spicy',
    glow: 'glow-accent',
    gradient: 'from-fuchsia/20 to-orchid/20 border-fuchsia/30',
  },
  {
    key: 'dirtySlut',
    name: 'Dirty Slut',
    glow: 'glow-intense',
    gradient: 'from-rose/20 to-fuchsia/20 border-rose/30',
  },
]

export function CategorySelect() {
  const setIntensity = useAppStore((s) => s.setIntensity)
  const navigate = useAppStore((s) => s.navigate)

  const handleSelect = (intensity: Intensity) => {
    setIntensity(intensity)
    navigate('explore')
  }

  return (
    <div className="flex flex-col px-6 py-6 flex-1">
      <h2 className="text-2xl font-bold gradient-text mb-2">Choose Your Level</h2>
      <p className="text-blush/60 text-sm mb-6">How spicy do you want it?</p>

      <div className="flex flex-col gap-4 flex-1">
        {intensities.map(({ key, name, glow, gradient }) => (
          <button
            key={key}
            onClick={() => handleSelect(key)}
            className={`w-full text-left p-6 rounded-3xl bg-gradient-to-br ${gradient} border ${glow} active:scale-[0.97] transition-all`}
          >
            <h3 className="text-xl font-bold text-cream mb-2">{name}</h3>
            <p className="text-blush/70 text-sm leading-relaxed">
              {getIntensityDescription(key)}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
