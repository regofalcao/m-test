'use client'

import { useEffect, useState, useRef } from 'react'
import Input from './ui/Input'
import { useSearchQuery, useAppActions } from '@/store'

type SearchBarProps = {
  onSearch?: (query: string) => void
  placeholder?: string
}

const SearchBar = ({
  onSearch,
  placeholder = 'Search Here',
}: SearchBarProps) => {
  const searchQuery = useSearchQuery()
  const { setSearchQuery } = useAppActions()
  const [localQuery, setLocalQuery] = useState(searchQuery)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    setLocalQuery(searchQuery)
  }, [searchQuery])

  const updateSearchQuery = (query: string) => {
    const trimmedQuery = query.trim()
    setSearchQuery(trimmedQuery)
    if (onSearch) {
      onSearch(trimmedQuery)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setLocalQuery(value)

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    if (value.trim() === '') {
      updateSearchQuery('')
      return
    }

    timeoutRef.current = setTimeout(() => {
      updateSearchQuery(value)
    }, 500)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    if (e.key === 'Enter') {
      updateSearchQuery(localQuery)
    }
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <Input
      type="search"
      value={localQuery}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      aria-label="Buscar repositórios"
      icon={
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
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      }
    />
  )
}

export default SearchBar
