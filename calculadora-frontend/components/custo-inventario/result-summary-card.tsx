import type { CustoInventarioResult } from '@/types/calculadora'
import { formatBRL, formatPercent } from '@/lib/utils'

interface Props {
  result: CustoInventarioResult
}

const ITEM_ICONS: Record<string, string> = {
  itcd:               '🏛️',
  cartorioNotas:      '📄',
  certidoes:          '📋',
  registroImoveis:    '🏠',
  honorariosAdvogado: '⚖️',
  perdaVendaForcada:  '📉',
}

export function ResultSummaryCard({ result }: Props) {
  const { breakdown, totais, aliquotaITCD, estado } = result

  const items = Object.entries(breakdown) as [
    keyof typeof breakdown,
    (typeof breakdown)[keyof typeof breakdown],
  ][]

  return (
    <div>
      {/* Totais em destaque */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="info-box text-center">
          <p className="text-sm text-text-muted font-semibold mb-1">Custo Total</p>
          <p className="text-2xl font-bold text-red-600">{formatBRL(totais.custoTotal)}</p>
        </div>
        <div className="info-box text-center">
          <p className="text-sm text-text-muted font-semibold mb-1">% do Patrimônio</p>
          <p className="text-2xl font-bold text-brand-primary">
            {formatPercent(totais.percentualDoPatrimonio)}
          </p>
        </div>
        <div className="info-box text-center">
          <p className="text-sm text-text-muted font-semibold mb-1">Patrimônio Líquido</p>
          <p className="text-2xl font-bold text-text">{formatBRL(totais.patrimonioLiquido)}</p>
        </div>
      </div>

      {/* Detalhamento item a item */}
      <div className="border border-border rounded-card overflow-hidden">
        <table className="w-full" role="table" aria-label="Detalhamento dos custos do inventário">
          <thead>
            <tr className="bg-surface-alt">
              <th scope="col" className="text-left px-5 py-3 text-sm font-semibold text-text-muted">
                Item
              </th>
              <th scope="col" className="text-right px-5 py-3 text-sm font-semibold text-text-muted">
                Valor
              </th>
              <th scope="col" className="text-right px-5 py-3 text-sm font-semibold text-text-muted hidden sm:table-cell">
                % do Total
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map(([key, item], index) => (
              <tr
                key={key}
                className={index % 2 === 0 ? 'bg-white' : 'bg-surface-alt'}
              >
                <td className="px-5 py-4 text-base text-text">
                  <span aria-hidden="true" className="mr-2">{ITEM_ICONS[key]}</span>
                  {item.label}
                </td>
                <td className="px-5 py-4 text-base font-semibold text-text text-right">
                  {formatBRL(item.valor)}
                </td>
                <td className="px-5 py-4 text-sm text-text-muted text-right hidden sm:table-cell">
                  {formatPercent(item.percentual)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-border bg-surface-alt">
              <td className="px-5 py-4 font-bold text-text text-base">Total</td>
              <td className="px-5 py-4 font-bold text-red-600 text-base text-right">
                {formatBRL(totais.custoTotal)}
              </td>
              <td className="px-5 py-4 font-bold text-brand-primary text-base text-right hidden sm:table-cell">
                {formatPercent(totais.percentualDoPatrimonio)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Nota sobre ITCD */}
      <div className="info-box mt-4 text-sm">
        <strong>Estado: {estado}</strong> — Alíquota do ITCD aplicada:{' '}
        <strong>{aliquotaITCD.toFixed(0)}%</strong>. As alíquotas variam de 1% (SC) a 8%
        (BA, CE, PB, PE, PI, RJ, MT) conforme a legislação estadual.
      </div>
    </div>
  )
}
