import { useMemo } from 'react'
import type { Repository } from '@/types/github'

const useLanguages = (repositories: Repository[] | undefined) => {
  return useMemo(() => {
    if (!repositories) {
      return []
    }

    const languages = new Set<string>()
    
    repositories.forEach((repo) => {
      if (repo.language) {
        languages.add(repo.language)
      }
    })

    return Array.from(languages).sort()
  }, [repositories])
}

export default useLanguages
