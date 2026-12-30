import { useEffect, useState } from 'react'
import { WRITING_ENTRIES, type ArticleEntry } from '../data/portfolioData'

interface DevToArticle {
  id: number
  title: string
  description: string
  url: string
  published_at: string
  public_reactions_count: number
}

function formatMonthYear(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function toEntry(article: DevToArticle, label: string): ArticleEntry {
  const dateText = formatMonthYear(article.published_at)
  return {
    order: 0,
    id: String(article.id),
    title: article.title,
    context: dateText ? `${label} — DEV, ${dateText}` : `${label} — DEV`,
    summary: article.description,
    url: article.url,
  }
}

/**
 * Fetches live articles from DEV.to and selects 1 most recent + 1 most popular
 * (deduplicated), falling back to local CMS entries if offline or unavailable.
 */
export function useDevWriting(username = 'holygrimm') {
  const [articles, setArticles] = useState<ArticleEntry[]>(() => WRITING_ENTRIES.slice(0, 2))

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=30`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`DEV API ${res.status}`)
        return res.json() as Promise<DevToArticle[]>
      })
      .then((list) => {
        if (!Array.isArray(list) || list.length === 0) return

        const byRecent = [...list].sort(
          (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
        )
        const latest = byRecent[0]

        const byPopular = [...list]
          .filter((a) => a.id !== latest.id)
          .sort((a, b) => {
            if (b.public_reactions_count !== a.public_reactions_count) {
              return b.public_reactions_count - a.public_reactions_count
            }
            return new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
          })
        const popular = byPopular[0]

        const picked: ArticleEntry[] = [toEntry(latest, 'Latest')]
        if (popular) {
          picked.push(toEntry(popular, 'Popular'))
        }
        setArticles(picked)
      })
      .catch(() => {
        // Keep local CMS fallback silently on abort or network failure
      })

    return () => controller.abort()
  }, [username])

  return articles
}
