'use client'

import { Check } from 'lucide-react'
import type { ChoiceOption } from '@/lib/assessment'
import { cn } from '@/lib/cn'

interface SelectFieldProps {
  id: string
  label: string
  value: string
  options: ChoiceOption[]
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  error?: string | null
}

export function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  required = true,
  error,
}: SelectFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-white"
      >
        {label}
        {required ? (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
            Required
          </span>
        ) : (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
            Optional
          </span>
        )}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn('field-shell appearance-none', error && 'border-red-400/60')}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-xs leading-5 text-red-300"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}

interface RadioPillsProps {
  name: string
  legend: string
  value: string
  options: ChoiceOption[]
  onChange: (value: string) => void
  columns?: 2 | 3
  error?: string | null
}

export function RadioPills({
  name,
  legend,
  value,
  options,
  onChange,
  columns = 3,
  error,
}: RadioPillsProps) {
  return (
    <fieldset>
      <legend className="mb-2 flex w-full items-center justify-between gap-3 text-sm font-semibold text-white">
        {legend}
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
          Required
        </span>
      </legend>
      <div
        className={cn(
          'grid gap-2.5',
          columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3',
        )}
      >
        {options.map((option) => {
          const selected = value === option.value
          return (
            <label
              key={option.value}
              className={cn(
                'group flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-sm font-medium transition focus-within:ring-2 focus-within:ring-lime/60',
                selected
                  ? 'border-lime bg-lime/10 text-white shadow-glow'
                  : 'border-line bg-ink text-[#D7DDDA] hover:border-muted/70',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span
                className={cn(
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition',
                  selected
                    ? 'border-lime bg-lime text-ink'
                    : 'border-line bg-surface text-transparent group-hover:border-muted',
                )}
              >
                <Check size={11} strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{option.label}</span>
            </label>
          )
        })}
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-xs leading-5 text-red-300">
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}

interface TextAreaFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: TextAreaFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-white"
      >
        {label}
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
          Optional
        </span>
      </label>
      <textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="field-shell resize-y"
      />
    </div>
  )
}
