'use client'

import { motion } from 'framer-motion'
import styles from './Pagination.module.css'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  const pages = buildRange(page, totalPages)

  return (
    <nav className={styles.nav} aria-label="Pagination">
      <button className={styles.arrow} onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous">←</button>
      <div className={styles.pages}>
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`d${i}`} className={styles.dots}>…</span>
          ) : (
            <motion.button
              key={p}
              className={`${styles.page} ${p === page ? styles.active : ''}`}
              onClick={() => onChange(p)}
              whileTap={{ scale: 0.9 }}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </motion.button>
          )
        )}
      </div>
      <button className={styles.arrow} onClick={() => onChange(page + 1)} disabled={page === totalPages} aria-label="Next">→</button>
    </nav>
  )
}

function buildRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = [1]
  if (current > 3) pages.push('...')
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) pages.push(p)
  if (current < total - 2) pages.push('...')
  pages.push(total)
  return pages
}
