import type { MoodImage } from "../types/image"

export const mockImages: MoodImage[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `img-${i + 1}`,
  src: `https://picsum.photos/seed/mood-${i + 1}/900/700`,
  alt: `Mood image ${i + 1}`,
  photographer: "Picsum",
}))