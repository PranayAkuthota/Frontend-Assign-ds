'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { usePokemonDetail } from '@/hooks/usePokemonDetail'
import { typeColor, capitalize, padId, statColor } from '@/utils/typeColors'
import styles from './PokemonModal.module.css'

const STAT_LABELS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
}

export default function PokemonModal({ pokemon, isFav, onToggleFav, onClose }) {
  const { data, loading, error } = usePokemonDetail(pokemon?.name)

  // ✅ Fix hydration issue
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !pokemon) return null

  // ✅ Hardcoded images (NO imports → no errors)
  const customSprites = {
    10318: 'src/public/801_mega_original_color_with_bg.webp',
    10322: 'src/public/978_mega_curly_with_bg.webp',
    10323: 'src/public/978_mega_droopy_with_bg.webp',
  }

  const { bg } = typeColor(pokemon.types[0])

  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className={styles.modal}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {/* HEADER */}
        <div className={styles.header} style={{ background: bg }}>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>

          <div className={styles.headerInfo}>
            <span className={styles.modalId}>#{padId(pokemon.id)}</span>
            <h2 className={styles.modalName}>{capitalize(pokemon.name)}</h2>

            <div className={styles.typeBadges}>
              {pokemon.types.map((t) => (
                <span key={t} className={styles.badge}>
                  {capitalize(t)}
                </span>
              ))}
            </div>
          </div>

          {/* ✅ Hydration-safe button */}
          <button
            className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
            onClick={() => onToggleFav(pokemon.id)}
          >
            <span>{isFav ? '♥' : '♡'}</span>
          </button>
        </div>

        {/* IMAGE */}
        <div className={styles.spriteArea} style={{ background: `${bg}22` }}>
          <motion.img
            src={customSprites[pokemon.id] || pokemon.sprite}
            alt={pokemon.name}
            className={styles.sprite}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* BODY */}
        <div className={styles.body}>
          {loading && <p className={styles.loading}>Loading…</p>}
          {error && <p className={styles.error}>{error}</p>}

          {data && (
            <div className={styles.dataWrap}>
              {/* Quick stats */}
              <div className={styles.quickStats}>
                <div>
                  <span>Height</span>
                  <span>{(data.height / 10).toFixed(1)}m</span>
                </div>
                <div>
                  <span>Weight</span>
                  <span>{(data.weight / 10).toFixed(1)}kg</span>
                </div>
                <div>
                  <span>Base XP</span>
                  <span>{data.baseExp ?? '—'}</span>
                </div>
              </div>

              {/* Stats */}
              <div className={styles.section}>
                <h3>Base Stats</h3>

                {data.stats.map((stat) => (
                  <div key={stat.name} className={styles.statRow}>
                    <span>
                      {STAT_LABELS[stat.name] || capitalize(stat.name)}
                    </span>

                    <span style={{ color: statColor(stat.value) }}>
                      {stat.value}
                    </span>

                    <div className={styles.barBg}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${Math.min(100, (stat.value / 180) * 100)}%`,
                          background: statColor(stat.value),
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Abilities */}
              <div className={styles.section}>
                <h3>Abilities</h3>
                <div className={styles.pills}>
                  {data.abilities.map((a) => (
                    <span key={a.name} className={styles.pill}>
                      {capitalize(a.name)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Moves */}
              <div className={styles.section}>
                <h3>Moves</h3>
                <div className={styles.pills}>
                  {data.moves.map((m) => (
                    <span key={m} className={styles.movePill}>
                      {capitalize(m)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}