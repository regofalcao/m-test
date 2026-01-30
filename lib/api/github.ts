import axios, { AxiosError, AxiosInstance } from 'axios'
import type {
  Repository,
  RepositoryDetails,
  SearchResponse,
  User,
  ApiError,
  GitHubApiResponse,
} from '@/types/github'

const GITHUB_API_BASE_URL = 'https://api.github.com'

class GitHubApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: GITHUB_API_BASE_URL,
      headers: {
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    })

    this.setupInterceptors()
  }

  private setupInterceptors = () => {
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        if (error.response) {
          const apiError: ApiError = {
            message:
              error.response.data?.message ||
              `Erro ${error.response.status}: ${error.response.statusText}`,
            documentation_url: error.response.data?.documentation_url,
            status: error.response.status,
          }
          return Promise.reject(apiError)
        }

        if (error.request) {
          const apiError: ApiError = {
            message: 'Erro de conexão. Verifique sua internet.',
          }
          return Promise.reject(apiError)
        }

        const apiError: ApiError = {
          message: error.message || 'Erro desconhecido',
        }
        return Promise.reject(apiError)
      }
    )
  }

  private extractHeaders = (response: any) => ({
    'x-ratelimit-limit': response.headers['x-ratelimit-limit'],
    'x-ratelimit-remaining': response.headers['x-ratelimit-remaining'],
    'x-ratelimit-reset': response.headers['x-ratelimit-reset'],
  })

  getUserRepositories = async (
    username: string,
    page = 1,
    perPage = 30
  ): Promise<GitHubApiResponse<Repository[]>> => {
    const response = await this.client.get<Repository[]>(
      `/users/${username}/repos`,
      {
        params: {
          page,
          per_page: perPage,
          sort: 'updated',
          direction: 'desc',
        },
      }
    )

    return {
      data: response.data,
      headers: this.extractHeaders(response),
    }
  }

  getStarredRepositories = async (
    username: string,
    page = 1,
    perPage = 30
  ): Promise<GitHubApiResponse<Repository[]>> => {
    const response = await this.client.get<Repository[]>(
      `/users/${username}/starred`,
      {
        params: {
          page,
          per_page: perPage,
          sort: 'updated',
          direction: 'desc',
        },
      }
    )

    return {
      data: response.data,
      headers: this.extractHeaders(response),
    }
  }

  getRepositoryDetails = async (
    owner: string,
    repo: string
  ): Promise<GitHubApiResponse<RepositoryDetails>> => {
    const response = await this.client.get<RepositoryDetails>(
      `/repos/${owner}/${repo}`
    )

    return {
      data: response.data,
      headers: this.extractHeaders(response),
    }
  }

  searchRepositories = async (
    query: string,
    page = 1,
    perPage = 30
  ): Promise<GitHubApiResponse<SearchResponse>> => {
    const response = await this.client.get<SearchResponse>('/search/repositories', {
      params: {
        q: query,
        page,
        per_page: perPage,
        sort: 'stars',
        order: 'desc',
      },
    })

    return {
      data: response.data,
      headers: this.extractHeaders(response),
    }
  }

  getUser = async (username: string): Promise<GitHubApiResponse<User>> => {
    const response = await this.client.get<User>(`/users/${username}`)

    return {
      data: response.data,
      headers: this.extractHeaders(response),
    }
  }

  getRateLimit = () => {
    return {
      limit: this.client.defaults.headers.common['x-ratelimit-limit'],
      remaining: this.client.defaults.headers.common['x-ratelimit-remaining'],
      reset: this.client.defaults.headers.common['x-ratelimit-reset'],
    }
  }
}

const githubApi = new GitHubApiClient()

export default githubApi
