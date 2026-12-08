import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "News",
  description:
    "Latest news and updates on artificial intelligence, robotics, and technology — curated for the Mechatronics Engineering community at Wollo University.",
};

type Article = {
  title: string;
  description: string | null;
  url: string;
  image: string | null;
  publishedAt: string;
  source: { name: string };
};

type NewsResponse = {
  articles: Article[];
};

/* ─── Fetch with graceful fallback ──────────────── */
async function getNews(): Promise<{ articles: Article[]; error: string | null }> {
  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    return { articles: [], error: "API key not configured." };
  }

  try {
    const response = await fetch(
      `https://gnews.io/api/v4/search?q=artificial%20intelligence%20robotics&lang=en&max=12&apikey=${apiKey}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      return { articles: [], error: `Failed to fetch news (${response.status}).` };
    }

    const data: NewsResponse = await response.json();
    return { articles: data.articles, error: null };
  } catch {
    return { articles: [], error: "Network error. Please try again later." };
  }
}

/* ─── Article card skeleton ─────────────────────── */
function ArticleSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-cyan-300/10 bg-white/[0.03]">
      <div className="skeleton h-48 w-full" />
      <div className="p-6 space-y-3">
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-5 w-full" />
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
      </div>
    </div>
  );
}

/* ─── Article card ───────────────────────────────── */
function ArticleCard({ article }: { article: Article }) {
  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="group overflow-hidden rounded-2xl border border-cyan-300/15 bg-white/[0.03] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-xl hover:shadow-cyan-500/5">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-cyan-900/30 to-blue-900/30">
        {article.image ? (
          // Using regular img for external URLs (Next.js Image requires domain config)
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl opacity-20">
            📰
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            {article.source.name}
          </span>
          <span className="text-xs text-slate-500">{date}</span>
        </div>

        <h2 className="mt-4 text-base font-bold leading-6 text-white line-clamp-2 group-hover:text-cyan-100 transition-colors">
          {article.title}
        </h2>

        {article.description && (
          <p className="mt-3 text-sm leading-6 text-slate-400 line-clamp-3">
            {article.description}
          </p>
        )}

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300 hover:gap-2.5"
        >
          Read Full Article
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>
    </article>
  );
}

/* ─── Error / empty state ────────────────────────── */
function ErrorState({ message }: { message: string }) {
  return (
    <div className="col-span-full flex flex-col items-center rounded-3xl border border-orange-400/20 bg-orange-400/5 py-20 text-center">
      <div className="text-5xl">📡</div>
      <h3 className="mt-4 text-xl font-bold text-white">Could not load news</h3>
      <p className="mt-2 text-slate-400">{message}</p>
      <p className="mt-6 text-sm text-slate-500">
        Please check the{" "}
        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">GNEWS_API_KEY</code>{" "}
        environment variable is set in <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">.env.local</code>.
      </p>
    </div>
  );
}

export default async function NewsPage() {
  const { articles, error } = await getNews();

  return (
    <main className="min-h-screen bg-[#020817] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-blue-600/5 blur-[150px]" />
        <div className="absolute -left-20 bottom-40 h-96 w-96 rounded-full bg-cyan-500/5 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-cyan-300/10 bg-slate-950/60">
        <div className="absolute left-1/2 top-0 h-64 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[80px]" />
        <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-20">
          <p className="section-label animate-fade-up">Technology & Innovation</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl animate-fade-up delay-100">
            AI & <span className="gradient-text">Technology News</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400 animate-fade-up delay-200">
            Latest updates on artificial intelligence, robotics, and technology —
            curated for the Mechatronics Engineering community.
          </p>
        </div>
      </section>

      {/* ══ ARTICLES GRID ═════════════════════════ */}
      <section className="wide-container-7xl mx-auto max-w-7xl px-6 py-16 2xl:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
          {error ? (
            <ErrorState message={error} />
          ) : articles.length === 0 ? (
            <ErrorState message="No articles found. Try again later." />
          ) : (
            articles.map((article) => (
              <ArticleCard key={article.url} article={article} />
            ))
          )}
        </div>
      </section>

    </main>
  );
}
