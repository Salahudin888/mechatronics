
import config from "@payload-config";
import { getPayload } from "payload";

export const dynamic = 'force-dynamic';

// Describe uploaded media returned by Payload
type ProjectMedia = {
    url: string;
    alt?: string | null;
};

// Describe each project
type Project = {
    id: number;
    title: string;
    group: string;
    year: number;
    description: string;
    image: ProjectMedia;
    zipFile: ProjectMedia;
};

export default async function ProjectsPage() {
    // Connect to Payload and retrieve projects
    const payload = await getPayload({ config });

    const result = await payload.find({
        collection: "projects",
        limit: 100,
        sort: "-year",
    });

    const projects = result.docs as unknown as Project[];

    // Group projects by year
    const projectsByYear = projects.reduce(
        (groups, project) => {
            if (!groups[project.year]) {
                groups[project.year] = [];
            }

            groups[project.year].push(project);
            return groups;
        },
        {} as Record<string, Project[]>
    );

    // Sort years from newest to oldest
    const years = Object.keys(projectsByYear).sort(
        (a, b) => Number(b) - Number(a)
    );

    return (
        <main className="academic-page min-h-screen bg-slate-50">
            <section
                className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden bg-cover bg-center px-5 py-20 text-center sm:min-h-[500px] sm:px-8 lg:min-h-[560px]"
                style={{ backgroundImage: "url('/images/projects-hero.jpg')" }}
            >
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/90"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(30,64,175,0.28),transparent_68%)]"
                />
                <div className="relative z-10 mx-auto max-w-4xl">
                    <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/40 bg-blue-500/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-100 shadow-lg shadow-slate-950/10 backdrop-blur-md sm:text-sm">
                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-blue-300" />
                        Student Work
                    </p>
                    <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        Mechatronics <span className="text-blue-300">Projects</span>
                    </h1>
                    <div className="mx-auto my-6 h-1 w-16 rounded-full bg-blue-400 sm:my-7 sm:w-20" />
                    <p className="mx-auto max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8 md:text-xl">
                        Explore projects developed by Mechatronics students throughout different academic years.
                    </p>
                </div>
            </section>

            <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                <div className="wide-container-7xl mx-auto max-w-7xl">
                    <div className="space-y-14 sm:space-y-20">
                        {years.map((year) => (
                            <section key={year} aria-labelledby={`projects-${year}`}>
                                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-base font-bold tracking-wide text-white shadow-lg shadow-blue-900/15 sm:h-14 sm:w-14 sm:text-lg">
                                            {year.slice(-2)}
                                        </div>
                                        <div>
                                            <h2 id={`projects-${year}`} className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                                {year}
                                            </h2>
                                            <p className="mt-0.5 text-sm text-slate-500">Academic year</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-sm font-semibold text-blue-800">
                                        {projectsByYear[year].length}{" "}
                                        {projectsByYear[year].length === 1 ? "Project" : "Projects"}
                                    </span>
                                </div>
                                <div className="mb-6 h-px bg-gradient-to-r from-blue-200 via-slate-200 to-transparent sm:mb-8" />

                                <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:gap-8">
                                    {projectsByYear[year].map((project) => (
                                        <article
                                            key={project.id}
                                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/10 motion-reduce:transform-none motion-reduce:transition-none"
                                        >
                                            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                                                <img
                                                    src={project.image.url}
                                                    alt={project.image.alt || project.title}
                                                    className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                                                />
                                                <span className="absolute right-3 top-3 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-xs font-bold tracking-wide text-blue-800 shadow-sm backdrop-blur sm:right-4 sm:top-4 sm:text-sm">
                                                    {project.year}
                                                </span>
                                            </div>
                                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                                <h3 className="mb-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-800 sm:text-xl">
                                                    {project.title}
                                                </h3>
                                                <p className="mb-6 line-clamp-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
                                                    {project.description}
                                                </p>
                                                <a
                                                    href={project.zipFile.url}
                                                    download
                                                    className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                                >
                                                    Download project
                                                </a>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
