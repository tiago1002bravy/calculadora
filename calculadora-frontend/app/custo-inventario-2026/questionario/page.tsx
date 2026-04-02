import { QuestionnaireForm } from '@/components/custo-inventario/questionnaire-form'
import { ProgressSteps } from '@/components/common/progress-steps'

const STEPS = [
  { number: 1, label: 'Identificação' },
  { number: 2, label: 'Questionário' },
  { number: 3, label: 'Resultado' },
]

export default function QuestionarioPage() {
  return (
    <div className="min-h-screen bg-surface-page flex flex-col">
      {/* Header compacto */}
      <header
        className="w-full py-6 px-4 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #024C7D 0%, #00B7F2 100%)' }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase opacity-80 mb-1">
          Sou Fazedor
        </p>
        <h1 className="text-xl font-bold">
          Calculadora de Inventário 2026
        </h1>
      </header>

      <main className="flex-1 flex items-start justify-center px-4 py-10">
        <div className="w-full max-w-lg">
          <ProgressSteps steps={STEPS} currentStep={2} />

          <div className="card">
            <h2 className="text-2xl font-bold text-text mb-2">
              Seus dados patrimoniais
            </h2>
            <p className="text-text-muted mb-8 leading-relaxed">
              Responda às perguntas abaixo. Todas as informações são confidenciais
              e usadas apenas para o cálculo.
            </p>

            <QuestionnaireForm />
          </div>

          {/* Aviso de privacidade */}
          <div className="info-box mt-6 flex gap-3 items-start">
            <span className="text-xl mt-0.5" aria-hidden="true">🔒</span>
            <p className="text-sm text-text-muted">
              Seus dados são usados exclusivamente para gerar este relatório.
              Não compartilhamos suas informações com terceiros.
            </p>
          </div>
        </div>
      </main>

      <footer className="text-center py-6 text-sm text-text-muted">
        © {new Date().getFullYear()} Sou Fazedor · Todos os direitos reservados
      </footer>
    </div>
  )
}
