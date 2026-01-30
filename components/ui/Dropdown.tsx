'use client'

import { useState, useRef, useEffect } from 'react'

type DropdownOption = {
  value: string
  label: string
}

type DropdownProps = {
  label: string
  options: DropdownOption[]
  value: string
  onSelect: (value: string) => void
  placeholder?: string
  className?: string
}

const Dropdown = ({
  label,
  options,
  value,
  onSelect,
  placeholder = 'Selecione...',
  className = '',
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find((opt) => opt.value === value)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleSelect = (optionValue: string) => {
    onSelect(optionValue)
    setIsOpen(false)
  }

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`${label}: ${selectedOption?.label || placeholder}`}
        className="
          w-full sm:w-full px-3 sm:px-4 py-2 bg-gradient-to-r from-[#0056A6] to-[#0587FF] text-white rounded-lg
          flex items-center justify-between
          hover:from-[#004080] hover:to-[#0056A6] transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[#0587FF] focus:ring-offset-2
          whitespace-nowrap
        "
      >
        <span>{label}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute z-50 mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
          role="listbox"
          aria-label={label}
        >
          <div className="p-2 border-b border-gray-200 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              {label}
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              aria-label="Fechar menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {options.map((option) => {
              const isSelected = option.value === value

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  role="option"
                  aria-selected={isSelected}
                  className={`
                    w-full px-4 py-3 text-left text-sm text-gray-900
                    flex items-center justify-between
                    hover:bg-gray-50 transition-colors duration-150
                    border-b border-gray-100 last:border-b-0
                    focus:outline-none focus:bg-gray-50
                    ${isSelected ? 'bg-[#0587FF]/10' : ''}
                  `}
                >
                  <span className={isSelected ? 'font-medium' : ''}>
                    {option.label}
                  </span>
                  {isSelected && (
                    <svg
                      className="w-5 h-5 text-[#0056A6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dropdown
