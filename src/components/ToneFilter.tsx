import { useAppStore } from '../store/useAppStore'
import type { ToneFilter as ToneFilterType } from '../store/useAppStore'

const tones: { value: ToneFilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'submissive', label: 'Sub' },
  { value: 'dominant', label: 'Dom' },
]

export function ToneFilter() {
  const activeTone = useAppStore((s) => s.activeTone)
  const setTone = useAppStore((s) => s.setTone)

  return (
    <div className="flex gap-2">
      {tones.map(({ value, label }) => {
        const active = activeTone === value
        return (
          <button
            key={value}
            onClick={() => setTone(value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all active:scale-95 ${
              active
                ? 'bg-fuchsia/40 text-cream border border-fuchsia/60'
                : 'bg-transparent text-blush/50 border border-fuchsia/15'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
