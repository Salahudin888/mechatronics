// Connect to Payload CMS to retrieve staff profiles
import config from "@payload-config";
import { getPayload } from "payload";
import type { Metadata } from "next";

export const dynamic = 'force-dynamic';


// Define the structure of a staff profile returned by Payload
type StaffMember = {
  id: number;
  name: string;
  position: string;
  specialization?: string | null;
  email?: string | null;
  phone?: string | null;
};
export const metadata: Metadata = {
  title: "Staff",
  description:
    "Meet the academic and technical staff of the Mechatronics Engineering Department at Wollo University – KIOT.",
};

/* ─── Staff avatar ─────────────────────────────────────── */
function AvatarPlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-800 text-slate-300">
      <svg viewBox="0 0 24 24" fill="none" className="h-14 w-14" aria-hidden="true">
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ─── Staff Card ─────────────────────────────────── */
function StaffCard({ member }: { member: StaffMember }) {
  const isPositionHead = member.position.toLowerCase().includes("head");

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border bg-white/[0.03] backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl animate-fade-up ${
        isPositionHead
          ? "border-cyan-300/40 hover:border-cyan-400/60 hover:shadow-cyan-500/15"
          : "border-cyan-300/15 hover:border-cyan-300/35 hover:shadow-cyan-500/10"
      }`}
    >
      {/* Top glow for head */}
      {isPositionHead && (
        <div className="absolute -top-6 left-1/2 h-12 w-24 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-xl" />
      )}

      {/* Card body */}
      <div className="relative p-6">
        {/* Avatar */}
        <div className="relative mx-auto h-28 w-28">
          {/* Glow ring */}
          <div className={`absolute -inset-1 rounded-full blur-sm transition duration-500 group-hover:blur-md ${isPositionHead ? "bg-gradient-to-br from-cyan-400/40 to-blue-500/40" : "bg-gradient-to-br from-cyan-400/15 to-blue-500/15"}`} />
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-300/20">
            <AvatarPlaceholder />
          </div>
          {/* Online indicator for head */}
          {isPositionHead && (
            <span className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full border-2 border-[#020817] bg-green-400 shadow-sm shadow-green-400/50" />
          )}
        </div>

        {/* Info */}
        <div className="mt-5 text-center">
          <h2 className="text-lg font-bold text-white">{member.name}</h2>
          <p className={`mt-1 text-sm font-semibold ${isPositionHead ? "text-cyan-300" : "text-blue-400"}`}>
            {member.position}
          </p>
        </div>

        {/* Specialization */}
        <div className="mt-4 rounded-xl border border-cyan-300/10 bg-white/[0.03] px-4 py-3 text-center">
          <p className="text-xs text-slate-500">Specialization</p>
          <p className="mt-1 text-sm font-medium text-slate-300">{member.specialization}</p>
        </div>

        {/* Contact */}
        <div className="mt-4 space-y-2">
          <a
            href={`mailto:${member.email}`}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-cyan-400"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400 text-xs">✉</span>
            <span className="truncate">{member.email}</span>
          </a>
          <a
            href={`tel:${member.phone}`}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-cyan-400"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400 text-xs">☎</span>
            <span>{member.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

// Fetch staff profiles directly from Payload CMS
export default async function StaffPage() {
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "staff",
    limit: 100,
    sort: "name",
  });

  const staff = result.docs as StaffMember[];

  const head = staff.filter((m) => m.position.toLowerCase().includes("head"));
  const lecturers = staff.filter((m) => m.position.toLowerCase().includes("lecturer"));
  const assistants = staff.filter((m) => m.position.toLowerCase().includes("assistant") || m.position.toLowerCase().includes("technical"));

  return (
    <main className="min-h-screen bg-[#020817] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-blue-600/5 blur-[150px]" />
        <div className="absolute -left-20 bottom-20 h-96 w-96 rounded-full bg-cyan-500/5 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-cyan-300/10 bg-slate-950/60">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-500/8 blur-3xl" />
        <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-label animate-fade-up">Mechatronics Department</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl animate-fade-up delay-100">
              Our Academic <span className="gradient-text">Staff</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-400 animate-fade-up delay-200">
              Meet the dedicated academic and technical professionals who guide,
              teach, and inspire the next generation of Mechatronics engineers at Wollo University.
            </p>
          </div>
        </div>
      </section>

      {/* ══ STAFF GRID ════════════════════════════ */}
      <section className="wide-container-7xl mx-auto max-w-7xl px-6 py-16 lg:px-8 2xl:py-20">

        {/* Head of Department */}
        {head.length > 0 && (
          <div className="mb-14">
            <div className="mb-8 text-center">
              <p className="section-label">Leadership</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Head of Department</h2>
            </div>
            <div className="mx-auto max-w-xs">
              {head.map((m) => <StaffCard key={m.id} member={m} />)}
            </div>
          </div>
        )}

        {/* Lecturers */}
        {lecturers.length > 0 && (
          <div className="mb-14">
            <div className="mb-8 text-center">
              <p className="section-label" style={{ color: "#3b82f6" }}>Academic Staff</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Lecturers</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
              {lecturers.map((m) => <StaffCard key={m.id} member={m} />)}
            </div>
          </div>
        )}

        {/* Technical Assistants */}
        {assistants.length > 0 && (
          <div>
            <div className="mb-8 text-center">
              <p className="section-label" style={{ color: "#a855f7" }}>Support Staff</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Technical Assistants</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
              {assistants.map((m) => <StaffCard key={m.id} member={m} />)}
            </div>
          </div>
        )}
      </section>

    </main>
  );
}
