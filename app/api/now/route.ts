import { NextResponse } from "next/server"

export const runtime = "nodejs"
// Cache for 30 minutes so visitors never hit GitHub's anonymous rate limit.
export const revalidate = 1800

const USER = "nicxlxs"

interface GhEvent {
  type: string
  repo: { name: string }
  created_at: string
  payload?: {
    action?: string
    commits?: { message: string }[]
    pull_request?: { title: string; merged?: boolean }
  }
}

/** Latest real public activity from GitHub: no private repos, nothing invented. */
export async function GET() {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/events/public?per_page=30`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-now" },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return NextResponse.json({ activity: null })
    const events: GhEvent[] = await res.json()

    for (const e of events) {
      if (e.type === "PushEvent") {
        const message = e.payload?.commits?.at(-1)?.message?.split("\n")[0]
        if (message) return NextResponse.json({ activity: { kind: "push", repo: e.repo.name, text: message, at: e.created_at } })
      }
      if (e.type === "PullRequestEvent" && e.payload?.pull_request?.title) {
        return NextResponse.json({ activity: { kind: "pr", repo: e.repo.name, text: e.payload.pull_request.title, at: e.created_at } })
      }
    }
    return NextResponse.json({ activity: null })
  } catch {
    return NextResponse.json({ activity: null })
  }
}
