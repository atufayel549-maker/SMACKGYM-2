'use client'

interface TrackingOption<T extends string> {
  value: T
  label: string
}

interface TrackingSelectProps<T extends string> {
  id: string
  label: string
  value: T
  options: ReadonlyArray<TrackingOption<T>>
  onChange: (value: T) => void
}

export function TrackingSelect<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: TrackingSelectProps<T>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="field-shell appearance-none py-2.5 text-sm"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
