import { useState, useEffect } from 'react'

const PAGE_SIZE = 20

export function usePokemonList(page, initialData = null) {
  const [data, setData] = useState(initialData?.pokemon || [])
  const [total, setTotal] = useState(initialData?.total || 0)
  const [loading, setLoading] = useState(!initialData)
  const [error, setError] = useState(initialData?.error || null)

  useEffect(() => {
    // Skip first fetch if we already have SSR data for page 1
    if (page === 1 && initialData?.pokemon?.length > 0) return

    let cancelled = false
    setLoading(true)
    setError(null)

    const offset = (page - 1) * PAGE_SIZE

    fetch(`https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${offset}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch Pokémon list')
        return res.json()
      })
      .then(json => {
        if (cancelled) return
        setTotal(json.count)
        return Promise.all(
          json.results.map(p =>
            fetch(p.url)
              .then(r => r.json())
              .then(d => ({
                id: d.id,
                name: d.name,
                sprite: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
                types: d.types.map(t => t.type.name),
              }))
          )
        )
      })
      .then(list => {
        if (cancelled || !list) return
        setData(list)
        setLoading(false)
      })
      .catch(err => {
        if (cancelled) return
        setError(err.message)
        setLoading(false)
      })

    return () => { cancelled = true }
  }, [page])

  return { data, total, loading, error, pageSize: PAGE_SIZE }
}
