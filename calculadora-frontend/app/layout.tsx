import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title:       'Calculadora | Sou Fazedor',
  description: 'Ferramentas financeiras para planejar seu patrimônio com segurança.',
  robots:      'noindex, nofollow', // funil privado — não indexar
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
