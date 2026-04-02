import Fastify from 'fastify'
import sensible from '@fastify/sensible'
import { env } from './config/env.js'
import { securityPlugins } from './plugins/security.js'
import { corsPlugin } from './plugins/cors.js'
import { registerRoutes } from './routes/index.js'

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === 'production' ? 'warn' : 'info',
      // Mascara e-mails nos logs para não vazar PII
      serializers: {
        req(req) {
          return {
            method:     req.method,
            url:        req.url,
            hostname:   req.hostname,
            remoteAddress: req.ip,
          }
        },
      },
    },
  })

  // ── Plugins de segurança (ordem importa) ──────────────────────────────────
  await securityPlugins(app)  // helmet + rate-limit
  await corsPlugin(app)       // CORS restritivo
  await app.register(sensible) // httpErrors helper

  // ── Rotas ─────────────────────────────────────────────────────────────────
  await registerRoutes(app)

  // ── Handler global de erros ───────────────────────────────────────────────
  app.setErrorHandler((error, _request, reply) => {
    app.log.error(error)

    // Não vazar detalhes de erros internos em produção
    if (env.NODE_ENV === 'production') {
      return reply.status(500).send({ error: 'INTERNAL_SERVER_ERROR' })
    }

    return reply.status(500).send({
      error: 'INTERNAL_SERVER_ERROR',
      message: error.message,
    })
  })

  return app
}
