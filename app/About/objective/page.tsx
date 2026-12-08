import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Program Objectives",
  description: "Program objectives and educational outcomes of the Mechatronics Engineering program at Wollo University – KIOT.",
};

const SPECIFIC_OBJECTIVES = [
  "Provide graduates with interdisciplinary expertise in mechanical, electrical, electronics, control, and computing systems for designing innovative automated solutions.",
  "Train graduates to identify, analyze, and solve industrial problems using modern engineering practices and tools.",
  "Foster innovation, adaptability, and adoption of emerging technologies to advance industry and society.",
  "Develop teamwork, leadership, and communication skills for effective multidisciplinary collaboration.",
  "Prepare ethically responsible engineers who deliver sustainable solutions to societal challenges.",
  "Build a strong foundation in scientific and engineering principles to support advanced studies, applied research, and lifelong learning.",
];

const PEOS = [
  {
    id: "PEO 1",
    title: "Professional Practice",
    text: "Practice engineering at a professional level in mechatronics-related industries, demonstrating competence in designing, developing, implementing, and maintaining integrated mechanical-electrical-control systems.",
    color: "border-cyan-400/50 bg-cyan-400/5",
    label: "text-cyan-300",
  },
  {
    id: "PEO 2",
    title: "Innovation and Advancement",
    text: "Contribute to technological innovation and engineering advancement through research, product development, entrepreneurship, and continuous improvement in automation, robotics, and intelligent systems.",
    color: "border-blue-400/50 bg-blue-400/5",
    label: "text-blue-300",
  },
  {
    id: "PEO 3",
    title: "Leadership and Collaboration",
    text: "Assume leadership roles in engineering projects and teams, demonstrating effective communication, collaboration, and management skills.",
    color: "border-purple-400/50 bg-purple-400/5",
    label: "text-purple-300",
  },
  {
    id: "PEO 4",
    title: "Ethical and Sustainable Practice",
    text: "Uphold professional ethics, environmental responsibility, and sustainable development principles in engineering practice.",
    color: "border-green-400/50 bg-green-400/5",
    label: "text-green-300",
  },
  {
    id: "PEO 5",
    title: "Lifelong Learning",
    text: "Engage in continuous learning and professional development while staying current with evolving technologies, industry standards, and best practices.",
    color: "border-yellow-400/50 bg-yellow-400/5",
    label: "text-yellow-300",
  },
];

export default function ProgramObjectives() {
  return (
    <main className="min-h-screen bg-[#020817] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-20 top-40 h-96 w-96 rounded-full bg-purple-500/5 blur-[150px]" />
        <div className="absolute right-0 bottom-40 h-96 w-96 rounded-full bg-cyan-600/5 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-cyan-300/10 bg-slate-950/60 px-6 py-20">
        <div className="absolute left-1/2 top-0 h-64 w-80 -translate-x-1/2 rounded-full bg-purple-400/10 blur-[80px]" />
        <div className="wide-container-6xl relative mx-auto max-w-6xl text-center">
          <p className="section-label animate-fade-up" style={{ color: "#a855f7" }}>
            Mechatronics Engineering
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl animate-fade-up delay-100">
            Program <span className="gradient-text">Objectives</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-400 animate-fade-up delay-200">
            The goals and professional outcomes that guide the Mechatronics Engineering program.
          </p>
        </div>
      </section>

      <div className="wide-container-6xl mx-auto max-w-6xl space-y-10 px-6 py-16 2xl:space-y-12 2xl:py-20">

        {/* ── General Objective ─────────────────── */}
        <section className="rounded-3xl border border-purple-300/20 bg-gradient-to-br from-slate-900 to-purple-950/40 p-8 animate-fade-up md:p-12">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-300/20 bg-purple-400/10 text-3xl">
            🎓
          </div>
          <h2 className="mb-5 text-3xl font-bold text-white">General Objective</h2>
          <p className="max-w-4xl leading-8 text-slate-300">
            The overall objective of the Mechatronics Engineering undergraduate
            program is to produce practice-oriented, competitive Mechatronics
            Engineers with advanced knowledge and hands-on skills, capable of
            integrating theory with application to meet industry and societal needs.
          </p>
        </section>

        {/* ── Specific Objectives ───────────────── */}
        <section className="rounded-3xl border border-cyan-300/15 bg-white/[0.03] p-8 backdrop-blur animate-fade-up md:p-12">
          <h2 className="mb-8 text-3xl font-bold text-white">Specific Objectives</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {SPECIFIC_OBJECTIVES.map((objective, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-cyan-300/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.06]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/10 font-bold text-cyan-300 transition group-hover:bg-cyan-400/20">
                  {index + 1}
                </div>
                <p className="text-sm leading-7 text-slate-400">{objective}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PEOs ──────────────────────────────── */}
        <section className="rounded-3xl border border-cyan-300/15 bg-white/[0.03] p-8 backdrop-blur animate-fade-up md:p-12">
          <div className="mb-10">
            <p className="section-label" style={{ color: "#a855f7" }}>After Graduation</p>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Program Educational Objectives
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-400">
              Within 3–5 years of graduation, Mechatronics Engineering graduates
              are expected to achieve the following objectives.
            </p>
          </div>

          <div className="space-y-5">
            {PEOS.map((peo) => (
              <div
                key={peo.id}
                className={`rounded-2xl border-l-4 p-6 transition hover:-translate-y-0.5 ${peo.color}`}
              >
                <div className="flex items-start gap-4">
                  <span className={`shrink-0 rounded-lg border border-current/20 bg-current/10 px-2.5 py-1 text-xs font-bold ${peo.label}`}>
                    {peo.id}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{peo.title}</h3>
                    <p className="mt-2 leading-7 text-slate-400">{peo.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
