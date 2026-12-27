import Link from "next/link"

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-start justify-center px-5 md:px-10">
      <p className="mono mb-6 text-xs uppercase tracking-widest text-neutral-500">Error 404</p>
      <h1 className="display text-[clamp(4rem,16vw,14rem)] text-neutral-100">
        Lost<span className="serif-i grad-text"> page.</span>
      </h1>
      <Link href="/" className="grad-bg mt-10 inline-flex rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:scale-[1.04]">
        ← Home
      </Link>
    </section>
  )
}
