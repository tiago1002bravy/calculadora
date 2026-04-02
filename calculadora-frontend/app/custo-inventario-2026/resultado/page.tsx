'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProgressSteps } from '@/components/common/progress-steps'
import { CostPieChart } from '@/components/custo-inventario/cost-pie-chart'
import { RiskRadarChart } from '@/components/custo-inventario/risk-radar-chart'
import { ResultSummaryCard } from '@/components/custo-inventario/result-summary-card'
import type { CustoInventarioResult } from '@/types/calculadora'
import { formatBRL } from '@/lib/utils'

const STEPS = [
  { number: 1, label: 'Identificação' },
  { number: 2, label: 'Questionário' },
  { number: 3, label: 'Resultado' },
]

export default function ResultadoPage() {
  const router = useRouter()
  const [result, setResult] = useState<CustoInventarioResult | null>(null)

  useEffect(() => {
    const raw = sessionStorage.getItem('calculadora_result')
    if (!raw) {
      router.replace('/custo-inventario-2026')
      return
    }
    try {
      setResult(JSON.parse(raw))
    } catch {
      router.replace('/custo-inventario-2026')
    }
  }, [router])

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-page">
        <div className="flex flex-col items-center gap-3 text-text-muted">
          <svg className="animate-spin h-8 w-8 text-brand-primary" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <p className="font-medium">Carregando resultado...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface-page flex flex-col">
      {/* Header com resultado em destaque */}
      <header
        className="w-full py-10 px-4 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #024C7D 0%, #00B7F2 100%)' }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase opacity-80 mb-2">
          Sou Fazedor · Resultado
        </p>
        <h1 className="text-3xl font-bold mb-2">
          Sua análise de inventário
        </h1>
        <p className="text-lg opacity-90">
          O custo estimado do inventário dos seus bens é de{' '}
          <strong>{formatBRL(result.totais.custoTotal)}</strong>
        </p>
        <p className="text-sm opacity-75 mt-1">
          Equivalente a {result.totais.percentualDoPatrimonio.toFixed(1)}% do seu patrimônio total
        </p>
      </header>

      <main className="flex-1 px-4 py-10">
        <div className="max-w-5xl mx-auto">
          <ProgressSteps steps={STEPS} currentStep={3} />

          {/* Alerta de custo alto */}
          {result.totais.percentualDoPatrimonio > 20 && (
            <div
              role="alert"
              className="mb-8 p-5 rounded-card border border-red-200 bg-red-50 flex gap-3 items-start"
            >
              <span className="text-2xl mt-0.5" aria-hidden="true">⚠️</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Atenção: custo elevado detectado</p>
                <p className="text-red-600 text-sm leading-relaxed">
                  Os custos estimados representam mais de 20% do seu patrimônio.
                  O planejamento sucessório pode reduzir significativamente esse impacto.
                </p>
              </div>
            </div>
          )}

          {/* Gráficos lado a lado */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="card">
              <h2 className="text-xl font-bold text-text mb-1">Composição dos Custos</h2>
              <p className="text-sm text-text-muted mb-4">
                Veja o que representa cada custo no total
              </p>
              <CostPieChart result={result} />
            </div>

            <div className="card">
              <h2 className="text-xl font-bold text-text mb-1">Análise de Risco</h2>
              <p className="text-sm text-text-muted mb-4">
                Mapa dos riscos do inventário em diferentes dimensões
              </p>
              <RiskRadarChart result={result} />
            </div>
          </div>

          {/* Detalhamento completo */}
          <div className="card mb-8">
            <h2 className="text-xl font-bold text-text mb-6">Detalhamento dos Custos</h2>
            <ResultSummaryCard result={result} />
          </div>

          {/* CTA */}
          <div
            className="rounded-card p-8 text-white text-center"
            style={{ background: 'linear-gradient(135deg, #024C7D 0%, #00B7F2 100%)' }}
          >
            <h2 className="text-2xl font-bold mb-3">
              Quer reduzir esses custos?
            </h2>
            <p className="text-lg opacity-90 mb-6 leading-relaxed">
              O planejamento sucessório pode eliminar ou reduzir drasticamente
              os custos que você acabou de ver. Fale com um especialista.
            </p>
            <a
              href="https://soufazedor.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-brand-primary font-bold px-8 py-4 rounded-input
                         hover:bg-surface-alt transition-colors duration-200 text-base"
            >
              Quero saber como reduzir →
            </a>
            <p className="mt-4 text-sm opacity-75">
              Sem compromisso · Consulta gratuita
            </p>
          </div>

          {/* Recalcular */}
          <div className="text-center mt-6">
            <button
              onClick={() => {
                sessionStorage.removeItem('calculadora_result')
                sessionStorage.removeItem('calculadora_inputs')
                window.location.href = '/custo-inventario-2026/questionario'
              }}
              className="text-brand-primary font-semibold underline underline-offset-2
                         hover:text-brand-accent transition-colors text-sm"
            >
              Recalcular com outros valores
            </button>
          </div>
        </div>
      </main>

      <footer className="text-center py-6 text-sm text-text-muted">
        © {new Date().getFullYear()} Sou Fazedor · Todos os direitos reservados
      </footer>
    </div>
  )
}
