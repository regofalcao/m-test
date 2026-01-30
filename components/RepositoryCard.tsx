'use client'

import { memo } from 'react'
import Link from 'next/link'
import Card from './ui/Card'
import type { Repository } from '@/types/github'
import { formatNumber } from '@/lib/utils/formatters'

type RepositoryCardProps = {
  repository: Repository
}

const RepositoryCard = memo(({ repository }: RepositoryCardProps) => {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex flex-col gap-3">
        <div>
          <Link
            href={`/repos/${repository.owner.login}/${repository.name}`}
            className="text-lg font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-[#0587FF] focus:ring-offset-2 rounded"
            aria-label={`Ver detalhes do repositório ${repository.owner.login}/${repository.name}`}
          >
            <span className="text-gray-700">{repository.owner.login}</span>
            <span className="text-gray-400"> / </span>
            <span className="text-[#0587FF]">{repository.name}</span>
          </Link>
        </div>

        {repository.description && (
          <p className="text-gray-600 text-sm line-clamp-2">
            {repository.description}
          </p>
        )}

        <div className="flex items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 16 16"
            >
              <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
            </svg>
            <span className="font-medium">{formatNumber(repository.stargazers_count)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 16 16"
            >
              <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
            </svg>
            <span className="font-medium">{formatNumber(repository.forks_count)}</span>
          </div>
          {repository.language && (
            <div className="ml-auto">
              <span className="text-xs text-gray-500 font-medium">{repository.language}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
})

RepositoryCard.displayName = 'RepositoryCard'

export default RepositoryCard
