'use client'

import styles from './SearchBar.module.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>🔍</span>
      <input
        className={styles.input}
        type="search"
        placeholder="Search Pokémon by name…"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search Pokémon"
        autoComplete="off"
        spellCheck="false"
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange('')} aria-label="Clear">✕</button>
      )}
    </div>
  )
}
