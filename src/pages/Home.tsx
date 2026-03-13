import { useAppStore } from '../store/useAppStore'

export function Home() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <div className="flex flex-col items-center px-6 py-8 text-center flex-1">
      <div className="w-48 h-48 rounded-3xl overflow-hidden glow-accent mb-8 mt-4">
        <img
          src={import.meta.env.BASE_URL + 'mascot.png'}
          alt="Saucy Sidekick mascot"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <h1 className="text-4xl font-bold gradient-text mb-3">
        Saucy Sidekick
      </h1>

      <p className="text-blush/80 text-lg leading-relaxed mb-6 max-w-xs">
        Your playful companion for exploring and practicing dirty talk.
        Build confidence one card at a time.
      </p>

      <div className="bg-plum/40 border border-orchid/15 rounded-2xl px-5 py-4 mb-8 max-w-xs">
        <p className="text-blush/60 text-sm leading-relaxed">
          All data stays on your device. No accounts, no servers, no tracking.
          Your favorites are stored in your browser only.
        </p>
      </div>

      <button
        onClick={() => navigate('category')}
        className="w-full max-w-xs py-4 rounded-2xl bg-gradient-to-r from-orchid to-fuchsia text-cream text-lg font-semibold glow-accent active:scale-95 transition-transform"
      >
        Get Started
      </button>
    </div>
  )
}
