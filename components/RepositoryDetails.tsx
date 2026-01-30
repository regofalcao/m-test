'use client'

import Link from 'next/link'
import Card from './ui/Card'
import Badge from './ui/Badge'
import Loading from './ui/Loading'
import type { RepositoryDetails as RepoDetails } from '@/types/github'
import { formatDate, formatNumber, formatDateLong } from '@/lib/utils/formatters'
import { getErrorMessage } from '@/lib/utils/errors'

type RepositoryDetailsProps = {
  repository: RepoDetails | undefined
  isLoading: boolean
  error: Error | null
}

const RepositoryDetails = ({
  repository,
  isLoading,
  error,
}: RepositoryDetailsProps) => {
  if (isLoading) {
    return <Loading text="Carregando detalhes do repositório..." />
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
        <p className="text-red-600 font-medium mb-2">Erro ao carregar repositório</p>
        <p className="text-gray-600 text-sm">{getErrorMessage(error)}</p>
      </div>
    )
  }

  if (!repository) {
    return (
      <div className="text-center py-8" role="status" aria-live="polite">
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
        <p className="text-gray-600">Repositório não encontrado</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col gap-4">
          <div>
            <Link
              href={`https://github.com/${repository.full_name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold hover:underline text-gray-900"
            >
              <span className="text-gray-700">{repository.owner.login}</span>
              <span className="text-gray-400"> / </span>
              <span className="text-[#0587FF]">{repository.name}</span>
            </Link>
          </div>

          {repository.description && (
            <p className="text-gray-600 text-lg">{repository.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            {repository.language && (
              <Badge variant="primary">{repository.language}</Badge>
            )}
            {repository.license && (
              <Badge variant="default">{repository.license.name}</Badge>
            )}
            {repository.topics && repository.topics.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {repository.topics.map((topic) => (
                  <Badge key={topic} variant="default">
                    {topic}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 fill-current text-gray-600"
                viewBox="0 0 16 16"
              >
                <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
              </svg>
              <span className="font-medium text-gray-900">{formatNumber(repository.stargazers_count)} stars</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 fill-current text-gray-600"
                viewBox="0 0 16 16"
              >
                <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
              </svg>
              <span className="font-medium text-gray-900">{formatNumber(repository.forks_count)} forks</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 fill-current text-gray-600"
                viewBox="0 0 16 16"
              >
                <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                <path
                  fillRule="evenodd"
                  d="M1.38 8.28a.75.75 0 011.06-.14L8 11.78l5.56-3.64a.75.75 0 11.88 1.22l-6 3.93a.75.75 0 01-.88 0l-6-3.93a.75.75 0 01-.14-1.06z"
                />
              </svg>
              <span className="font-medium text-gray-900">{formatNumber(repository.watchers_count)} watchers</span>
            </div>
            {repository.open_issues_count > 0 && (
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 fill-current text-gray-600"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                <span className="font-medium text-gray-900">
                  {formatNumber(repository.open_issues_count)} open issues
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Informações</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-gray-500">Criado em:</span>
              <span className="ml-2 text-gray-900">
                {formatDateLong(repository.created_at)}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Última atualização:</span>
              <span className="ml-2 text-gray-900">
                {formatDate(repository.updated_at)}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Último push:</span>
              <span className="ml-2 text-gray-900">
                {formatDate(repository.pushed_at)}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Branch padrão:</span>
              <span className="ml-2 text-gray-900 font-mono">
                {repository.default_branch}
              </span>
            </div>
            {repository.size && (
              <div>
                <span className="text-gray-500">Tamanho:</span>
                <span className="ml-2 text-gray-900">
                  {formatNumber(repository.size)} KB
                </span>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Links</h3>
          <div className="space-y-3">
            <a
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#0587FF] hover:text-[#0056A6] hover:underline"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                  clipRule="evenodd"
                />
              </svg>
              Ver no GitHub
            </a>
            {repository.clone_url && (
              <div className="text-sm">
                <span className="text-gray-500">Clone URL:</span>
                <code className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded text-gray-900">
                  {repository.clone_url}
                </code>
              </div>
            )}
            {repository.homepage && (
              <a
                href={repository.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#0587FF] hover:text-[#0056A6] hover:underline"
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
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
                Homepage
              </a>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default RepositoryDetails
