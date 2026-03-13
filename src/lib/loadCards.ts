import cardsData from '../data/cards.json'
import type { CardItem, Intensity, Category, Tone } from '../store/useAppStore'

interface RawLine {
  message: string
  category: string[]
  tone: string
}

interface RawIntensity {
  description: string
  lines: RawLine[]
}

const data = cardsData as Record<string, RawIntensity>

export function loadCards(intensity: Intensity): CardItem[] {
  const entry = data[intensity]
  if (!entry) return []
  return entry.lines.map((line, index) => ({
    id: `${intensity}-${index}`,
    message: line.message,
    category: line.category as Category[],
    tone: line.tone as Tone,
    intensity,
  }))
}

export function getIntensityDescription(intensity: Intensity): string {
  return data[intensity]?.description ?? ''
}

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
