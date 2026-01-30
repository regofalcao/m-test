'use client'

import { memo } from 'react'
import RepositoryCard from './RepositoryCard'
import Loading from './ui/Loading'
import type { Repository } from '@/types/github'

type RepositoryListProps = {
  repositories?: Repository[]
  isLoading?: boolean
  error?: Error | null
  emptyMessage?: string
}

const RepositoryList = memo(({
  repositories,
  isLoading = false,
  error = null,
  emptyMessage = 'Nenhum repositório encontrado',
}: RepositoryListProps) => {
  if (isLoading) {
    return <Loading text="Carregando repositórios..." />
  }

  if (error) {
    return (
      <div className="text-center py-8" role="alert">
        <div className="mb-4">
          <svg
            className="w-12 h-12 text-red-500 mx-auto mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <p className="text-red-600 font-medium mb-2">Erro ao carregar repositórios</p>
        <p className="text-gray-600 text-sm">{error.message}</p>
      </div>
    )
  }

  if (!repositories || repositories.length === 0) {
    return (
      <div className="text-center py-12" role="status" aria-live="polite">
        <svg
          className="w-16 h-16 text-gray-400 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
        <p className="text-gray-600">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="space-y-4" role="list">
      {repositories.map((repository) => (
        <div key={repository.id} role="listitem">
          <RepositoryCard repository={repository} />
        </div>
      ))}
    </div>
  )
})

RepositoryList.displayName = 'RepositoryList'

export default RepositoryList
