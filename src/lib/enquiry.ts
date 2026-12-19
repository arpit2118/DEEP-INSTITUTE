/**
 * Enquiry submission, configured through environment variables (see .env.example):
 *   VITE_ENQUIRY_MODE = 'netlify' | 'endpoint' | 'disabled' (default)
 *   VITE_ENQUIRY_ENDPOINT = URL that accepts a JSON POST (endpoint mode)
 * A success state is only ever shown after the server responds with a 2xx status.
 */
export type EnquiryData = {
  name: string
  phone: string
  studentClass: string
  programme: string
  message: string
}

export type EnquiryMode = 'netlify' | 'endpoint' | 'disabled'

const rawMode = (import.meta.env.VITE_ENQUIRY_MODE ?? 'disabled') as string
const endpoint = (import.meta.env.VITE_ENQUIRY_ENDPOINT ?? '') as string

export const enquiryMode: EnquiryMode =
  rawMode === 'netlify' ? 'netlify' : rawMode === 'endpoint' && endpoint ? 'endpoint' : 'disabled'

export class EnquiryError extends Error {}

export async function submitEnquiry(data: EnquiryData, honeypot: string): Promise<void> {
  if (enquiryMode === 'disabled') throw new EnquiryError('Online enquiries are not active yet.')

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 15000)
  try {
    let res: Response
    if (enquiryMode === 'netlify') {
      const body = new URLSearchParams({ 'form-name': 'enquiry', 'bot-field': honeypot, ...data })
      res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: controller.signal,
      })
    } else {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, source: 'website-homepage', botField: honeypot }),
        signal: controller.signal,
      })
    }
    if (!res.ok) throw new EnquiryError(`The server responded with status ${res.status}.`)
  } catch (err) {
    if (err instanceof EnquiryError) throw err
    throw new EnquiryError('We could not reach the server. Please check your connection and try again.')
  } finally {
    window.clearTimeout(timeout)
  }
}

/** Normalises Indian phone numbers; returns null if not a plausible 10-digit number. */
export function normalisePhone(input: string): string | null {
  let d = input.replace(/[\s\-().]/g, '')
  if (!/^\+?\d+$/.test(d)) return null
  d = d.replace(/^\+/, '')
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  if (d.length !== 10) return null
  // Mobiles start 6–9; landlines (e.g. 120 4267665) start 1–5 after removing the trunk 0
  if (/^0/.test(d)) return null
  return d
}

export function mailtoFor(data: EnquiryData, to: string) {
  const subject = `Admission enquiry – ${data.studentClass || 'Deep Institute'}`
  const body = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Class: ${data.studentClass}`,
    `Subject / programme: ${data.programme}`,
    '',
    data.message,
  ].join('\n')
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
