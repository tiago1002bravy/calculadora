import { apiFetch } from './client'
import type { CustoInventarioInput, CustoInventarioResult } from '@/types/calculadora'

export async function calcularCustoInventario(
  payload: CustoInventarioInput,
): Promise<CustoInventarioResult> {
  return apiFetch('/calculadoras/custo-inventario', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
