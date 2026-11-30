'use client'

import { FormEvent, useState } from 'react'
import { Check } from 'lucide-react'

const fields = [
  ['fullName', 'Full name', 'text', true],
  ['email', 'Email address', 'email', true],
  ['phone', 'Phone number', 'tel', true],
  ['organization', 'Business or organization', 'text', false],
  ['website', 'Website URL (optional)', 'url', false],
] as const

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setError('Please complete the required fields before submitting.')
      form.reportValidity()
      return
    }
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 700)
  }

  if (submitted) return <div className="rounded-2xl border border-primary/30 bg-primary/10 p-8"><Check className="text-primary" /><h2 className="mt-5 text-2xl font-semibold text-foreground">Thanks — your request has been received.</h2><p className="mt-3 leading-7 text-muted-foreground">This frontend flow is ready to connect to a backend endpoint. The API integration point is the submit handler in this component.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold text-primary">Send another request</button></div>

  return <form onSubmit={submit} className="grid gap-5 rounded-2xl border border-border bg-card p-6 md:grid-cols-2 md:p-8" noValidate>
    {fields.map(([name, label, type, required]) => <label key={name} className="grid gap-2 text-sm text-muted-foreground">{label}{required && <span className="text-primary"> *</span>}<input name={name} required={required} type={type} className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring" /></label>)}
    <label className="grid gap-2 text-sm text-muted-foreground">Type of project<span className="text-primary"> *</span><select name="projectType" required className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring">{['Business website', 'E-commerce development', 'Full-stack web application', 'Frontend development', 'Website maintenance', 'Database design and integration', 'Other'].map((option) => <option key={option}>{option}</option>)}</select></label>
    <label className="grid gap-2 text-sm text-muted-foreground">Estimated budget<span className="text-primary"> *</span><select name="budget" required className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring">{['Not sure yet', 'Under KES 20,000', 'KES 20,000 – 50,000', 'KES 50,000 – 100,000', 'KES 100,000 – 250,000', 'KES 250,000+'].map((option) => <option key={option}>{option}</option>)}</select></label>
    <label className="grid gap-2 text-sm text-muted-foreground md:col-span-2">Expected completion timeline<span className="text-primary"> *</span><input name="timeline" required placeholder="For example: 4–6 weeks" className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring" /></label>
    <label className="grid gap-2 text-sm text-muted-foreground md:col-span-2">Project description<span className="text-primary"> *</span><textarea name="description" required minLength={20} rows={5} placeholder="What would you like to build, and what should it help you achieve?" className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring" /></label>
    <label className="grid gap-2 text-sm text-muted-foreground md:col-span-2">Additional requirements<textarea name="requirements" rows={4} className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring" /></label>
    {error && <p role="alert" className="text-sm text-red-600 md:col-span-2">{error}</p>}
    <button disabled={loading} className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground disabled:cursor-wait disabled:opacity-70 md:col-span-2">{loading ? 'Submitting…' : 'Submit Quote Request'}</button>
  </form>
}
