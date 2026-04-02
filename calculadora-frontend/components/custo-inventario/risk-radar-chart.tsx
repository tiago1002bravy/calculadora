'use client'

import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts'
import type { CustoInventarioResult } from '@/types/calculadora'

interface Props {
  result: CustoInventarioResult
}

function getRiskColor(score: number): string {
  if (score >= 70) return '#e2498a'  // alto
  if (score >= 45) return '#f59e0b'  // médio
  return '#00B7F2'                    // baixo
}

function getRiskLabel(score: number): string {
  if (score >= 70) return 'Alto'
  if (score >= 45) return 'Médio'
  return 'Baixo'
}

export function RiskRadarChart({ result }: Props) {
  const { radarData } = result

  const data = [
    { subject: 'Risco Fiscal',      score: radarData.riscoFiscal,     fullMark: 100 },
    { subject: 'Burocracia',        score: radarData.riscoBurocracia,  fullMark: 100 },
    { subject: 'Liquidez',          score: radarData.riscoLiquidez,    fullMark: 100 },
    { subject: 'Prazo',             score: radarData.riscoPrazo,       fullMark: 100 },
    { subject: 'Risco Familiar',    score: radarData.riscoFamiliar,    fullMark: 100 },
  ]

  const avgScore = Math.round(
    Object.values(radarData).reduce((a, b) => a + b, 0) / Object.values(radarData).length,
  )

  return (
    <div role="img" aria-label="Gráfico de teia com análise de risco do inventário">
      {/* Badge de risco geral */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="text-sm font-semibold text-text-muted uppercase tracking-wide">
          Risco Geral
        </span>
        <span
          className="px-3 py-1 rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: getRiskColor(avgScore) }}
        >
          {getRiskLabel(avgScore)} ({avgScore}/100)
        </span>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fontSize: 13, fontWeight: 600, fill: '#0f172a' }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: '#64748b' }}
            tickCount={4}
          />
          <Radar
            name="Risco"
            dataKey="score"
            stroke="#024C7D"
            fill="#024C7D"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Tooltip
            formatter={(value: number) => [`${value}/100`, 'Score']}
            contentStyle={{
              borderRadius: '10px',
              border: '1px solid #e2e8f0',
              fontSize: '14px',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* Legenda de riscos */}
      <div className="flex justify-center gap-4 mt-2 flex-wrap">
        {[
          { label: 'Baixo',  color: '#00B7F2', range: '0–44' },
          { label: 'Médio',  color: '#f59e0b', range: '45–69' },
          { label: 'Alto',   color: '#e2498a', range: '70–100' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-1.5 text-xs text-text-muted">
            <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: item.color }} />
            {item.label} ({item.range})
          </div>
        ))}
      </div>
    </div>
  )
}
