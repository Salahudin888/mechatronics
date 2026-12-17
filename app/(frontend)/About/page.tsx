import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mechatronics Engineering at Wollo University — the intelligent control of plant, product, and process through the integration of multiple engineering disciplines.",
};

/* ─── SVG Icons ───────────────────────── */
function IconGear({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06-.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>;
}
function IconBolt({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
}
function IconSliders({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>;
}
function IconCode({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
}
function IconClock({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
}
function IconDollar({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
}
function IconUsers({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}

/* ─── Discipline Card ─────────────────── */
function DisciplineCard({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border bg-white/[0.03] p-6 backdrop-blur transition duration-300 hover:-translate-y-2 hover:shadow-xl animate-fade-up ${color}`}>
      <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full blur-2xl bg-cyan-400/5 transition group-hover:bg-cyan-400/10" />
      <div className="relative">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-2.5 text-cyan-400 transition duration-300 group-hover:scale-110`}>
          {icon}
        </div>
        <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
      </div>
    </div>
  );
}

/* ─── Benefit Card ────────────────────── */
function BenefitCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-6 backdrop-blur animate-fade-up">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-2 text-cyan-400">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-cyan-300">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
    </div>
  );
}

export default function About() {
  return (
    <main className="min-h-screen bg-[#020817] text-white">

      {/* ── Background glows ───────────────────── */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/5 blur-[150px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-600/5 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-cyan-300/10 bg-slate-950/60">
        <div className="absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[100px]" />
        <div className="wide-container-6xl relative mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="section-label animate-fade-up">About Mechatronics</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl animate-fade-up delay-100">
            Mechatronic{" "}
            <span className="gradient-text">Engineering</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400 animate-fade-up delay-200">
            The intelligent control of plant, product, or process through the
            integration of multiple engineering disciplines.
          </p>
        </div>
      </section>

      {/* ══ WHAT IS MECHATRONICS ══════════════════ */}
      <section className="px-6 py-16">
        <div className="wide-container-5xl mx-auto max-w-5xl">

          <div className="mb-14 animate-fade-up">
            <h2 className="mb-6 text-3xl font-bold text-white">
              What is Mechatronic Engineering?
            </h2>
            <p className="text-lg leading-8 text-slate-400">
              Mechatronic Engineering is the intelligent control of plant, product or
              process. It is a combination of four or five distinct disciplines that
              work together to create integrated engineering systems — blending mechanical
              design, electrical systems, computer software, and control theory into a
              unified engineering approach.
            </p>
          </div>

          {/* ── Core Disciplines ──────────────────── */}
          <div className="mb-20">
            <h2 className="mb-8 text-3xl font-bold text-white">
              The Four Core Disciplines
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <DisciplineCard
                icon={<IconGear className="h-5 w-5" />}
                title="Mechanical Systems"
                description="The design and understanding of mechanical structures, machines, mechanisms, and physical systems — from simple components to complex assemblies."
                color="border-cyan-300/15 hover:border-cyan-400/40 hover:shadow-cyan-500/10"
              />
              <DisciplineCard
                icon={<IconBolt className="h-5 w-5" />}
                title="Electrical Systems"
                description="Electrical circuits, sensors, motors, power systems, and electronic components used in modern machines and automated environments."
                color="border-blue-300/15 hover:border-blue-400/40 hover:shadow-blue-500/10"
              />
              <DisciplineCard
                icon={<IconSliders className="h-5 w-5" />}
                title="Control Systems"
                description="Systems that monitor, regulate, and control machines and processes to achieve desired performance, safety, and efficiency."
                color="border-purple-300/15 hover:border-purple-400/40 hover:shadow-purple-500/10"
              />
              <DisciplineCard
                icon={<IconCode className="h-5 w-5" />}
                title="Computers / Software Systems"
                description="Programming, computer systems, and software used to control, monitor, and communicate with engineering systems at every level."
                color="border-green-300/15 hover:border-green-400/40 hover:shadow-green-500/10"
              />
            </div>
          </div>

          {/* ── Why Mechatronics ──────────────────── */}
          <div className="mb-20">
            <div className="rounded-3xl border border-cyan-300/15 bg-slate-950/60 p-8 backdrop-blur-md md:p-12 animate-fade-up">
              <h2 className="text-3xl font-bold text-white">
                Why Do We Need Mechatronic Engineering?
              </h2>
              <p className="mt-6 leading-8 text-slate-400">
                In many industrial design and manufacturing companies, two or more
                engineers from different disciplines may be needed to work together.
                If one engineer sees something which affects another engineering
                discipline, they may need to communicate through their direct manager
                rather than deal with it directly.
              </p>
              <p className="mt-6 leading-8 text-slate-400">
                The manager may then communicate with the second engineer&apos;s manager,
                and the information is eventually relayed to the second engineer.
                Obviously, this can become an extremely wasteful process — costing
                time, money, and creating engineering inefficiencies.
              </p>
            </div>
          </div>

          {/* ── Breaking Barriers ─────────────────── */}
          <div className="mb-20 animate-fade-up">
            <h2 className="mb-6 text-3xl font-bold text-white">
              Breaking Down Engineering Barriers
            </h2>
            <p className="leading-8 text-slate-400">
              Most of the time, this happens because of a lack of experience and
              knowledge of the other engineer&apos;s area of work. Mechatronic Engineering
              overcomes this unfamiliarity and breaks down the barriers by allowing
              people to work in harmony as part of a multidisciplinary engineering team.
            </p>
            <p className="mt-6 leading-8 text-slate-400">
              By bringing different engineering disciplines together, mechatronics helps
              engineers understand how mechanical, electrical, control, and software
              systems interact with one another — resulting in better-designed, more
              efficient products and systems.
            </p>
          </div>

          {/* ── Benefits ──────────────────────────── */}
          <div className="mb-20">
            <h2 className="mb-8 text-3xl font-bold text-white">
              Benefits of Mechatronic Engineering
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <BenefitCard
                icon={<IconClock className="h-5 w-5" />}
                title="Saves Time"
                description="Better communication between disciplines reduces unnecessary delays and improves the engineering process."
              />
              <BenefitCard
                icon={<IconDollar className="h-5 w-5" />}
                title="Saves Money"
                description="Integrated engineering reduces inefficient processes and helps companies develop products more effectively."
              />
              <BenefitCard
                icon={<IconUsers className="h-5 w-5" />}
                title="Better Teamwork"
                description="Engineers work together as a multidisciplinary team, improving collaboration and job satisfaction."
              />
            </div>
          </div>

          {/* ── Integration diagram (SVG) ─────────── */}
          <div className="animate-fade-up">
            <h2 className="mb-8 text-3xl font-bold text-white">
              Mechatronics Integration
            </h2>

            {/* SVG Venn-style diagram */}
            <div className="flex items-center justify-center rounded-3xl border border-cyan-300/15 bg-slate-950/60 p-10 backdrop-blur">
              <svg
                viewBox="0 0 400 340"
                className="w-full max-w-md"
                aria-label="Mechatronics is the intersection of Mechanical, Electrical, Control, and Software Engineering"
              >
                {/* Centre label */}
                <circle cx="200" cy="170" r="52" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.5)" strokeWidth="1.5" />
                <text x="200" y="165" textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="700">MECHATRONICS</text>
                <text x="200" y="181" textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="700">ENGINEERING</text>

                {/* Mechanical */}
                <circle cx="130" cy="110" r="68" fill="rgba(59,130,246,0.07)" stroke="rgba(59,130,246,0.3)" strokeWidth="1" />
                <text x="98" y="68" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Mechanical</text>
                <text x="98" y="82" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Engineering</text>

                {/* Electrical */}
                <circle cx="270" cy="110" r="68" fill="rgba(168,85,247,0.07)" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
                <text x="302" y="68" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Electrical</text>
                <text x="302" y="82" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Engineering</text>

                {/* Control */}
                <circle cx="130" cy="230" r="68" fill="rgba(34,197,94,0.07)" stroke="rgba(34,197,94,0.3)" strokeWidth="1" />
                <text x="88" y="285" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">Control</text>
                <text x="88" y="299" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">Systems</text>

                {/* Software */}
                <circle cx="270" cy="230" r="68" fill="rgba(251,191,36,0.07)" stroke="rgba(251,191,36,0.3)" strokeWidth="1" />
                <text x="312" y="285" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Software</text>
                <text x="312" y="299" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Systems</text>
              </svg>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
