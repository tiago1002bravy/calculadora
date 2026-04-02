import { FastifyInstance } from 'fastify'
import { healthRoutes } from './health.js'
import { leadRoutes } from './leads.js'
import { custoInventarioRoutes } from './calculadoras/custo-inventario.js'

export async function registerRoutes(app: FastifyInstance) {
  await app.register(healthRoutes)
  await app.register(leadRoutes)
  await app.register(custoInventarioRoutes)
}
