import { CategoryFilter } from './CategoryFilter'
import { ToneFilter } from './ToneFilter'

export function FilterBar() {
  return (
    <div className="sticky top-0 z-10 glass rounded-2xl px-4 py-3 mb-4 space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-blush/50 uppercase tracking-wider shrink-0">Tone</span>
        <ToneFilter />
      </div>
      <div className="space-y-1">
        <span className="text-xs text-blush/50 uppercase tracking-wider">Category</span>
        <CategoryFilter />
      </div>
    </div>
  )
}
