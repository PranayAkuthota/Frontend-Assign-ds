'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './Header.module.css'

export default function Header({ showFavOnly, onToggleFavOnly, favCount }) {
  const { data: session } = useSession()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        
        {/* LOGO */}
        <Link href="/" className={styles.logo}>
          <span className={styles.pokeball} aria-hidden="true">
            <span className={styles.top} />
            <span className={styles.band} />
            <span className={styles.bottom} />
            <span className={styles.button} />
          </span>

          <h1 className={styles.title}>
            Pokédex <span className={styles.lite}>Lite</span>
          </h1>
        </Link>

        {/* RIGHT SIDE */}
        <div className={styles.right}>

          {/* ✅ FIXED FAVORITES BUTTON */}
          <button
            className={`${styles.favBtn} ${showFavOnly ? styles.active : ''}`}
            onClick={onToggleFavOnly}
            aria-pressed={showFavOnly}
          >
            <span>♥</span>
            <span className={styles.favLabel}>Favorites</span>

            {/* ✅ ALWAYS RENDERED (NO HYDRATION ERROR) */}
            <span
              className={styles.badge}
              style={{ opacity: favCount > 0 ? 1 : 0 }}
            >
              {favCount}
            </span>
          </button>

          {/* AUTH AREA */}
          {session ? (
            <div className={styles.userArea}>
              <button
                className={styles.avatar}
                onClick={() => setMenuOpen(p => !p)}
                aria-label="User menu"
              >
                {session.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    width={34}
                    height={34}
                    className={styles.avatarImg}
                  />
                ) : (
                  <span className={styles.avatarInitial}>
                    {(session.user?.name || '?')[0].toUpperCase()}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    className={styles.dropdown}
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                  >
                    <p className={styles.dropName}>{session.user?.name}</p>
                    <p className={styles.dropEmail}>{session.user?.email}</p>

                    <button
                      className={styles.signOutBtn}
                      onClick={() => signOut({ callbackUrl: '/' })}
                    >
                      Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link href="/login" className={styles.signInBtn}>
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}