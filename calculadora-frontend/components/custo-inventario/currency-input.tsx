'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'

interface CurrencyInputProps {
  id:          string
  label:       string
  hint?:       string
  value:       number
  onChange:    (value: number) => void
  error?:      string
  disabled?:   boolean
  placeholder?: string
}

export function CurrencyInput({
  id, label, hint, value, onChange, error, disabled, placeholder = 'R$ 0,00',
}: CurrencyInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Formata número para BRL display
  function toDisplay(num: number): string {
    if (num === 0) return ''
    return new Intl.NumberFormat('pt-BR', {
      style:    'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
    }).format(num)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    // Remove tudo exceto dígitos
    const raw = e.target.value.replace(/\D/g, '')
    if (!raw) { onChange(0); return }
    // Últimos 2 dígitos são centavos
    const cents = parseInt(raw, 10)
    onChange(cents / 100)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Permite: backspace, delete, tab, setas, home, end
    const allowed = ['Backspace','Delete','Tab','ArrowLeft','ArrowRight','Home','End']
    if (allowed.includes(e.key)) return
    // Bloqueia letras e caracteres especiais (exceto dígitos)
    if (!/^\d$/.test(e.key)) e.preventDefault()
  }

  return (
    <div className="mb-5">
      <label htmlFor={id} className="label-field">
        {label}
      </label>
      {hint && <p className="text-sm text-text-muted mb-2">{hint}</p>}
      <input
        ref={inputRef}
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        disabled={disabled}
        placeholder={placeholder}
        value={toDisplay(value)}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-invalid={!!error}
        className={cn(
          'input-field',
          error  && 'border-red-500 focus:ring-red-500',
          disabled && 'opacity-50 cursor-not-allowed bg-surface-alt',
        )}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-600 font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
