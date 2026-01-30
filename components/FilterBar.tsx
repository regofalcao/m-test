'use client'

import Dropdown from './ui/Dropdown'
import {
  useTypeFilter,
  useLanguageFilter,
  useSort,
  useFilters,
  useAppActions,
} from '@/store'
import { useLanguages } from '@/lib/hooks'
import type { Repository } from '@/types/github'

type FilterBarProps = {
  repositories?: Repository[]
  className?: string
}

const FilterBar = ({ repositories, className = '' }: FilterBarProps) => {
  const typeFilter = useTypeFilter()
  const languageFilter = useLanguageFilter()
  const sort = useSort()
  const filters = useFilters()
  const { setTypeFilter, setLanguageFilter, setSort, resetFilters } = useAppActions()
  const availableLanguages = useLanguages(repositories)

  const hasActiveFilters =
    filters.type !== 'all' ||
    filters.language !== '' ||
    filters.sort !== 'stars'

  const typeOptions = [
    { value: 'all', label: 'All' },
    { value: 'sources', label: 'Sources' },
    { value: 'forks', label: 'Forks' },
    { value: 'archived', label: 'Archived' },
    { value: 'mirrors', label: 'Mirrors' },
  ]

  const languageOptions = [
    { value: '', label: 'All' },
    ...availableLanguages.map((lang) => ({
      value: lang,
      label: lang,
    })),
  ]

  const sortOptions = [
    { value: 'stars', label: 'Stars' },
    { value: 'updated', label: 'Updated' },
    { value: 'name', label: 'Name' },
  ]

  return (
    <div className={`flex flex-row flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 ${className}`}>
      <Dropdown
        label="Type"
        options={typeOptions}
        value={typeFilter}
        onSelect={(value) => {
          if (
            value === 'all' ||
            value === 'sources' ||
            value === 'forks' ||
            value === 'archived' ||
            value === 'mirrors'
          ) {
            setTypeFilter(value)
          }
        }}
        className="w-28 md:w-32 lg:w-40"
      />
      <Dropdown
        label="Language"
        options={languageOptions}
        value={languageFilter}
        onSelect={setLanguageFilter}
        className="w-28 md:w-32 lg:w-40"
      />
      <Dropdown
        label="Sort"
        options={sortOptions}
        value={sort}
        onSelect={(value) => {
          if (value === 'stars' || value === 'updated' || value === 'name') {
            setSort(value)
          }
        }}
        className="w-28 md:w-32 lg:w-40"
      />
      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="
            px-4 py-2 bg-gray-200 text-gray-700 rounded-lg
            hover:bg-gray-300 transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
            whitespace-nowrap
          "
          title="Resetar filtros"
          aria-label="Resetar todos os filtros"
        >
          Reset
        </button>
      )}
    </div>
  )
}

export default FilterBar
