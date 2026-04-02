import { FastifyInstance } from 'fastify'
import { custoInventarioInputSchema } from '../../schemas/custo-inventario.schema.js'
import { calcularCustoInventario } from '../../services/custo-inventario.service.js'
import { prisma } from '../../lib/prisma.js'

export async function custoInventarioRoutes(app: FastifyInstance) {
  // POST /calculadoras/custo-inventario
  app.post('/calculadoras/custo-inventario', {
    config: {
      rateLimit: {
        max: 30,
        timeWindow: '1 hour',
      },
    },
  }, async (request, reply) => {
    // 1. Validação dos inputs
    const parsed = custoInventarioInputSchema.safeParse(request.body)

    if (!parsed.success) {
      return reply.status(422).send({
        error: 'VALIDATION_ERROR',
        details: parsed.error.flatten().fieldErrors,
      })
    }

    const { leadId, estado, valorTotalBens, valorImovelVenda } = parsed.data

    // 2. Verificar se o lead existe
    const lead = await prisma.lead.findUnique({ where: { id: leadId } })

    if (!lead) {
      return reply.status(404).send({ error: 'LEAD_NOT_FOUND' })
    }

    // 3. Calcular (lógica pura, sem side effects)
    const results = calcularCustoInventario(estado, valorTotalBens, valorImovelVenda)

    // 4. Persistir submissão
    await prisma.submission.create({
      data: {
        leadId,
        calculator: 'custo-inventario-2026',
        inputs:  { estado, valorTotalBens, valorImovelVenda },
        results: results as unknown as Record<string, unknown>,
      },
    })

    return reply.status(200).send(results)
  })
}
