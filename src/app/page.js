import PokedexClient from '@/components/PokedexClient'

// SSR: fetch first page on the server for fast initial load + SEO
async function getInitialPokemon() {
  try {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20&offset=0', {
      next: { revalidate: 3600 }, // cache for 1 hour
    })
    if (!res.ok) throw new Error('Failed to fetch')
    const data = await res.json()

    const details = await Promise.all(
      data.results.map(p =>
        fetch(p.url, { next: { revalidate: 3600 } })
          .then(r => r.json())
          .then(d => ({
            id: d.id,
            name: d.name,
            sprite: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
            types: d.types.map(t => t.type.name),
          }))
      )
    )

    return { pokemon: details, total: data.count, error: null }
  } catch (err) {
    return { pokemon: [], total: 0, error: err.message }
  }
}

export const metadata = {
  title: 'Pokédex Lite — Browse all Pokémon',
  description: 'Search, filter, and favorite Pokémon. Built with Next.js and PokéAPI.',
}

export default async function HomePage() {
  const { pokemon, total, error } = await getInitialPokemon()

  return (
    <PokedexClient
      initialPokemon={pokemon}
      initialTotal={total}
      initialError={error}
    />
  )
}
