'use client'

import { motion } from 'framer-motion'
import { typeColor, capitalize, padId } from '@/utils/typeColors'
import styles from './PokemonCard.module.css'

// Stagger animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.04,
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export default function PokemonCard({ pokemon, index, isFav, onToggleFav, onClick }) {
  const { id, name, sprite, types } = pokemon
  const { bg } = typeColor(types[0])

  return (
    <motion.article
      className={styles.card}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.2 } }}
      onClick={() => onClick(pokemon)}
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onClick(pokemon)}
      role="button"
      aria-label={`View ${capitalize(name)}`}
    >
      <div className={styles.glow} style={{ background: bg }} aria-hidden="true" />

      {/* Favorite button */}
      <motion.button
        className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
        onClick={e => { e.stopPropagation(); onToggleFav(id) }}
        aria-label={isFav ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        aria-pressed={isFav}
        whileTap={{ scale: 1.5 }}
        animate={isFav ? { scale: [1, 1.4, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        ♥
      </motion.button>

      <div className={styles.idLabel}>#{padId(id)}</div>

      <div className={styles.imgWrap}>
        {sprite ? (
          <motion.img
            src={sprite}
            alt={capitalize(name)}
            className={styles.sprite}
            loading="lazy"
            width={110}
            height={110}
            whileHover={{ y: -6, scale: 1.12, transition: { duration: 0.25 } }}
          />
        ) : (
          <div className={styles.noSprite}>?</div>
        )}
      </div>

      <h2 className={styles.name}>{capitalize(name)}</h2>

      <div className={styles.types}>
        {types.map(t => {
          const { bg: tbg, text } = typeColor(t)
          return (
            <span key={t} className={styles.typeBadge} style={{ background: tbg, color: text }}>
              {capitalize(t)}
            </span>
          )
        })}
      </div>
    </motion.article>
  )
}
