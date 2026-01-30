'use client'

import { useState } from 'react'
import Image from 'next/image'
import Card from './ui/Card'
import Button from './ui/Button'
import type { User } from '@/types/github'

type UserProfileCardProps = {
  user: User | undefined
  isLoading?: boolean
}

const UserProfileCard = ({ user, isLoading = false }: UserProfileCardProps) => {
  const [showAdditionalInfo, setShowAdditionalInfo] = useState(false)
  if (isLoading || !user) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto" />
          <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto" />
          <div className="h-4 bg-gray-200 rounded w-full" />
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 overflow-hidden">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative w-32 h-32">
          <Image
            src={user.avatar_url}
            alt={user.login}
            fill
            className="rounded-full"
            sizes="128px"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">{user.name || user.login}</h2>
          {user.bio && (
            <p className="text-gray-600 text-sm mt-1">{user.bio}</p>
          )}
        </div>

        <Button
          variant="primary"
          className="w-full"
          onClick={() => {}}
        >
          Follow
        </Button>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-2 lg:gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="font-semibold text-gray-900">{user.followers}</span>
            <span>followers</span>
          </div>
          <span className="hidden lg:inline text-gray-400">·</span>
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="font-semibold text-gray-900">{user.following}</span>
            <span>following</span>
          </div>
        </div>

        {(user.company || user.location || user.blog) && (
          <div className="hidden md:block w-full space-y-2 text-sm text-gray-600">
            {user.company && (
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="truncate">{user.company}</span>
              </div>
            )}
            {user.location && (
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="truncate">{user.location}</span>
              </div>
            )}
            {user.blog && (
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 shrink-0"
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
                <a
                  href={user.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0587FF] hover:text-[#0056A6] hover:underline truncate min-w-0 break-all"
                  title={user.blog}
                >
                  {user.blog}
                </a>
              </div>
            )}
            <div className="flex items-center gap-2 min-w-0">
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0587FF] hover:text-[#0056A6] hover:underline truncate"
                title={user.html_url}
              >
                {user.login}
              </a>
            </div>
          </div>
        )}

        {(user.company || user.location || user.blog) && (
          <button
            type="button"
            onClick={() => setShowAdditionalInfo(!showAdditionalInfo)}
            className="md:hidden flex items-center justify-center gap-2 text-[#0587FF] hover:text-[#0056A6] text-sm font-medium transition-colors"
            aria-expanded={showAdditionalInfo}
            aria-label={showAdditionalInfo ? 'Ocultar informações adicionais' : 'Mostrar informações adicionais'}
          >
            <span>Informações Adicionais</span>
            <svg
              className={`w-4 h-4 transition-transform ${showAdditionalInfo ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        )}

        {showAdditionalInfo && (user.company || user.location || user.blog) && (
          <div className="md:hidden w-full space-y-2 text-sm text-gray-600 transition-all duration-200">
            {user.company && (
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="truncate">{user.company}</span>
              </div>
            )}
            {user.location && (
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="truncate">{user.location}</span>
              </div>
            )}
            {user.blog && (
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 shrink-0"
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
                <a
                  href={user.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0587FF] hover:text-[#0056A6] hover:underline truncate min-w-0 break-all"
                  title={user.blog}
                >
                  {user.blog}
                </a>
              </div>
            )}
            <div className="flex items-center gap-2 min-w-0">
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0587FF] hover:text-[#0056A6] hover:underline truncate"
                title={user.html_url}
              >
                {user.login}
              </a>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}

export default UserProfileCard
