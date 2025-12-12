import axios from "axios"
import type { MoodImage } from "../types/image"

const apiKey = import.meta.env.VITE_PEXELS_API_KEY as string | undefined

if (!apiKey) {
  // non blocchiamo il build, ma lo vedrai in console
  console.warn("Missing VITE_PEXELS_API_KEY in .env")
}

const client = axios.create({
  baseURL: "https://api.pexels.com/v1",
  headers: apiKey ? { Authorization: apiKey } : undefined,
})

type PexelsPhoto = {
  id: number
  alt: string
  photographer: string
  src: {
    original: string
    large: string
    large2x: string
    medium: string
  }
}

type PexelsSearchResp = {
  photos: PexelsPhoto[]
}

export async function searchPexelsImages(query: string, perPage = 18): Promise<MoodImage[]> {
  const q = query.trim()
  if (!q) return []

  const { data } = await client.get<PexelsSearchResp>("/search", {
    params: { query: q, per_page: perPage },
  })

  return data.photos.map((p) => ({
    id: String(p.id),
    src: p.src.large2x ?? p.src.large ?? p.src.medium,
    alt: p.alt || q,
    photographer: p.photographer,
  }))
}