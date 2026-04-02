import type { EstadoUF } from '../schemas/custo-inventario.schema.js'

// ─── Alíquotas de ITCD por estado (2025) ─────────────────────────────────────
const ITCD_RATES: Record<EstadoUF, number> = {
  AC: 0.04, AL: 0.04, AP: 0.04, AM: 0.04,
  BA: 0.08, CE: 0.08, DF: 0.06, ES: 0.04,
  GO: 0.04, MA: 0.07, MT: 0.08, MS: 0.06,
  MG: 0.05, PA: 0.04, PB: 0.08, PR: 0.04,
  PE: 0.08, PI: 0.08, RJ: 0.08, RN: 0.06,
  RS: 0.06, RO: 0.04, RR: 0.04, SC: 0.01,
  SP: 0.04, SE: 0.08, TO: 0.04,
}

export interface CustoInventarioResult {
  breakdown: {
    itcd:               { label: string; valor: number; percentual: number }
    cartorioNotas:      { label: string; valor: number; percentual: number }
    certidoes:          { label: string; valor: number; percentual: number }
    registroImoveis:    { label: string; valor: number; percentual: number }
    honorariosAdvogado: { label: string; valor: number; percentual: number }
    perdaVendaForcada:  { label: string; valor: number; percentual: number }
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

export function calcularCustoInventario(
  estado: EstadoUF,
  valorTotalBens: number,
  valorImovelVenda: number,
): CustoInventarioResult {
  const aliquota = ITCD_RATES[estado]

  // ── Cálculo dos itens ─────────────────────────────────────────────────────
  const itcd              = valorTotalBens * aliquota
  const cartorioNotas     = 5_000
  const certidoes         = 3_000
  const registroImoveis   = valorImovelVenda * 0.003
  const honorariosAdv     = valorTotalBens * 0.08

  // Perda na venda forçada: 20% de desconto + IR sobre o ganho de capital (15%)
  const descontoForca     = valorImovelVenda * 0.20
  const valorVendaReal    = valorImovelVenda * 0.80
  const irGanhoCapital    = Math.max(0, valorVendaReal * 0.15)
  const perdaVendaForcada = descontoForca + irGanhoCapital

  const custoTotal = itcd + cartorioNotas + certidoes + registroImoveis + honorariosAdv + perdaVendaForcada

  // ── Percentual de cada item ───────────────────────────────────────────────
  const pct = (v: number) => custoTotal > 0 ? (v / custoTotal) * 100 : 0

  // ── Scores de risco para o radar (0–100) ─────────────────────────────────
  const riscoFiscal     = Math.min(100, (itcd / Math.max(valorTotalBens, 1)) * 1000)
  const riscoBurocracia = 70
  const riscoLiquidez   = Math.min(100, (perdaVendaForcada / Math.max(valorImovelVenda, 1)) * 200)
  const riscoPrazo      = 65
  const riscoFamiliar   = 55

  return {
    breakdown: {
      itcd:               { label: 'ITCD (Imposto sobre Herança)', valor: itcd,              percentual: pct(itcd) },
      cartorioNotas:      { label: 'Cartório de Notas',             valor: cartorioNotas,     percentual: pct(cartorioNotas) },
      certidoes:          { label: 'Certidões',                     valor: certidoes,         percentual: pct(certidoes) },
      registroImoveis:    { label: 'Registro de Imóveis',           valor: registroImoveis,   percentual: pct(registroImoveis) },
      honorariosAdvogado: { label: 'Honorários de Advogado (OAB)',  valor: honorariosAdv,     percentual: pct(honorariosAdv) },
      perdaVendaForcada:  { label: 'Perda na Venda Forçada',        valor: perdaVendaForcada, percentual: pct(perdaVendaForcada) },
    },
    totais: {
      custoTotal,
      patrimonioLiquido:      valorTotalBens - custoTotal,
      percentualDoPatrimonio: valorTotalBens > 0 ? (custoTotal / valorTotalBens) * 100 : 0,
    },
    radarData: {
      riscoFiscal:     Math.round(riscoFiscal),
      riscoBurocracia: Math.round(riscoBurocracia),
      riscoLiquidez:   Math.round(riscoLiquidez),
      riscoPrazo:      Math.round(riscoPrazo),
      riscoFamiliar:   Math.round(riscoFamiliar),
    },
    estado,
    aliquotaITCD: aliquota * 100,
    calculatedAt: new Date().toISOString(),
  }
}
