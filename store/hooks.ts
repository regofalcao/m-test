import { useMemo } from 'react'
import useAppStore, {
  useUsername,
  useSearchQuery,
  useActiveTab,
  useFilters,
  useLanguageFilter,
  useSort,
  useOrder,
  useAppActions,
  type TabType,
} from './useAppStore'

export const useHasActiveFilters = () => {
  const filters = useFilters()
  return useMemo(
    () =>
      filters.type !== 'all' ||
      filters.language !== '' ||
      filters.sort !== 'stars' ||
      filters.order !== 'desc',
    [filters]
  )
}

export const useAppState = () => {
  const username = useUsername()
  const searchQuery = useSearchQuery()
  const activeTab = useActiveTab()
  const filters = useFilters()
  const actions = useAppActions()

  return useMemo(
    () => ({
      username,
      searchQuery,
      activeTab,
      filters,
      ...actions,
    }),
    [username, searchQuery, activeTab, filters, actions]
  )
}

export const useIsRepositoriesTab = () => {
  const activeTab = useActiveTab()
  return activeTab === 'repositories'
}

export const useIsStarredTab = () => {
  const activeTab = useActiveTab()
  return activeTab === 'starred'
}

export const useFormattedSearchQuery = () => {
  const searchQuery = useSearchQuery()
  return useMemo(() => searchQuery.trim(), [searchQuery])
}

export const useHasSearchQuery = () => {
  const searchQuery = useSearchQuery()
  return useMemo(() => searchQuery.trim().length > 0, [searchQuery])
}

export {
  useUsername,
  useSearchQuery,
  useActiveTab,
  useFilters,
  useLanguageFilter,
  useSort,
  useOrder,
  useAppActions,
  type TabType,
}

export default useAppStore
