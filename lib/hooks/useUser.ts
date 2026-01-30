import { useQuery } from '@tanstack/react-query'
import githubApi from '@/lib/api/github'
import type { User } from '@/types/github'

type UseUserOptions = {
  username: string
  enabled?: boolean
}

const useUser = ({ username, enabled = true }: UseUserOptions) => {
  return useQuery({
    queryKey: ['user', username],
    queryFn: async () => {
      const response = await githubApi.getUser(username)
      return response.data
    },
    enabled: enabled && username.length > 0,
    staleTime: 10 * 60 * 1000, // 10 minutos (dados de usuário mudam pouco)
  })
}

export default useUser
