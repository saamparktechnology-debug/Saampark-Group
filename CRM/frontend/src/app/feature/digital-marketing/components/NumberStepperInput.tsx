"use client"

import * as React from "react"
import { ChevronUp, ChevronDown } from "lucide-react"

interface NumberStepperInputProps {
  value: number | ""
  onChange: (next: number | "") => void
  min?: number
  max?: number
  step?: number
  /** When set, up/down cycles through these discrete values instead of arithmetic step */
  presets?: number[]
  placeholder?: string
  className?: string
  inputClassName?: string
  disabled?: boolean
}

export function NumberStepperInput({
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  presets,
  placeholder,
  className = "",
  inputClassName = "",
  disabled = false,
}: NumberStepperInputProps) {
  const numeric = value === "" || value == null || Number.isNaN(Number(value)) ? 0 : Number(value)

  const clamp = (n: number) => {
    let v = n
    if (typeof min === "number") v = Math.max(min, v)
    if (typeof max === "number") v = Math.min(max, v)
    return v
  }

  const bump = (dir: 1 | -1) => {
    if (disabled) return
    if (presets && presets.length > 0) {
      const sorted = [...presets].sort((a, b) => a - b)
      let idx = sorted.findIndex((p) => p === numeric)
      if (idx < 0) {
        // nearest preset
        idx = sorted.reduce(
          (best, p, i) => (Math.abs(p - numeric) < Math.abs(sorted[best] - numeric) ? i : best),
          0,
        )
      }
      const nextIdx = Math.max(0, Math.min(sorted.length - 1, idx + dir))
      onChange(sorted[nextIdx])
      return
    }
    onChange(clamp(numeric + dir * step))
  }

  return (
    <div className={`relative flex items-stretch ${className}`}>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          const raw = e.target.value
          if (raw === "") {
            onChange("")
            return
          }
          const n = Number(raw)
          if (Number.isNaN(n)) return
          onChange(clamp(n))
        }}
        className={`w-full px-3 py-1.5 pr-8 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-zinc-800 dark:text-zinc-200 font-semibold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${inputClassName}`}
      />
      <div className="absolute right-0.5 top-0.5 bottom-0.5 w-6 flex flex-col border-l border-zinc-200 dark:border-zinc-700 rounded-r-md overflow-hidden bg-zinc-50 dark:bg-zinc-900/80">
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          onClick={() => bump(1)}
          className="flex-1 flex items-center justify-center text-zinc-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 disabled:opacity-40 cursor-pointer"
          aria-label="Increase"
        >
          <ChevronUp size={12} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          onClick={() => bump(-1)}
          className="flex-1 flex items-center justify-center text-zinc-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 border-t border-zinc-200 dark:border-zinc-700 disabled:opacity-40 cursor-pointer"
          aria-label="Decrease"
        >
          <ChevronDown size={12} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}
