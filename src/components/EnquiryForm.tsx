import { useMemo, useRef, useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, Phone, Send } from 'lucide-react'
import { classes } from '../data/courses'
import { site } from '../data/site'
import { EnquiryError, enquiryMode, mailtoFor, normalisePhone, submitEnquiry, type EnquiryData } from '../lib/enquiry'

type Errors = Partial<Record<keyof EnquiryData, string>>
type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; name: string }
  | { kind: 'error'; message: string }
  | { kind: 'offline'; data: EnquiryData }

const empty: EnquiryData = { name: '', phone: '', studentClass: '', programme: '', message: '' }
const MESSAGE_MAX = 1000

function validate(d: EnquiryData): Errors {
  const e: Errors = {}
  if (d.name.trim().length < 2) e.name = 'Please enter the parent’s or student’s name.'
  else if (!/^[\p{L} .'-]+$/u.test(d.name.trim())) e.name = 'Please use letters only in the name.'
  if (!d.phone.trim()) e.phone = 'Please enter a phone number so the institute can reach you.'
  else if (!normalisePhone(d.phone)) e.phone = 'Please enter a valid 10-digit Indian phone number.'
  if (!d.studentClass) e.studentClass = 'Please select the student’s class.'
  if (!d.programme) e.programme = 'Please select a subject or programme.'
  if (d.message.length > MESSAGE_MAX) e.message = `Please keep the message under ${MESSAGE_MAX} characters.`
  return e
}

export function EnquiryForm() {
  const [data, setData] = useState<EnquiryData>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryData, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [honeypot, setHoneypot] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const programmeOptions = useMemo(() => {
    const cls = classes.find((c) => c.label === data.studentClass)
    const subjects = cls ? cls.subjects : Array.from(new Set(classes.flatMap((c) => c.subjects)))
    return [
      ...subjects,
      'Multiple subjects',
      'NTSE / Olympiad / Foundation (ask about availability)',
      'Not sure yet — need guidance',
    ]
  }, [data.studentClass])

  const set = <K extends keyof EnquiryData>(key: K, value: string) => {
    const next = { ...data, [key]: value }
    if (key === 'studentClass') next.programme = ''
    setData(next)
    if (touched[key] || (key === 'studentClass' && touched.programme)) setErrors(validate(next))
  }
  const blur = (key: keyof EnquiryData) => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validate(data))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status.kind === 'submitting') return
    const errs = validate(data)
    setErrors(errs)
    setTouched({ name: true, phone: true, studentClass: true, programme: true, message: true })
    const firstInvalid = (Object.keys(errs) as (keyof EnquiryData)[])[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const clean: EnquiryData = {
      name: data.name.trim(),
      phone: normalisePhone(data.phone) ?? data.phone,
      studentClass: data.studentClass,
      programme: data.programme,
      message: data.message.trim(),
    }

    if (enquiryMode === 'disabled') {
      setStatus({ kind: 'offline', data: clean })
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }

    setStatus({ kind: 'submitting' })
    try {
      await submitEnquiry(clean, honeypot)
      setStatus({ kind: 'success', name: clean.name })
      setData(empty)
      setTouched({})
    } catch (err) {
      setStatus({
        kind: 'error',
        message: err instanceof EnquiryError ? err.message : 'Something went wrong. Please try again.',
      })
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status.kind === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start py-6 outline-none">
        <span className="grid size-14 place-items-center rounded-full bg-[#e7f5ee] text-[#1d7a4c]">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-navy">Thank you, {status.name}.</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Your enquiry has been sent to Deep Institute. The team will contact you on the phone number you provided.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: 'idle' })}
          className="mt-8 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  const field = (key: keyof EnquiryData) => ({
    id: `enq-${key}`,
    name: key,
    'aria-invalid': errors[key] && touched[key] ? true : undefined,
    'aria-describedby': errors[key] && touched[key] ? `enq-${key}-err` : undefined,
    onBlur: () => blur(key),
  })
  const inputCls = (key: keyof EnquiryData) =>
    `mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-[0.97rem] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] outline-none focus:border-primary focus:ring-4 focus:ring-primary/12 ${
      errors[key] && touched[key] ? 'border-[#c2410c] focus:border-[#c2410c] focus:ring-[#c2410c]/12' : 'border-line hover:border-[#cfd8e5]'
    }`
  const err = (key: keyof EnquiryData) =>
    errors[key] && touched[key] ? (
      <p id={`enq-${key}-err`} className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-[#b23a0b]">
        <AlertCircle className="size-3.5 shrink-0" aria-hidden />
        {errors[key]}
      </p>
    ) : null

  return (
    <form ref={formRef} name="enquiry" noValidate onSubmit={onSubmit} aria-describedby="enq-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="enq-name" className="text-sm font-semibold text-navy">
            Parent / Student Name <span className="text-[#b23a0b]" aria-hidden>*</span>
          </label>
          <input
            {...field('name')}
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={data.name}
            onChange={(e) => set('name', e.target.value)}
            className={inputCls('name')}
            placeholder="Full name"
          />
          {err('name')}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-phone" className="text-sm font-semibold text-navy">
            Phone Number <span className="text-[#b23a0b]" aria-hidden>*</span>
          </label>
          <input
            {...field('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={16}
            value={data.phone}
            onChange={(e) => set('phone', e.target.value)}
            className={inputCls('phone')}
            placeholder="10-digit mobile number"
          />
          {err('phone')}
        </div>

        <div>
          <label htmlFor="enq-studentClass" className="text-sm font-semibold text-navy">
            Student Class <span className="text-[#b23a0b]" aria-hidden>*</span>
          </label>
          <select
            {...field('studentClass')}
            required
            value={data.studentClass}
            onChange={(e) => set('studentClass', e.target.value)}
            className={`${inputCls('studentClass')} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2364748B' stroke-width='2'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Select class
            </option>
            {classes.map((c) => (
              <option key={c.id}>{c.label}</option>
            ))}
            <option>Other / not listed</option>
          </select>
          {err('studentClass')}
        </div>

        <div>
          <label htmlFor="enq-programme" className="text-sm font-semibold text-navy">
            Subject or Programme <span className="text-[#b23a0b]" aria-hidden>*</span>
          </label>
          <select
            {...field('programme')}
            required
            value={data.programme}
            onChange={(e) => set('programme', e.target.value)}
            className={`${inputCls('programme')} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2364748B' stroke-width='2'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Select subject
            </option>
            {programmeOptions.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          {err('programme')}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="flex items-baseline justify-between text-sm font-semibold text-navy">
            <span>
              Message <span className="font-normal text-muted">(optional)</span>
            </span>
            <span className="text-xs font-normal text-muted tabular-nums" aria-hidden>
              {data.message.length}/{MESSAGE_MAX}
            </span>
          </label>
          <textarea
            {...field('message')}
            rows={4}
            maxLength={MESSAGE_MAX}
            value={data.message}
            onChange={(e) => set('message', e.target.value)}
            className={`${inputCls('message')} resize-y`}
            placeholder="Anything you would like the institute to know, e.g. preferred timings or a trial class request"
          />
          {err('message')}
        </div>

        {/* Honeypot for spam bots — hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
          <label>
            Leave this field empty
            <input tabIndex={-1} autoComplete="off" name="bot-field" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {status.kind === 'error' && (
          <div role="alert" className="mt-6 rounded-lg border border-[#f3c9b4] bg-[#fdf3ee] p-4 text-sm text-[#8a2f0a]">
            <p className="font-semibold">Your enquiry was not sent.</p>
            <p className="mt-1">{status.message}</p>
            <p className="mt-2">
              You can also call <a className="font-semibold underline" href={site.mobile.href}>{site.mobile.display}</a> or
              email <a className="font-semibold underline" href={site.email.href}>{site.email.display}</a>.
            </p>
          </div>
        )}
        {status.kind === 'offline' && (
          <div className="mt-6 rounded-lg border border-line bg-canvas p-5 text-sm">
            <p className="font-semibold text-navy">Online enquiries are not active yet.</p>
            <p className="mt-1.5 leading-relaxed text-muted">
              Your details have <strong>not</strong> been sent. Please send them by email or call the institute directly.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={mailtoFor(status.data, site.email.display)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-semibold text-white hover:bg-primary-dark"
              >
                <Mail className="size-4" aria-hidden /> Send by email
              </a>
              <a
                href={site.mobile.href}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 font-semibold text-navy hover:border-primary/40"
              >
                <Phone className="size-4" aria-hidden /> Call {site.mobile.display}
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="enq-note" className="text-xs leading-relaxed text-muted sm:max-w-[16rem]">
          Fields marked * are required. Your details are used only to respond to this enquiry.
        </p>
        <button
          type="submit"
          disabled={status.kind === 'submitting'}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-academic px-6 py-3.5 text-[0.95rem] font-semibold text-white shadow-glow transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgb(31_79_209/0.7)] disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === 'submitting' ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send Enquiry <Send className="size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
