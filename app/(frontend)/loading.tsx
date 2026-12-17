function Bar({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-slate-700/60 ${className}`} />;
}

export default function Loading() {
  return (
    <main aria-label="Loading page" className="min-h-screen bg-[#020817] px-4 py-16 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <section className="grid min-h-[22rem] items-center gap-10 rounded-3xl border border-cyan-400/10 bg-slate-900/40 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div className="space-y-5"><Bar className="h-3 w-28" /><Bar className="h-10 w-4/5" /><Bar className="h-5 w-full" /><Bar className="h-5 w-5/6" /><div className="flex gap-3 pt-3"><Bar className="h-11 w-32" /><Bar className="h-11 w-32" /></div></div>
          <Bar className="h-56 w-full rounded-2xl sm:h-72" />
        </section>
        <section className="space-y-6"><div className="mx-auto max-w-xl space-y-3"><Bar className="mx-auto h-3 w-24" /><Bar className="mx-auto h-8 w-3/4" /><Bar className="mx-auto h-4 w-full" /></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((item) => <div key={item} className="space-y-4 rounded-2xl border border-cyan-400/10 bg-slate-900/50 p-6"><Bar className="h-12 w-12 rounded-xl" /><Bar className="h-5 w-2/3" /><Bar className="h-4 w-full" /><Bar className="h-4 w-5/6" /></div>)}</div>
        </section>
      </div>
    </main>
  );
}
