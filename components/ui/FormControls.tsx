'use client'

import { Check } from 'lucide-react'
import type { ChoiceOption } from '@/lib/assessment'
import { cn } from '@/lib/cn'

interface TextInputFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  type?: 'text' | 'email' | 'url'
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'url'
  helper?: string
  error?: string | null
}

export function TextInputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = true,
  type = 'text',
  autoComplete,
  inputMode,
  helper,
  error,
}: TextInputFieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-white"
        >
          {label}
        </label>
        {required ? (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
            Required
          </span>
        ) : (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
            Optional
          </span>
        )}
      </div>
      <input
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${id}-error` : helper ? `${id}-helper` : undefined
        }
        className={cn('field-shell', error && 'border-red-400/60')}
      />
      {helper ? (
        <p id={`${id}-helper`} className="mt-2 text-xs leading-5 text-muted">
          {helper}
        </p>
      ) : null}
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
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-white"
        >
          {label}
        </label>
        {required ? (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
            Required
          </span>
        ) : (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
            Optional
          </span>
        )}
      </div>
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
  required?: boolean
  helper?: string
  error?: string | null
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  required = false,
  helper,
  error,
}: TextAreaFieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-white"
        >
          {label}
        </label>
        {required ? (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
            Required
          </span>
        ) : (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
            Optional
          </span>
        )}
      </div>
      <textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${id}-error` : helper ? `${id}-helper` : undefined
        }
        className={cn('field-shell resize-y', error && 'border-red-400/60')}
      />
      {helper ? (
        <p id={`${id}-helper`} className="mt-2 text-xs leading-5 text-muted">
          {helper}
        </p>
      ) : null}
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

interface CheckboxGroupProps {
  legend: string
  value: string[]
  options: ChoiceOption[]
  onChange: (value: string[]) => void
  columns?: 2 | 3
  helper?: string
  error?: string | null
}

export function CheckboxGroup({
  legend,
  value,
  options,
  onChange,
  columns = 2,
  helper,
  error,
}: CheckboxGroupProps) {
  const toggle = (optionValue: string) => {
    onChange(
      value.includes(optionValue)
        ? value.filter((item) => item !== optionValue)
        : [...value, optionValue],
    )
  }

  return (
    <fieldset>
      <legend className="mb-2 flex w-full items-center justify-between gap-3 text-sm font-semibold text-white">
        {legend}
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
          Required
        </span>
      </legend>
      {helper ? (
        <p className="mb-3 text-xs leading-5 text-muted">{helper}</p>
      ) : null}
      <div
        className={cn(
          'grid gap-2.5',
          columns === 3
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2',
        )}
      >
        {options.map((option) => {
          const selected = value.includes(option.value)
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
                type="checkbox"
                value={option.value}
                checked={selected}
                onChange={() => toggle(option.value)}
                className="sr-only"
              />
              <span
                className={cn(
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition',
                  selected
                    ? 'border-lime bg-lime text-ink'
                    : 'border-line bg-surface text-transparent group-hover:border-muted',
                )}
              >
                <Check size={12} strokeWidth={3} aria-hidden="true" />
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
