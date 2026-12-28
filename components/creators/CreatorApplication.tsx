'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { AUDIENCE_OPTIONS, CREATOR_INTAKE_ENABLED, CREATOR_TYPES, PLATFORM_OPTIONS, creatorType, emptyCreatorDraft, validateCreatorDraft, type CreatorDraft, type CreatorErrors } from '@/lib/creators'

interface Props { selected: string; onSelect: (value: string) => void }

export function CreatorApplication({ selected, onSelect }: Props) {
  const [fields, setFields] = useState(emptyCreatorDraft)
  const [stage, setStage] = useState(1)
  const [errors, setErrors] = useState<CreatorErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [website, setWebsite] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const errorSummary = useRef<HTMLDivElement>(null)
  const previousStage = useRef(1)
  const busy = useRef(false)
  const type = creatorType(selected)
  const draft: CreatorDraft = { ...fields, type: selected, interests: fields.interests.filter((interest) => type?.interests.some((option) => option === interest)) }

  useEffect(() => {
    if (previousStage.current !== stage) heading.current?.focus()
    previousStage.current = stage
  }, [stage])
  useEffect(() => {
    if (Object.keys(errors).length || submitError) errorSummary.current?.focus()
  }, [errors, submitError])

  function setField<K extends keyof CreatorDraft>(key: K, value: CreatorDraft[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const validation = validateCreatorDraft(draft, stage < 3 ? stage : undefined)
    setErrors(validation)
    setSubmitError('')
    if (Object.keys(validation).length) return
    if (stage < 3) { setStage(stage + 1); return }
    busy.current = true
    setSubmitting(true)
    try {
      const response = await fetch('/api/creator-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...draft, website }),
        signal: AbortSignal.timeout(20000),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true) {
        if (result.errors) setErrors(result.errors)
        setSubmitError(typeof result.error === 'string' ? result.error : 'Your application was not submitted. Please try again.')
        return
      }
      setSubmitted(true)
      setFields(emptyCreatorDraft())
    } catch {
      setSubmitError('We could not confirm receipt. Check your connection and try again. No confirmation email has been sent.')
    } finally {
      busy.current = false
      setSubmitting(false)
    }
  }

  const error = (key: keyof CreatorDraft) => errors[key] ? <p id={`creator-${key}-error`} className="mt-2 text-xs text-red-300">{errors[key]}</p> : null
  const inputProps = (key: keyof CreatorDraft) => ({ 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `creator-${key}-error` : undefined })
  const textField = (key: 'name' | 'organisation' | 'email' | 'country' | 'profileUrl', label: string, autocomplete: string, maxLength: number, required = true) => (
    <div>
      <label htmlFor={`creator-${key}`} className="mb-2 block text-sm text-white">{label}{!required && <span className="text-muted"> (optional)</span>}</label>
      <input id={`creator-${key}`} name={key} type={key === 'email' ? 'email' : key === 'profileUrl' ? 'url' : 'text'} required={required} autoComplete={autocomplete} maxLength={maxLength} value={draft[key]} onChange={(event) => setField(key, event.target.value)} className="field-shell" {...inputProps(key)} />
      {error(key)}
    </div>
  )

  if (submitted) return (
    <div className="rounded-2xl border border-lime/40 bg-surface p-8 sm:p-12" role="status" aria-live="polite">
      <CircleCheck size={40} className="text-lime" aria-hidden="true" />
      <h3 className="mt-6 font-display text-4xl uppercase">Your application is in.</h3>
      <p className="mt-4 text-sm leading-7 text-muted">Thank you for your interest in SMACKGYM. Your application is awaiting human review. If there is a potential fit, the team will contact you using the email you provided.</p>
      <p className="mt-4 text-xs leading-6 text-muted">Submission does not guarantee acceptance, earnings, campaign work or a commercial agreement. No commissions or payouts have been activated.</p>
      <Link href="/creators" className="mt-7 inline-flex text-sm font-semibold text-lime">Back to the programme <ArrowRight size={17} className="ml-2" aria-hidden="true" /></Link>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-8" aria-busy={submitting}>
      <ol className="mb-8 grid grid-cols-3 gap-3" aria-label="Application progress">
        {['Partnership', 'About you', 'Your opportunity'].map((label, index) => <li key={label} aria-current={stage === index + 1 ? 'step' : undefined} className={`border-t-2 pt-3 text-[10px] uppercase tracking-wider sm:text-xs ${stage >= index + 1 ? 'border-lime text-lime' : 'border-line text-muted'}`}>0{index + 1}<span className="mt-2 block">{label}</span></li>)}
      </ol>
      <h3 id="creator-application-title" ref={heading} tabIndex={-1} className="mb-6 text-xl font-semibold outline-none">{stage === 1 ? 'Choose your opportunity.' : stage === 2 ? 'Tell us about yourself.' : 'Show us your world.'}</h3>
      {!CREATOR_INTAKE_ENABLED && <p className="mb-6 border-l border-lime pl-4 text-xs leading-6 text-muted">Applications are opening soon. You can explore the application below, but details cannot be submitted yet and are not saved.</p>}
      <fieldset disabled={submitting} className="min-w-0 space-y-5">
        <legend className="sr-only">Application stage {stage}</legend>
        {stage === 1 && <fieldset><legend className="sr-only">Partnership type</legend><div className="grid gap-3 sm:grid-cols-2">{CREATOR_TYPES.map((item) => <label key={item.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition-colors ${selected === item.id ? 'border-lime bg-lime/5' : 'border-line bg-ink hover:border-muted'}`}><input type="radio" name="partnership-type" value={item.id} checked={selected === item.id} onChange={() => { onSelect(item.id); setErrors({}) }} className="h-4 w-4" />{item.label}</label>)}</div>{error('type')}</fieldset>}
        {stage === 2 && <div className="grid gap-5 sm:grid-cols-2">
          {textField('name', 'Full name', 'name', 100)}
          {textField('organisation', 'Organisation', 'organization', 160, Boolean(type?.organisation))}
          {textField('email', 'Email', 'email', 254)}
          {textField('country', 'Country', 'country-name', 100)}
        </div>}
        {stage === 3 && <>
          <p className="text-sm text-lime">{type?.label}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="creator-platform" className="mb-2 block text-sm">{type?.organisation ? 'Primary publishing channel' : 'Primary platform'}</label><select id="creator-platform" required value={draft.platform} onChange={(event) => setField('platform', event.target.value)} className="field-shell" {...inputProps('platform')}><option value="">Choose a platform</option>{PLATFORM_OPTIONS.map((platform) => <option key={platform}>{platform}</option>)}</select>{error('platform')}</div>
            {textField('profileUrl', type?.organisation ? 'Organisation website or profile URL' : 'Profile or portfolio URL', 'url', 500)}
            {type?.audience && <div className="sm:col-span-2"><label htmlFor="creator-audience" className="mb-2 block text-sm">Audience size</label><select id="creator-audience" required value={draft.audience} onChange={(event) => setField('audience', event.target.value)} className="field-shell" {...inputProps('audience')}><option value="">Choose an audience size</option>{AUDIENCE_OPTIONS.map((audience) => <option key={audience}>{audience}</option>)}</select>{error('audience')}</div>}
          </div>
          <fieldset><legend className="mb-3 text-sm">Partnership interests — select all that apply</legend><div className="flex flex-wrap gap-2">{type?.interests.map((interest) => <label key={interest} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-3 text-xs ${draft.interests.includes(interest) ? 'border-lime text-lime' : 'border-line text-muted'}`}><input type="checkbox" checked={draft.interests.includes(interest)} onChange={(event) => setField('interests', event.target.checked ? [...draft.interests, interest] : draft.interests.filter((value) => value !== interest))} />{interest}</label>)}</div>{error('interests')}</fieldset>
          <div><label htmlFor="creator-additionalInfo" className="mb-2 block text-sm">Additional information <span className="text-muted">(optional)</span></label><textarea id="creator-additionalInfo" rows={3} maxLength={2000} value={draft.additionalInfo} onChange={(event) => setField('additionalInfo', event.target.value)} className="field-shell resize-y" placeholder={selected === 'coach' ? 'Tell us about your coaching expertise and content ideas.' : 'Tell us what you would like to create together.'} {...inputProps('additionalInfo')} />{error('additionalInfo')}<p className="mt-2 text-xs text-muted">Please do not include health details or private information about athletes.</p></div>
          <div className="space-y-4 border-t border-line pt-5">
            <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={draft.adult} onChange={(event) => setField('adult', event.target.checked)} className="mt-1 h-4 w-4 shrink-0" {...inputProps('adult')} />I confirm that I am aged 18 or over.</label>{error('adult')}
            <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" checked={draft.privacy} onChange={(event) => setField('privacy', event.target.checked)} className="mt-1 h-4 w-4 shrink-0" {...inputProps('privacy')} /><span>I have read the <Link href="/creators/privacy" target="_blank" className="text-lime underline underline-offset-4">application privacy information (opens in a new tab)</Link> and understand that my details will be used to review and respond to this application.</span></label>{error('privacy')}
          </div>
        </>}
        <div className="hidden" aria-hidden="true"><label htmlFor="creator-website">Leave this field empty</label><input id="creator-website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></div>
      </fieldset>
      <div ref={errorSummary} tabIndex={-1} className="outline-none">
        {(Object.values(errors).some(Boolean) || submitError) && <p role="alert" className="mt-5 rounded-lg border border-red-300/30 bg-red-300/5 p-4 text-sm leading-6 text-red-200">{submitError || 'Please check the highlighted fields before continuing.'}</p>}
      </div>
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
        {stage > 1 ? <Button variant="ghost" onClick={() => { setErrors({}); setSubmitError(''); setStage(stage - 1) }} disabled={submitting}><ArrowLeft size={15} aria-hidden="true" />Back</Button> : <span className="self-center text-xs text-muted">About 3 minutes</span>}
        <Button type="submit" disabled={submitting || (stage === 3 && !CREATOR_INTAKE_ENABLED)}>{submitting ? 'Submitting…' : stage === 3 ? CREATOR_INTAKE_ENABLED ? 'Submit application' : 'Applications opening soon' : 'Continue'}<ArrowRight size={15} aria-hidden="true" /></Button>
      </div>
      <p className="mt-5 text-xs leading-6 text-muted">Every application requires human review. No automatic approval or commercial agreement. Applications are only confirmed after a successful submission.</p>
    </form>
  )
}
