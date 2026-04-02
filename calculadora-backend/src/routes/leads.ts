import { FastifyInstance } from 'fastify'
import { ZodError } from 'zod'
import { createLeadSchema } from '../schemas/lead.schema.js'
import { upsertLead } from '../services/lead.service.js'

export async function leadRoutes(app: FastifyInstance) {
  // POST /leads — captura de e-mail (step 1 do funil)
  app.post('/leads', {
    config: {
      rateLimit: {
        max: 5,
        timeWindow: '1 hour',
      },
    },
  }, async (request, reply) => {
    // Validação com Zod
    const parsed = createLeadSchema.safeParse(request.body)

    if (!parsed.success) {
      return reply.status(422).send({
        error: 'VALIDATION_ERROR',
        details: parsed.error.flatten().fieldErrors,
      })
    }

    const lead = await upsertLead(parsed.data)

    return reply.status(201).send({
      leadId: lead.id,
      message: 'E-mail registrado com sucesso',
    })
  })
}
