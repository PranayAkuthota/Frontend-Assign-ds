'use client'

import { useState, useMemo, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './Header'
import SearchBar from './SearchBar'
import TypeFilter from './TypeFilter'
import PokemonCard from './PokemonCard'
import PokemonModal from './PokemonModal'
import Pagination from './Pagination'
import Spinner from './Spinner'
import { usePokemonList } from '@/hooks/usePokemonList'
import { useFavorites } from '@/hooks/useFavorites'
import styles from './PokedexClient.module.css'

const PAGE_SIZE = 20

export default function PokedexClient({ initialPokemon, initialTotal, initialError }) {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selectedTypes, setSelectedTypes] = useState([])
  const [showFavOnly, setShowFavOnly] = useState(false)
  const [selectedPokemon, setSelectedPokemon] = useState(null)

  // ✅ FIX: prevent hydration mismatch
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const initialData = useMemo(() => ({
    pokemon: initialPokemon,
    total: initialTotal,
    error: initialError,
  }), [])

  const { data, total, loading, error } = usePokemonList(page, initialData)
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  const totalPages = Math.ceil(total / PAGE_SIZE)

  const filtered = useMemo(() => {
    let list = data

    if (showFavOnly) list = list.filter(p => isFavorite(p.id))

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(p => p.name.includes(q))
    }

    if (selectedTypes.length > 0) {
      list = list.filter(p =>
        selectedTypes.every(t => p.types.includes(t))
      )
    }

    return list
  }, [data, search, selectedTypes, showFavOnly, isFavorite])

  const handleSearch = useCallback((val) => {
    setSearch(val)
    setPage(1)
  }, [])

  const handleTypeToggle = useCallback((type) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
    setPage(1)
  }, [])

  const handlePageChange = useCallback((p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const isFiltering =
    search.trim() || selectedTypes.length > 0 || showFavOnly

  return (
    <>
      {/* ✅ SAFE favCount */}
      <Header
        showFavOnly={showFavOnly}
        onToggleFavOnly={() => setShowFavOnly(p => !p)}
        favCount={mounted ? favorites.length : 0}
      />

      <main className={styles.main}>
        <div className={styles.controls}>
          <SearchBar value={search} onChange={handleSearch} />

          <TypeFilter
            selected={selectedTypes}
            onToggle={handleTypeToggle}
            onClear={() => setSelectedTypes([])}
          />
        </div>

        {!loading && (
          <motion.div
            className={styles.resultsInfo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {isFiltering
              ? `${filtered.length} Pokémon match your filters`
              : `Showing ${data.length} of ${total} Pokémon`}
          </motion.div>
        )}

        {loading && <Spinner message="Fetching Pokémon…" />}

        {error && (
          <div className={styles.errorBox}>
            <span>⚠ {error}</span>
            <button onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <motion.div
                className={styles.empty}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className={styles.emptyIcon}>🔍</span>
                <p>No Pokémon found.</p>

                {isFiltering && (
                  <button
                    className={styles.resetBtn}
                    onClick={() => {
                      setSearch('')
                      setSelectedTypes([])
                      setShowFavOnly(false)
                    }}
                  >
                    Clear all filters
                  </button>
                )}
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`page-${page}-${search}-${selectedTypes.join(',')}`}
                  className={styles.grid}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {filtered.map((pokemon, i) => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      index={i}
                      isFav={isFavorite(pokemon.id)}
                      onToggleFav={toggleFavorite}
                      onClick={setSelectedPokemon}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            )}

            {!isFiltering && (
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={handlePageChange}
              />
            )}
          </>
        )}
      </main>

      <AnimatePresence>
        {selectedPokemon && (
          <PokemonModal
            pokemon={selectedPokemon}
            isFav={isFavorite(selectedPokemon.id)}
            onToggleFav={toggleFavorite}
            onClose={() => setSelectedPokemon(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}