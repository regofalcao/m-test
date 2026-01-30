'use client'

import { useEffect, useMemo, useCallback } from 'react'
import UserProfileCard from '@/components/UserProfileCard'
import Tabs from '@/components/ui/Tabs'
import SearchBar from '@/components/SearchBar'
import FilterBar from '@/components/FilterBar'
import RepositoryList from '@/components/RepositoryList'
import { useAppStore, useUsername, useActiveTab, useSearchQuery, useFilters } from '@/store'
import {
  useRepositories,
  useStarredRepositories,
  useUser,
  useSearch,
  useFilteredRepositories,
} from '@/lib/hooks'
import { useIsRepositoriesTab, useHasSearchQuery, useHasActiveFilters } from '@/store/hooks'

const DEFAULT_USERNAME = 'regofalcao'

export default function Home() {
  const username = useUsername()
  const activeTab = useActiveTab()
  const searchQuery = useSearchQuery()
  const { setUsername } = useAppStore()
  const isRepositoriesTab = useIsRepositoriesTab()
  const hasSearchQuery = useHasSearchQuery()
  const hasActiveFilters = useHasActiveFilters()

  useEffect(() => {
    if (!username) {
      setUsername(DEFAULT_USERNAME)
    }
  }, [username, setUsername])

  const {
    data: user,
    isLoading: isLoadingUser,
    error: userError,
  } = useUser({
    username: username || DEFAULT_USERNAME,
    enabled: !!username,
  })

  const shouldLoadRepos = isRepositoriesTab && !hasSearchQuery && !!username
  const shouldLoadStarred = !hasSearchQuery && !!username

  const {
    data: repositories,
    isLoading: isLoadingRepos,
    error: reposError,
    originalData: originalRepositories,
  } = useRepositories({
    username: username || DEFAULT_USERNAME,
    enabled: shouldLoadRepos,
  })

  const {
    data: starredRepositories,
    isLoading: isLoadingStarred,
    error: starredError,
  } = useStarredRepositories({
    username: username || DEFAULT_USERNAME,
    enabled: shouldLoadStarred,
  })

  const {
    data: searchResults,
    isLoading: isLoadingSearch,
    error: searchError,
  } = useSearch({
    query: searchQuery,
    enabled: hasSearchQuery,
  })

  const filters = useFilters()
  const filteredSearchResults = useFilteredRepositories(
    searchResults?.items,
    filters
  )

  const displayRepositories = hasSearchQuery
    ? filteredSearchResults
    : isRepositoriesTab
      ? repositories
      : starredRepositories

  const isLoading =
    isLoadingUser ||
    (hasSearchQuery ? isLoadingSearch : isRepositoriesTab ? isLoadingRepos : isLoadingStarred)

  const error = hasSearchQuery
    ? searchError
    : isRepositoriesTab
      ? reposError
      : starredError

  const tabs = useMemo(
    () => [
      {
        id: 'repositories',
        label: 'Repositories',
        count: originalRepositories?.length || 0,
        icon: (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
          </svg>
        ),
      },
      {
        id: 'starred',
        label: 'Starred',
        count: starredRepositories?.length || 0,
        icon: (
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
          </svg>
        ),
      },
    ],
    [originalRepositories?.length, starredRepositories?.length]
  )

  const handleTabChange = useCallback((tabId: string) => {
    useAppStore.getState().setActiveTab(tabId as 'repositories' | 'starred')
  }, [])

  const emptyMessage = useMemo(() => {
    if (hasSearchQuery) {
      const hasSearchResults = searchResults?.items && searchResults.items.length > 0
      const hasFilters = filters.language || filters.sort !== 'stars'

      if (!hasSearchResults) {
        return 'Nenhum repositório encontrado para esta busca'
      }

      if (hasFilters && (!filteredSearchResults || filteredSearchResults.length === 0)) {
        return 'Nenhum repositório encontrado com os filtros aplicados'
      }

      return 'Nenhum repositório encontrado para esta busca'
    }

    const hasOriginalRepos = isRepositoriesTab
      ? (originalRepositories?.length || 0) > 0
      : (starredRepositories?.length || 0) > 0
    
    if (hasActiveFilters && hasOriginalRepos && (!displayRepositories || displayRepositories.length === 0)) {
      return 'Nenhum repositório encontrado com os filtros aplicados'
    }
    
    return isRepositoriesTab
      ? 'Este usuário não possui repositórios públicos'
      : 'Este usuário não possui repositórios favoritados'
  }, [hasSearchQuery, isRepositoriesTab, hasActiveFilters, filters, originalRepositories, starredRepositories, displayRepositories, searchResults, filteredSearchResults])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8">
          <div className="md:col-span-1 order-1">
            <UserProfileCard user={user} isLoading={isLoadingUser} />
          </div>

          <div className="md:col-span-3 order-2">
            <div className="mb-4 sm:mb-6 overflow-x-auto">
              <Tabs
                items={tabs}
                activeTab={activeTab}
                onTabChange={handleTabChange}
              />
            </div>

            <div className="mb-4 sm:mb-6 flex flex-col lg:flex-row gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                <SearchBar placeholder="Search Here" />
              </div>
              {!hasSearchQuery && (
                <div className="flex justify-center lg:justify-end gap-3 sm:gap-4 w-full lg:w-auto lg:min-w-0">
                  <FilterBar repositories={originalRepositories} />
                </div>
              )}
            </div>

            <RepositoryList
              repositories={displayRepositories}
              isLoading={isLoading}
              error={error}
              emptyMessage={emptyMessage}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
