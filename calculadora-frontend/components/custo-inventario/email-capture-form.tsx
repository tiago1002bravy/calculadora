'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { captureLead } from '@/lib/api/leads'
import { ApiError } from '@/lib/api/client'

const emailSchema = z.string().email('Digite um e-mail válido').toLowerCase().trim()

export function EmailCaptureForm() {
  const router  = useRouter()
  const [email, setEmail]     = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const parsed = emailSchema.safeParse(email)
    if (!parsed.success) {
      setError(parsed.error.errors[0].message)
      return
    }

    setLoading(true)
    try {
      const { leadId } = await captureLead(parsed.data)
      sessionStorage.setItem('leadId', leadId)
      router.push('/custo-inventario-2026/questionario')
    } catch (err) {
      if (err instanceof ApiError) {
        setError('Não foi possível continuar. Tente novamente.')
      } else {
        setError('Erro de conexão. Verifique sua internet e tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-5">
        <label htmlFor="email" className="label-field">
          Seu melhor e-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="nome@exemplo.com.br"
          value={email}
          onChange={e => { setEmail(e.target.value); setError('') }}
          aria-describedby={error ? 'email-error' : undefined}
          aria-invalid={!!error}
          className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {error && (
          <p id="email-error" role="alert" className="mt-2 text-sm text-red-600 font-medium">
            {error}
          </p>
        )}
      </div>

      <button type="submit" disabled={loading} className="btn-primary">
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Aguarde...
          </span>
        ) : (
          'Calcular agora →'
        )}
      </button>

      <p className="mt-4 text-sm text-text-muted text-center">
        Gratuito · Sem compromisso · Resultado em 2 minutos
      </p>
    </form>
  )
}
