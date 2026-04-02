'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CurrencyInput } from './currency-input'
import { ESTADOS_BR } from '@/lib/constants/estados-br'
import { calcularCustoInventario } from '@/lib/api/calculadora'
import { ApiError } from '@/lib/api/client'
import type { EstadoUF } from '@/types/calculadora'
import { cn } from '@/lib/utils'

export function QuestionnaireForm() {
  const router = useRouter()

  const [leadId, setLeadId]               = useState<string | null>(null)
  const [estado, setEstado]               = useState<EstadoUF | ''>('')
  const [valorTotalBens, setValorBens]    = useState(0)
  const [valorImovelVenda, setValorImovel]= useState(0)
  const [errors, setErrors]              = useState<Record<string, string>>({})
  const [loading, setLoading]            = useState(false)
  const [apiError, setApiError]          = useState('')

  useEffect(() => {
    const id = sessionStorage.getItem('leadId')
    if (!id) {
      router.replace('/custo-inventario-2026')
    } else {
      setLeadId(id)
    }
  }, [router])

  function validate() {
    const errs: Record<string, string> = {}
    if (!estado)            errs.estado         = 'Selecione seu estado'
    if (valorTotalBens <= 0) errs.valorTotalBens = 'Informe o valor total dos seus bens'
    if (valorImovelVenda <= 0) errs.valorImovelVenda = 'Informe o valor do imóvel'
    if (valorImovelVenda > valorTotalBens)
      errs.valorImovelVenda = 'O valor do imóvel não pode ser maior que o total dos bens'
    return errs
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setApiError('')

    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    if (!leadId) return

    setLoading(true)
    try {
      const results = await calcularCustoInventario({
        leadId,
        estado: estado as EstadoUF,
        valorTotalBens,
        valorImovelVenda,
      })
      sessionStorage.setItem('calculadora_result', JSON.stringify(results))
      sessionStorage.setItem('calculadora_inputs', JSON.stringify({ estado, valorTotalBens, valorImovelVenda }))
      router.push('/custo-inventario-2026/resultado')
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        router.replace('/custo-inventario-2026')
      } else {
        setApiError('Erro ao calcular. Tente novamente em instantes.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Campo: Estado */}
      <div className="mb-5">
        <label htmlFor="estado" className="label-field">
          Em qual estado seus bens estão registrados?
        </label>
        <p className="text-sm text-text-muted mb-2">
          A alíquota do ITCD varia entre 1% e 8% dependendo do estado.
        </p>
        <select
          id="estado"
          value={estado}
          onChange={e => { setEstado(e.target.value as EstadoUF); setErrors(p => ({ ...p, estado: '' })) }}
          aria-invalid={!!errors.estado}
          aria-describedby={errors.estado ? 'estado-error' : undefined}
          className={cn(
            'input-field appearance-none bg-white cursor-pointer',
            errors.estado && 'border-red-500 focus:ring-red-500',
          )}
        >
          <option value="">Selecione seu estado...</option>
          {ESTADOS_BR.map(({ uf, nome }) => (
            <option key={uf} value={uf}>{nome} ({uf})</option>
          ))}
        </select>
        {errors.estado && (
          <p id="estado-error" role="alert" className="mt-1 text-sm text-red-600 font-medium">
            {errors.estado}
          </p>
        )}
      </div>

      {/* Campo: Valor total dos bens */}
      <CurrencyInput
        id="valorTotalBens"
        label="Qual o valor total dos seus bens?"
        hint="Considere imóveis, investimentos, veículos e outros ativos pelo valor de mercado atual."
        value={valorTotalBens}
        onChange={v => { setValorBens(v); setErrors(p => ({ ...p, valorTotalBens: '' })) }}
        error={errors.valorTotalBens}
        disabled={loading}
      />

      {/* Campo: Valor do imóvel a ser vendido */}
      <CurrencyInput
        id="valorImovelVenda"
        label="Qual o valor do imóvel que poderia ser vendido no inventário?"
        hint="Em muitos casos o imóvel precisa ser vendido com desconto para pagar os custos do inventário."
        value={valorImovelVenda}
        onChange={v => { setValorImovel(v); setErrors(p => ({ ...p, valorImovelVenda: '' })) }}
        error={errors.valorImovelVenda}
        disabled={loading}
      />

      {/* Erro de API */}
      {apiError && (
        <div role="alert" className="info-box border-red-200 bg-red-50 text-red-700 mb-5">
          {apiError}
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary">
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Calculando...
          </span>
        ) : (
          'Ver minha análise →'
        )}
      </button>
    </form>
  )
}
