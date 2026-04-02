import { apiFetch } from './client'

export async function captureLead(email: string): Promise<{ leadId: string; message: string }> {
  return apiFetch('/leads', {
    method: 'POST',
    body: JSON.stringify({ email }),
  })
}
