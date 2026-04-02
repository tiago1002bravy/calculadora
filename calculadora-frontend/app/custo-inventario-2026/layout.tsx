import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:       'Calculadora de Inventário 2026 | Sou Fazedor',
  description: 'Descubra quanto custará o inventário dos seus bens e quanto você pode economizar com planejamento.',
}

export default function CustoInventarioLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-surface-page">
      {children}
    </main>
  )
}
