import { useState, useEffect } from 'react'

export function usePokemonDetail(nameOrId) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!nameOrId) return
    let cancelled = false
    setLoading(true)
    setError(null)
    setData(null)

    fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`)
      .then(res => {
        if (!res.ok) throw new Error('Could not load details')
        return res.json()
      })
      .then(d => {
        if (cancelled) return
        setData({
          id: d.id,
          name: d.name,
          sprite: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
          types: d.types.map(t => t.type.name),
          abilities: d.abilities.map(a => ({ name: a.ability.name, hidden: a.is_hidden })),
          stats: d.stats.map(s => ({ name: s.stat.name, value: s.base_stat })),
          height: d.height,
          weight: d.weight,
          baseExp: d.base_experience,
          moves: d.moves.slice(0, 6).map(m => m.move.name),
        })
        setLoading(false)
      })
      .catch(err => {
        if (cancelled) return
        setError(err.message)
        setLoading(false)
      })

    return () => { cancelled = true }
  }, [nameOrId])

  return { data, loading, error }
}
