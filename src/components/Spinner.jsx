'use client'

import { motion } from 'framer-motion'
import styles from './Spinner.module.css'

export default function Spinner({ message = 'Loading…' }) {
  return (
    <div className={styles.wrap} role="status" aria-label={message}>
      <motion.div
        className={styles.ball}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <div className={styles.top} />
        <div className={styles.band} />
        <div className={styles.bottom} />
        <div className={styles.btn} />
      </motion.div>
      <p className={styles.msg}>{message}</p>
    </div>
  )
}
