import { useState, useCallback } from 'react'

const KEY = 'pokedex-lite-favorites'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
function save(ids) {
  try { localStorage.setItem(KEY, JSON.stringify(ids)) } catch {}
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    if (typeof window === 'undefined') return []
    return load()
  })

  const toggleFavorite = useCallback((id) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
      save(next)
      return next
    })
  }, [])

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites])

  return { favorites, toggleFavorite, isFavorite }
}
