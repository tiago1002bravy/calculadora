import { EmailCaptureForm } from '@/components/custo-inventario/email-capture-form'
import { ProgressSteps } from '@/components/common/progress-steps'

const STEPS = [
  { number: 1, label: 'Identificação' },
  { number: 2, label: 'Questionário' },
  { number: 3, label: 'Resultado' },
]

export default function CustoInventarioPage() {
  return (
    <div className="min-h-screen bg-surface-page flex flex-col">
      {/* Header com gradiente */}
      <header
        className="w-full py-10 px-4 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #024C7D 0%, #00B7F2 100%)' }}
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-semibold tracking-widest uppercase opacity-80 mb-3">
            Sou Fazedor
          </p>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Calculadora de Inventário 2026
          </h1>
          <p className="text-lg opacity-90 leading-relaxed">
            Descubra em 2 minutos quanto custará o inventário dos seus bens
            e quanto você pode economizar com planejamento.
          </p>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex-1 flex items-start justify-center px-4 py-10">
        <div className="w-full max-w-lg">
          <ProgressSteps steps={STEPS} currentStep={1} />

          <div className="card">
            {/* Ícone ilustrativo */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, #024C7D 0%, #00B7F2 100%)' }}
              aria-hidden="true"
            >
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-text text-center mb-2">
              Acesse sua análise gratuita
            </h2>
            <p className="text-text-muted text-center mb-8 leading-relaxed">
              Digite seu e-mail para começar. Você receberá um relatório completo
              com os custos estimados do inventário dos seus bens.
            </p>

            <EmailCaptureForm />
          </div>

          {/* Benefícios */}
          <ul className="mt-8 grid grid-cols-3 gap-3 text-center" aria-label="Benefícios da calculadora">
            {[
              { icon: '🔒', text: 'Dados protegidos' },
              { icon: '⚡', text: 'Resultado em 2 min' },
              { icon: '🎁', text: '100% gratuito' },
            ].map(item => (
              <li key={item.text} className="info-box flex flex-col items-center gap-1.5">
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <span className="text-sm font-medium text-text-muted">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="text-center py-6 text-sm text-text-muted">
        © {new Date().getFullYear()} Sou Fazedor · Todos os direitos reservados
      </footer>
    </div>
  )
}
