import { useQuery, gql } from '@apollo/client'

/**
 * Single source of truth for the current user across all components.
 *
 * Because every consumer uses the same query document, Apollo Client
 * deduplicates to a single network request — subsequent hook calls
 * read from cache.
 */
export const CURRENT_USER_QUERY = gql`
  query GetCurrentUser {
    meta {
      user {
        id
        username
        displayName
        email
        role
        tier
        createdAt
      }
    }
  }
`

export function useCurrentUser() {
  return useQuery<{
    meta: {
      user: {
        id: number
        username: string
        displayName: string | null
        email: string
        role: string
        tier: string
        createdAt: string
      } | null
    }
  }>(CURRENT_USER_QUERY)
}
