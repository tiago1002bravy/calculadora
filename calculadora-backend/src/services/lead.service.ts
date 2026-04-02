import { prisma } from '../lib/prisma.js'
import type { CreateLeadInput } from '../schemas/lead.schema.js'

export async function upsertLead(data: CreateLeadInput) {
  const lead = await prisma.lead.upsert({
    where: { email: data.email },
    update: { updatedAt: new Date() },
    create: { email: data.email },
    select: { id: true, email: true, createdAt: true },
  })

  return lead
}
