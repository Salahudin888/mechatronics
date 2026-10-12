type Article = {
  title: string;
  description: string | null;
  url: string;
  image: string | null;
  publishedAt: string;
  source: {
    name: string;
  };
};

type NewsResponse = {
  articles: Article[];
};

async function getNews(): Promise<Article[]> {
  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    throw new Error("GNEWS_API_KEY is missing");
  }

  const response = await fetch(
    `https://gnews.io/api/v4/search?q=artificial%20intelligence&lang=en&max=10&apikey=${apiKey}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch news");
  }

  const data: NewsResponse = await response.json();

  return data.articles;
}

export default async function NewsPage() {
  const articles = await getNews();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold">AI & Technology News</h1>

        <p className="mt-4 text-slate-400">
          Latest news about artificial intelligence, robotics, and technology.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.url}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
            >
              {article.image && (
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-52 w-full object-cover"
                />
              )}

              <div className="p-6">
                <p className="text-xs text-blue-400">
                  {article.source.name}
                </p>

                <h2 className="mt-3 text-xl font-semibold">
                  {article.title}
                </h2>

                {article.description && (
                  <p className="mt-3 text-sm text-slate-400">
                    {article.description}
                  </p>
                )}

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-blue-400 hover:text-blue-300"
                >
                  Read Full Article →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}