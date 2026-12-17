import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Program",
  description: "Learn about the Mechatronics Engineering program at Wollo University — a practice-oriented program combining mechanical, electrical, electronics, control, and computing systems.",
};

const AREAS = [
  "Mechanical Engineering",
  "Electrical & Electronics",
  "Control Systems",
  "Computer Programming",
  "Automation",
  "Robotics",
  "Embedded Systems",
  "Artificial Intelligence",
  "Industrial Systems",
];

export default function AboutProgram() {
  return (
    <main className="min-h-screen bg-[#020817] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-20 top-40 h-96 w-96 rounded-full bg-cyan-500/5 blur-[150px]" />
        <div className="absolute right-0 bottom-40 h-96 w-96 rounded-full bg-blue-600/5 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-cyan-300/10 bg-slate-950/60 px-6 py-20">
        <div className="absolute left-1/2 top-0 h-64 w-80 -translate-x-1/2 rounded-full bg-cyan-400/12 blur-[80px]" />
        <div className="wide-container-6xl relative mx-auto max-w-6xl text-center">
          <p className="section-label animate-fade-up">Mechatronics Engineering</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl animate-fade-up delay-100">
            About the <span className="gradient-text">Program</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-400 animate-fade-up delay-200">
            A practice-oriented engineering program combining mechanical, electrical,
            electronics, control, and computing systems.
          </p>
        </div>
      </section>

      <div className="wide-container-6xl mx-auto max-w-6xl space-y-10 px-6 py-16 2xl:space-y-12 2xl:py-20">

        {/* ── Main Description ──────────────────── */}
        <section className="rounded-3xl border border-cyan-300/15 bg-white/[0.03] p-8 backdrop-blur animate-fade-up md:p-12">
          <h2 className="mb-5 text-3xl font-bold text-white">
            Mechatronics Engineering
          </h2>
          <p className="leading-8 text-slate-400">
            The Mechatronics Engineering program is designed to produce
            practice-oriented and competitive engineers with advanced knowledge
            and hands-on skills. The program integrates engineering theory with
            practical applications to address industrial and societal needs.
          </p>
          <p className="mt-5 leading-8 text-slate-400">
            Students develop interdisciplinary expertise in mechanical, electrical,
            electronics, control, and computing systems, enabling them to design
            and develop innovative automated solutions.
          </p>
        </section>

        {/* ── Vision & Mission ──────────────────── */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Vision */}
          <section className="rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 to-blue-950/50 p-8 animate-fade-up">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-2xl">
              🎯
            </div>
            <h2 className="mb-4 text-2xl font-bold text-white">Vision</h2>
            <p className="leading-8 text-slate-300">
              To be a center of excellence producing practice-oriented Mechatronics
              Engineers who drive innovation, industry transformation, and sustainable
              development through quality, application-focused education.
            </p>
          </section>

          {/* Mission */}
          <section className="rounded-3xl border border-blue-300/15 bg-gradient-to-br from-slate-900 to-indigo-950/50 p-8 animate-fade-up delay-100">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-2xl">
              🚀
            </div>
            <h2 className="mb-4 text-2xl font-bold text-white">Mission</h2>
            <ul className="space-y-3 text-slate-300">
              {[
                "Deliver integrated, practice-oriented education bridging theory and industrial application.",
                "Equip students with interdisciplinary expertise in mechanical, electrical, electronic, and computing systems.",
                "Foster innovation, entrepreneurship, teamwork, and lifelong learning.",
                "Prepare ethically responsible engineers contributing to industrial growth and sustainability.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6">
                  <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-cyan-400/15 text-center text-xs leading-5 text-cyan-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ── Areas of Study ────────────────────── */}
        <section className="rounded-3xl border border-cyan-300/15 bg-white/[0.03] p-8 backdrop-blur animate-fade-up md:p-12">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Areas of Study</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
            The program brings together several engineering disciplines to develop
            modern automated and intelligent systems.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((area) => (
              <div
                key={area}
                className="group flex items-center gap-3 rounded-2xl border border-cyan-300/10 bg-white/[0.03] px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.06]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 group-hover:shadow-sm group-hover:shadow-cyan-400/50" />
                <span className="font-semibold text-slate-200">{area}</span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
