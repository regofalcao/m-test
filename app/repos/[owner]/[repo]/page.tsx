'use client'

import { use } from 'react'
import Link from 'next/link'
import RepositoryDetails from '@/components/RepositoryDetails'
import { useRepositoryDetails } from '@/lib/hooks'
import { getErrorMessage, isNotFoundError } from '@/lib/utils/errors'

type PageProps = {
  params: Promise<{ owner: string; repo: string }>
}

export default function RepositoryPage({ params }: PageProps) {
  const { owner, repo } = use(params)

  const {
    data: repository,
    isLoading,
    error,
  } = useRepositoryDetails({
    owner,
    repo,
    enabled: !!owner && !!repo,
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#0587FF] hover:text-[#0056A6] mb-6"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Voltar para lista
        </Link>

        {isNotFoundError(error) ? (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Repositório não encontrado
            </h1>
            <p className="text-gray-600 mb-6">
              O repositório {owner}/{repo} não existe ou não está acessível.
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-4 py-2 bg-[#0587FF] text-white rounded-lg hover:bg-[#0056A6] transition-colors"
            >
              Voltar para lista
            </Link>
          </div>
        ) : (
          <RepositoryDetails
            repository={repository}
            isLoading={isLoading}
            error={error}
          />
        )}
      </div>
    </div>
  )
}
