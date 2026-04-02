'use client'

interface Step {
  number: number
  label:  string
}

interface ProgressStepsProps {
  steps:       Step[]
  currentStep: number
}

export function ProgressSteps({ steps, currentStep }: ProgressStepsProps) {
  return (
    <nav aria-label="Progresso do formulário" className="w-full mb-8">
      <ol className="flex items-center justify-center gap-0">
        {steps.map((step, index) => {
          const isCompleted = step.number < currentStep
          const isCurrent   = step.number === currentStep
          const isLast      = index === steps.length - 1

          return (
            <li key={step.number} className="flex items-center">
              {/* Círculo do step */}
              <div className="flex flex-col items-center">
                <div
                  aria-current={isCurrent ? 'step' : undefined}
                  className={[
                    'flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm transition-all duration-300',
                    isCompleted
                      ? 'bg-brand-gradient text-white'
                      : isCurrent
                        ? 'border-2 border-brand-primary text-brand-primary bg-white'
                        : 'border-2 border-border text-text-muted bg-white',
                  ].join(' ')}
                >
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={[
                    'mt-2 text-xs font-semibold whitespace-nowrap',
                    isCurrent ? 'text-brand-primary' : 'text-text-muted',
                  ].join(' ')}
                >
                  {step.label}
                </span>
              </div>

              {/* Linha conectora */}
              {!isLast && (
                <div
                  aria-hidden="true"
                  className={[
                    'h-0.5 w-16 mx-2 mb-5 transition-all duration-300',
                    isCompleted ? 'bg-brand-primary' : 'bg-border',
                  ].join(' ')}
                />
              )}
            </li>
          )
        })}
      </ol>

      {/* Texto acessível para leitores de tela */}
      <p className="sr-only">
        Passo {currentStep} de {steps.length}: {steps.find(s => s.number === currentStep)?.label}
      </p>
    </nav>
  )
}
