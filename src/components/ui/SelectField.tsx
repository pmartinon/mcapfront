interface SelectOption {
  value: number | string
  label: string
}

interface SelectFieldProps {
  id: string
  label: string
  options: SelectOption[]
  value: number | string | ''
  onChange: (value: string) => void
  error?: string
  helper?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
}

export function SelectField({
  id,
  label,
  options,
  value,
  onChange,
  error,
  helper,
  placeholder = '-- Selecciona --',
  disabled,
  required,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-gray-900 bg-white
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${error ? 'border-red-400 focus:ring-red-400' : 'border-gray-300'}`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {helper && !error && <p className="text-xs text-gray-400">{helper}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
