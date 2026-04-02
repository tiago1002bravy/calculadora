'use client'

import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import type { CustoInventarioResult } from '@/types/calculadora'
import { formatBRL } from '@/lib/utils'

const COLORS = ['#024C7D', '#00B7F2', '#e2498a', '#64748b', '#0ea5e9', '#f59e0b']

interface Props {
  result: CustoInventarioResult
}

export function CostPieChart({ result }: Props) {
  const data = Object.values(result.breakdown).map(item => ({
    name:  item.label,
    value: Math.round(item.valor * 100) / 100,
  }))

  function renderCustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) {
    if (percent < 0.05) return null
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.55
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
        fontSize={13} fontWeight={700}>
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  return (
    <div role="img" aria-label="Gráfico de pizza com composição dos custos do inventário">
      <ResponsiveContainer width="100%" height={340}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={130}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [formatBRL(value), '']}
            contentStyle={{
              borderRadius: '10px',
              border:       '1px solid #e2e8f0',
              fontSize:     '14px',
            }}
          />
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            iconType="circle"
            iconSize={10}
            formatter={(value: string) => (
              <span style={{ fontSize: '13px', color: '#0f172a' }}>{value}</span>
            )}
            wrapperStyle={{ paddingLeft: '12px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
