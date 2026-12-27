import { NextResponse } from "next/server"

export const runtime = "nodejs"
// Cache for 30 minutes so visitors never hit GitHub's anonymous rate limit.
export const revalidate = 1800

const USER = "nicxlxs"
const HEADERS = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-now" }

interface GhEvent {
  type: string
  repo: { name: string }
  created_at: string
  payload?: {
    head?: string
    pull_request?: { url?: string }
  }
}

async function gh<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: HEADERS, next: { revalidate: 1800 }, signal: AbortSignal.timeout(8000) })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

/**
 * Latest real public activity from GitHub: no private repos, nothing invented.
 * GitHub's events feed only lists ids now, so the commit message / PR title is resolved with a second call.
 */
export async function GET() {
  const events = await gh<GhEvent[]>(`https://api.github.com/users/${USER}/events/public?per_page=30`)
  if (!events) return NextResponse.json({ activity: null })

  for (const e of events) {
    if (e.type === "PushEvent" && e.payload?.head) {
      const commit = await gh<{ commit?: { message?: string } }>(`https://api.github.com/repos/${e.repo.name}/commits/${e.payload.head}`)
      const text = commit?.commit?.message?.split("\n")[0]
      if (text) return NextResponse.json({ activity: { kind: "push", repo: e.repo.name, text, at: e.created_at } })
    }
    if (e.type === "PullRequestEvent" && e.payload?.pull_request?.url) {
      const pr = await gh<{ title?: string }>(e.payload.pull_request.url)
      if (pr?.title) return NextResponse.json({ activity: { kind: "pr", repo: e.repo.name, text: pr.title, at: e.created_at } })
    }
  }
  return NextResponse.json({ activity: null })
}
