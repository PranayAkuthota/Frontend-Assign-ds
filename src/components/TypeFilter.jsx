'use client'

import { motion } from 'framer-motion'
import { ALL_TYPES, typeColor, capitalize } from '@/utils/typeColors'
import styles from './TypeFilter.module.css'

export default function TypeFilter({ selected, onToggle, onClear }) {
  return (
    <div className={styles.wrapper} role="group" aria-label="Filter by type">
      <div className={styles.scroll}>
        {ALL_TYPES.map((type, i) => {
          const active = selected.includes(type)
          const { bg, text } = typeColor(type)
          return (
            <motion.button
              key={type}
              className={`${styles.chip} ${active ? styles.active : ''}`}
              style={active ? { background: bg, color: text, borderColor: bg } : {}}
              onClick={() => onToggle(type)}
              aria-pressed={active}
              whileTap={{ scale: 0.92 }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              {capitalize(type)}
            </motion.button>
          )
        })}
      </div>
      {selected.length > 0 && (
        <button className={styles.clearBtn} onClick={onClear}>Clear</button>
      )}
    </div>
  )
}
