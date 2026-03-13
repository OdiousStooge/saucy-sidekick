import { useAppStore, ALL_CATEGORIES } from '../store/useAppStore'
import type { Category } from '../store/useAppStore'

const categoryLabels: Record<Category, string> = {
  general: 'General',
  vaginal: 'Vaginal',
  oral: 'Oral',
  anal: 'Anal',
  'butt stuff': 'Butt Stuff',
  cum: 'Cum',
}

export function CategoryFilter() {
  const activeCategories = useAppStore((s) => s.activeCategories)
  const toggleCategory = useAppStore((s) => s.toggleCategory)

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {ALL_CATEGORIES.map((cat) => {
        const active = activeCategories.includes(cat)
        return (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-all active:scale-95 ${
              active
                ? 'bg-orchid/40 text-cream border border-orchid/60'
                : 'bg-transparent text-blush/50 border border-orchid/15'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        )
      })}
    </div>
  )
}
