import { z } from 'zod'

export const ESTADOS_UF = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA',
  'MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN',
  'RS','RO','RR','SC','SP','SE','TO',
] as const

export type EstadoUF = typeof ESTADOS_UF[number]

export const custoInventarioInputSchema = z.object({
  leadId: z
    .string({ required_error: 'leadId obrigatório' })
    .cuid({ message: 'leadId inválido' }),

  estado: z.enum(ESTADOS_UF, {
    errorMap: () => ({ message: 'Estado (UF) inválido' }),
  }),

  valorTotalBens: z
    .number({ required_error: 'Valor total dos bens obrigatório' })
    .min(0, 'Valor deve ser positivo')
    .max(999_999_999_999, 'Valor muito alto'),

  valorImovelVenda: z
    .number({ required_error: 'Valor do imóvel obrigatório' })
    .min(0, 'Valor deve ser positivo')
    .max(999_999_999_999, 'Valor muito alto'),
})

export type CustoInventarioInput = z.infer<typeof custoInventarioInputSchema>
