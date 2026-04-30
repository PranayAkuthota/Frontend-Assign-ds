import { Russo_One, Nunito } from 'next/font/google'
import SessionWrapper from '@/components/SessionWrapper'
import './globals.css'

const russoOne = Russo_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'Pokédex Lite',
  description: 'Browse, search, filter and favorite Pokémon',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${russoOne.variable} ${nunito.variable}`}>
      <body>
        <SessionWrapper>{children}</SessionWrapper>
      </body>
    </html>
  )
}
