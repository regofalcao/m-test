import type { ApiError } from '@/types/github'

export const isApiError = (error: unknown): error is ApiError => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as ApiError).message === 'string'
  )
}

export const getErrorMessage = (error: unknown): string => {
  if (isApiError(error)) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Erro desconhecido'
}

export const isRateLimitError = (error: unknown): boolean => {
  if (isApiError(error)) {
    return error.status === 403 || error.message.includes('rate limit')
  }
  return false
}

export const isNotFoundError = (error: unknown): boolean => {
  if (isApiError(error)) {
    return error.status === 404
  }
  return false
}
