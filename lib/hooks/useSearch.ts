import { useQuery } from '@tanstack/react-query'
import githubApi from '@/lib/api/github'
import type { SearchResponse } from '@/types/github'

type UseSearchOptions = {
  query: string
  enabled?: boolean
}

const useSearch = ({ query, enabled = true }: UseSearchOptions) => {
  const trimmedQuery = query.trim()

  return useQuery({
    queryKey: ['search', trimmedQuery],
    queryFn: async () => {
      const response = await githubApi.searchRepositories(trimmedQuery)
      return response.data
    },
    enabled: enabled && trimmedQuery.length > 0,
    staleTime: 2 * 60 * 1000, // 2 minutos (busca muda mais frequentemente)
    gcTime: 5 * 60 * 1000, // 5 minutos
  })
}

export default useSearch
