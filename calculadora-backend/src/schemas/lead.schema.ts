import { z } from 'zod'

export const createLeadSchema = z.object({
  email: z
    .string({ required_error: 'E-mail obrigatório' })
    .email({ message: 'E-mail inválido' })
    .toLowerCase()
    .trim(),
})

export type CreateLeadInput = z.infer<typeof createLeadSchema>
