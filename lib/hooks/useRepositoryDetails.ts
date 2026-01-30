import { useQuery } from '@tanstack/react-query'
import githubApi from '@/lib/api/github'
import type { RepositoryDetails } from '@/types/github'

type UseRepositoryDetailsOptions = {
  owner: string
  repo: string
  enabled?: boolean
}

const useRepositoryDetails = ({
  owner,
  repo,
  enabled = true,
}: UseRepositoryDetailsOptions) => {
  return useQuery({
    queryKey: ['repository', owner, repo],
    queryFn: async () => {
      const response = await githubApi.getRepositoryDetails(owner, repo)
      return response.data
    },
    enabled: enabled && owner.length > 0 && repo.length > 0,
    staleTime: 10 * 60 * 1000, // 10 minutos 
    retry: (failureCount, error) => {
      if (error && typeof error === 'object' && 'status' in error) {
        return (error as { status?: number }).status !== 404
      }
      return failureCount < 2
    },
  })
}

export default useRepositoryDetails
