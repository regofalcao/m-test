export type Repository = {
  id: number
  name: string
  full_name: string
  owner: {
    login: string
    avatar_url: string
    html_url: string
  }
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  created_at: string
  updated_at: string
  pushed_at: string
  default_branch: string
  private: boolean
  archived: boolean
  fork: boolean
  mirror_url: string | null
  topics: string[]
}

export type RepositoryDetails = Repository & {
  size: number
  watchers_count: number
  subscribers_count: number
  network_count: number
  clone_url: string
  ssh_url: string
  homepage: string | null
  license: {
    key: string
    name: string
    spdx_id: string
    url: string
  } | null
  has_issues: boolean
  has_projects: boolean
  has_wiki: boolean
  has_pages: boolean
  has_downloads: boolean
  allow_forking: boolean
  is_template: boolean
  visibility: string
  forks: number
  watchers: number
  default_branch: string
  branches_url: string
  tags_url: string
  commits_url: string
  languages_url: string
  contributors_url: string
  subscribers_url: string
  subscription_url: string
  merges_url: string
  downloads_url: string
  issue_comment_url: string
  issues_url: string
  pulls_url: string
  milestones_url: string
  notifications_url: string
  labels_url: string
  releases_url: string
  deployments_url: string
}

export type User = {
  login: string
  id: number
  avatar_url: string
  html_url: string
  name: string | null
  company: string | null
  blog: string | null
  location: string | null
  email: string | null
  bio: string | null
  public_repos: number
  public_gists: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

export type SearchResponse = {
  total_count: number
  incomplete_results: boolean
  items: Repository[]
}

export type ApiError = {
  message: string
  documentation_url?: string
  status?: number
}

export type GitHubApiResponse<T> = {
  data: T
  headers: {
    'x-ratelimit-limit'?: string
    'x-ratelimit-remaining'?: string
    'x-ratelimit-reset'?: string
  }
}
