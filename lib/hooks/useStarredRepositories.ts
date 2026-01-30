import { useQuery } from '@tanstack/react-query'
import githubApi from '@/lib/api/github'
import type { Repository } from '@/types/github'
import { useFilters } from '@/store'
import { useFilteredRepositories } from './useRepositories'

type UseStarredRepositoriesOptions = {
  username: string
  enabled?: boolean
}

const useStarredRepositories = ({
  username,
  enabled = true,
}: UseStarredRepositoriesOptions) => {
  const filters = useFilters()

  const query = useQuery({
    queryKey: ['starred', username, filters],
    queryFn: async () => {
      const response = await githubApi.getStarredRepositories(username)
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

export default useStarredRepositories
