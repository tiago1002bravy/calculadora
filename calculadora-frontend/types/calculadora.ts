// ─── Tipos espelhados do backend (fonte: custo-inventario.schema.ts) ─────────

export const ESTADOS_UF = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA',
  'MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN',
  'RS','RO','RR','SC','SP','SE','TO',
] as const

export type EstadoUF = typeof ESTADOS_UF[number]

// ── Input do questionário ─────────────────────────────────────────────────────
export interface CustoInventarioInput {
  leadId:           string
  estado:           EstadoUF
  valorTotalBens:   number
  valorImovelVenda: number
}

// ── Resultado retornado pelo backend ──────────────────────────────────────────
export interface BreakdownItem {
  label:      string
  valor:      number
  percentual: number
}

export interface CustoInventarioResult {
  breakdown: {
    itcd:               BreakdownItem
    cartorioNotas:      BreakdownItem
    certidoes:          BreakdownItem
    registroImoveis:    BreakdownItem
    honorariosAdvogado: BreakdownItem
    perdaVendaForcada:  BreakdownItem
  }
  totais: {
    custoTotal:              number
    patrimonioLiquido:       number
    percentualDoPatrimonio:  number
  }
  radarData: {
    riscoFiscal:     number
    riscoBurocracia: number
    riscoLiquidez:   number
    riscoPrazo:      number
    riscoFamiliar:   number
  }
  estado:       string
  aliquotaITCD: number
  calculatedAt: string
}
