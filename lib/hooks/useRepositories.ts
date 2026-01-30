import { useQuery } from '@tanstack/react-query'
import githubApi from '@/lib/api/github'
import type { Repository } from '@/types/github'
import { useFilters } from '@/store'

type UseRepositoriesOptions = {
  username: string
  enabled?: boolean
}

const useRepositories = ({ username, enabled = true }: UseRepositoriesOptions) => {
  const filters = useFilters()

  const query = useQuery({
    queryKey: ['repositories', username],
    queryFn: async () => {
      const response = await githubApi.getUserRepositories(username)
      return response.data
    },
    enabled: enabled && username.length > 0,
    staleTime: 5 * 60 * 1000, // 5 minutos
  })

  const filteredRepositories = useFilteredRepositories(query.data, filters)

  return {
    ...query,
    data: filteredRepositories,
    originalData: query.data,
  }
}

export const useFilteredRepositories = (
  repositories: Repository[] | undefined,
  filters: {
    type: 'all' | 'sources' | 'forks' | 'archived' | 'mirrors'
    language: string
    sort: 'stars' | 'updated' | 'name'
    order: 'asc' | 'desc'
  }
): Repository[] => {
  if (!repositories) {
    return []
  }

  let filtered = [...repositories]

  if (filters.type !== 'all') {
    filtered = filtered.filter((repo) => {
      switch (filters.type) {
        case 'sources':
          return !repo.fork
        case 'forks':
          return repo.fork
        case 'archived':
          return repo.archived
        case 'mirrors':
          return repo.mirror_url !== null
        default:
          return true
      }
    })
  }

  if (filters.language) {
    filtered = filtered.filter(
      (repo) => repo.language?.toLowerCase() === filters.language.toLowerCase()
    )
  }

  filtered.sort((a, b) => {
    let comparison = 0

    switch (filters.sort) {
      case 'stars':
        comparison = a.stargazers_count - b.stargazers_count
        break
      case 'updated':
        comparison =
          new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
        break
      case 'name':
        comparison = a.name.localeCompare(b.name)
        break
    }

    return filters.order === 'asc' ? comparison : -comparison
  })

  return filtered
}

export default useRepositories
