import { useAppStore } from '../store/useAppStore'

export function AgeGate() {
  const confirmAge = useAppStore((s) => s.confirmAge)

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-xl bg-void/80">
      <div className="w-full max-w-sm rounded-3xl bg-plum/80 border border-orchid/30 glow-accent p-8 text-center">
        <div className="text-5xl mb-4">🔥</div>

        <h2 className="text-2xl font-bold gradient-text mb-3">
          Adults Only
        </h2>

        <p className="text-blush/80 text-sm leading-relaxed mb-6">
          This app contains sexually explicit language intended for
          consenting adults. You must be 18 or older to continue.
        </p>

        <div className="bg-abyss/60 border border-orchid/15 rounded-xl px-4 py-3 mb-8">
          <p className="text-blush/50 text-xs leading-relaxed">
            No data leaves your device. Nothing is tracked or stored
            on any server. Your choice is remembered locally so you
            won't see this again.
          </p>
        </div>

        <button
          onClick={confirmAge}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-orchid to-fuchsia text-cream text-lg font-semibold glow-accent active:scale-95 transition-transform mb-3"
        >
          I'm 18+ — Let Me In
        </button>

        <a
          href="https://www.google.com"
          className="block text-blush/40 text-sm hover:text-blush/60 transition-colors"
        >
          I'm under 18 — Take me away
        </a>
      </div>
    </div>
  )
}
