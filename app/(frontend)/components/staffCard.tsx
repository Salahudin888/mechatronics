import Image from "next/image";

type StaffMember = {
  name: string;
  position: string;
  specialization?: string | null;
  email?: string | null;
  phone?: string | null;
  image?: string | null;
};

type StaffCardProps = {
  member: StaffMember;
};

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

export default function StaffCard({ member }: StaffCardProps) {
  const isHead = member.position.toLowerCase().includes("head");

  return (
    <div
      className={`group overflow-hidden rounded-2xl border bg-white/[0.03] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isHead
          ? "border-cyan-300/35 hover:border-cyan-400/60 hover:shadow-cyan-500/15"
          : "border-cyan-300/15 hover:border-cyan-300/30 hover:shadow-cyan-500/8"
      }`}
    >
      {/* Avatar */}
      <div className="relative mx-auto mt-6 h-28 w-28">
        <div className={`absolute -inset-1 rounded-full blur transition duration-500 group-hover:blur-md ${isHead ? "bg-gradient-to-br from-cyan-400/35 to-blue-500/35" : "bg-gradient-to-br from-cyan-400/10 to-blue-500/10"}`} />
        <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-300/20 bg-slate-800">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              sizes="112px"
            />
          ) : (
            <AvatarPlaceholder />
          )}
        </div>
      </div>

      {/* Information */}
      <div className="p-6">
        <h2 className="text-xl font-bold text-white">{member.name}</h2>
        <p className={`mt-1 text-sm font-semibold ${isHead ? "text-cyan-300" : "text-blue-400"}`}>
          {member.position}
        </p>

        <div className="mt-4 rounded-xl border border-cyan-300/10 bg-white/[0.03] px-4 py-3">
          <p className="text-xs text-slate-500">Specialization</p>
          <p className="mt-1 text-sm font-medium text-slate-300">{member.specialization}</p>
        </div>

        {/* Email */}
        <a
          href={`mailto:${member.email}`}
          className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-cyan-400"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400 text-xs">
            ✉
          </span>
          <span className="break-all">{member.email}</span>
        </a>

        {/* Phone */}
        <a
          href={`tel:${member.phone}`}
          className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-cyan-400"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400 text-xs">
            ☎
          </span>
          <span>{member.phone}</span>
        </a>
      </div>
    </div>
  );
}
