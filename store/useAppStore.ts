import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { useMemo } from 'react'

export type TabType = 'repositories' | 'starred'

export type FilterState = {
  type: 'all' | 'sources' | 'forks' | 'archived' | 'mirrors'
  language: string
  sort: 'stars' | 'updated' | 'name'
  order: 'asc' | 'desc'
}

type AppState = {
  username: string
  searchQuery: string
  activeTab: TabType
  filters: FilterState
}

type AppActions = {
  setUsername: (username: string) => void
  setSearchQuery: (query: string) => void
  setActiveTab: (tab: TabType) => void
  setTypeFilter: (type: FilterState['type']) => void
  setLanguageFilter: (language: string) => void
  setSort: (sort: FilterState['sort']) => void
  setOrder: (order: FilterState['order']) => void
  resetFilters: () => void
  resetAll: () => void
}

const initialFilters: FilterState = {
  type: 'all',
  language: '',
  sort: 'stars',
  order: 'desc',
}

const initialState: AppState = {
  username: '',
  searchQuery: '',
  activeTab: 'repositories',
  filters: initialFilters,
}

type AppStore = AppState & AppActions

const useAppStore = create<AppStore>()(
  devtools(
    (set) => ({
      ...initialState,

      setUsername: (username) => {
        set({ username }, false, 'setUsername')
      },

      setSearchQuery: (query) => {
        set({ searchQuery: query }, false, 'setSearchQuery')
      },

      setActiveTab: (tab) => {
        set({ activeTab: tab }, false, 'setActiveTab')
      },

      setTypeFilter: (type) => {
        set(
          (state) => ({
            filters: { ...state.filters, type },
          }),
          false,
          'setTypeFilter'
        )
      },

      setLanguageFilter: (language) => {
        set(
          (state) => ({
            filters: { ...state.filters, language },
          }),
          false,
          'setLanguageFilter'
        )
      },

      setSort: (sort) => {
        set(
          (state) => ({
            filters: { ...state.filters, sort },
          }),
          false,
          'setSort'
        )
      },

      setOrder: (order) => {
        set(
          (state) => ({
            filters: { ...state.filters, order },
          }),
          false,
          'setOrder'
        )
      },

      resetFilters: () => {
        set({ filters: initialFilters }, false, 'resetFilters')
      },

      resetAll: () => {
        set(initialState, false, 'resetAll')
      },
    }),
    { name: 'AppStore' }
  )
)

export const useUsername = () => useAppStore((state) => state.username)
export const useSearchQuery = () => useAppStore((state) => state.searchQuery)
export const useActiveTab = () => useAppStore((state) => state.activeTab)
export const useFilters = () => useAppStore((state) => state.filters)
export const useTypeFilter = () => useAppStore((state) => state.filters.type)
export const useLanguageFilter = () =>
  useAppStore((state) => state.filters.language)
export const useSort = () => useAppStore((state) => state.filters.sort)
export const useOrder = () => useAppStore((state) => state.filters.order)

export const useSetUsername = () => useAppStore((state) => state.setUsername)
export const useSetSearchQuery = () => useAppStore((state) => state.setSearchQuery)
export const useSetActiveTab = () => useAppStore((state) => state.setActiveTab)
export const useSetTypeFilter = () => useAppStore((state) => state.setTypeFilter)
export const useSetLanguageFilter = () => useAppStore((state) => state.setLanguageFilter)
export const useSetSort = () => useAppStore((state) => state.setSort)
export const useSetOrder = () => useAppStore((state) => state.setOrder)
export const useResetFilters = () => useAppStore((state) => state.resetFilters)
export const useResetAll = () => useAppStore((state) => state.resetAll)

export const useAppActions = () => {
  const setUsername = useSetUsername()
  const setSearchQuery = useSetSearchQuery()
  const setActiveTab = useSetActiveTab()
  const setTypeFilter = useSetTypeFilter()
  const setLanguageFilter = useSetLanguageFilter()
  const setSort = useSetSort()
  const setOrder = useSetOrder()
  const resetFilters = useResetFilters()
  const resetAll = useResetAll()

  return useMemo(
    () => ({
      setUsername,
      setSearchQuery,
      setActiveTab,
      setTypeFilter,
      setLanguageFilter,
      setSort,
      setOrder,
      resetFilters,
      resetAll,
    }),
    [
      setUsername,
      setSearchQuery,
      setActiveTab,
      setTypeFilter,
      setLanguageFilter,
      setSort,
      setOrder,
      resetFilters,
      resetAll,
    ]
  )
}

export default useAppStore
