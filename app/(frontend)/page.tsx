import Link from "next/link";
import Chatbot from "./components/Chatbot";
import ScrollRevealObserver from "./components/ScrollRevealObserver";

/* ─── SVG Icon Components ─────────────────────────── */
function IconGear({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06-.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function IconRobot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
      <path d="M12 7v4" />
      <path d="M8 15h.01M12 15h.01M16 15h.01" />
      <path d="M6 11V7a6 6 0 0 1 12 0v4" />
    </svg>
  );
}

function IconBolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function IconBulb({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="9" y1="18" x2="15" y2="18" />
      <line x1="10" y1="22" x2="14" y2="22" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  );
}

function IconCode({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function IconArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/* ─── Reusable AreaCard ───────────────────────────── */
function AreaCard({
  icon,
  title,
  text,
  color = "cyan",
  delay = "",
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  color?: "cyan" | "blue" | "purple" | "green";
  delay?: string;
}) {
  const colorMap = {
    cyan:   { ring: "border-cyan-300/20 bg-cyan-400/10",   glow: "group-hover:border-cyan-400/60 group-hover:shadow-cyan-500/10", icon: "text-cyan-400" },
    blue:   { ring: "border-blue-300/20 bg-blue-400/10",   glow: "group-hover:border-blue-400/60 group-hover:shadow-blue-500/10", icon: "text-blue-400" },
    purple: { ring: "border-purple-300/20 bg-purple-400/10", glow: "group-hover:border-purple-400/60 group-hover:shadow-purple-500/10", icon: "text-purple-400" },
    green:  { ring: "border-green-300/20 bg-green-400/10",  glow: "group-hover:border-green-400/60 group-hover:shadow-green-500/10", icon: "text-green-400" },
  };
  const c = colorMap[color];

  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 ${c.glow} hover:shadow-xl animate-fade-up ${delay}`}>
      <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-cyan-400/5 blur-2xl transition group-hover:bg-cyan-400/10" />
      <div className="relative">
        <div className={`flex h-13 w-13 items-center justify-center rounded-2xl border p-3 transition duration-300 group-hover:scale-110 ${c.ring} ${c.icon}`}>
          {icon}
        </div>
        <h3 className="mt-6 text-lg font-bold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
      </div>
    </div>
  );
}

/* ─── Reusable ProjectCard ────────────────────────── */
function ProjectCard({
  icon,
  title,
  category,
  description,
  delay = "",
}: {
  icon: React.ReactNode;
  title: string;
  category: string;
  description: string;
  delay?: string;
}) {
  return (
    <div className={`group overflow-hidden rounded-2xl border border-cyan-300/15 bg-white/[0.03] shadow-xl backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-cyan-500/10 animate-fade-up ${delay}`}>
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-900/40 via-blue-900/40 to-purple-900/40">
        <div className="absolute h-36 w-36 rounded-full border border-cyan-300/10 animate-spin-slow" />
        <div className="absolute h-24 w-24 rounded-full border border-blue-300/10" style={{ animationDirection: "reverse", animation: "spin-slow 12s linear infinite reverse" }} />
        <div className="relative text-cyan-400 transition duration-300 group-hover:scale-125">
          <div className="h-14 w-14">
            {icon}
          </div>
        </div>
      </div>
      <div className="p-6">
        <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
          {category}
        </span>
        <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
      </div>
    </div>
  );
}

/* ─── Stat Card ───────────────────────────────────── */
function StatCard({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className={`group rounded-2xl border bg-white/[0.05] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] ${color}`}>
      <p className="text-2xl font-extrabold text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{label}</p>
    </div>
  );
}

/* ─── Application Area Item ───────────────────────── */
function AppArea({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="group rounded-2xl border border-cyan-300/10 bg-white/[0.03] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.06]">
      <div className="text-cyan-400 transition duration-300 group-hover:scale-110 h-7 w-7">
        {icon}
      </div>
      <h3 className="mt-4 font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

/* ─── Application area icons ─────────────────────── */
function IconFactory({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>;
}
function IconLeaf({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>;
}
function IconCar({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-2"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/></svg>;
}
function IconChip({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 1v2M15 1v2M9 21v2M15 21v2M1 9h2M1 15h2M21 9h2M21 15h2"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>;
}
function IconWrench({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>;
}
function IconFlask({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M9 3h6M9 3v8l-3.5 6.5A2 2 0 0 0 7.24 20h9.52a2 2 0 0 0 1.74-2.98L15 11V3M9 3H6M15 3h3"/></svg>;
}
function IconSatellite({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M13 7 9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4 6-6-4-4Z"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/></svg>;
}


/* ═══════════════════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════════════════ */
export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020817] text-white">
      <ScrollRevealObserver />
      


      {/* ── Global Background ──────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/8 blur-[150px]" />
        <div className="absolute right-[-150px] top-[30%] h-[600px] w-[600px] rounded-full bg-blue-600/8 blur-[160px]" />
        <div className="absolute bottom-[-200px] left-[30%] h-[500px] w-[500px] rounded-full bg-purple-600/8 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-[0.4]" />
      </div>

      {/* ══════════════════════════════════════════════════
          HERO
         ══════════════════════════════════════════════════ */}
      <section className="relative isolate min-h-[70vh] overflow-hidden bg-slate-950">
        <video
          src="/videos/Ai.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="pointer-events-none absolute inset-0 bg-slate-950/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/45 via-slate-950/25 to-slate-950/10" />
        <div className="absolute left-1/2 top-0 -z-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[120px]" />

        <div className="wide-container-7xl relative z-10 mx-auto max-w-7xl px-6 py-16 lg:py-28">

          {/* LEFT — text */}
          <div className="animate-fade-up">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/8 px-4 py-2 text-sm text-cyan-200 shadow-lg shadow-cyan-500/10 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
              Department of Mechatronics Engineering
            </div>

            {/* Headline */}
        <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight [text-shadow:0_2px_16px_rgba(2,6,23,0.8)] md:text-6xl">
  <span
    className="block animate-fade-up"
    style={{
      animation: "slide-in-left 1.5s ease-out both",
    }}
  >
    Engineering the
  </span>

  <span
    className="gradient-text block"
    style={{
      animation: "slide-in-left 1.5s ease-out 0.6s both",
    }}
  >
    Intelligent Future.
  </span>
</h1>

            {/* Body */}
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 [text-shadow:0_1px_10px_rgba(2,6,23,0.85)]">
              Mechatronics Engineering unites mechanical engineering, electronics,
              programming, robotics, automation, and control systems to create
              intelligent machines at{" "}
              <span className="font-medium text-slate-300">Wollo University</span>.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/About" className="btn-primary">
                Explore Department
                <IconArrow className="h-4 w-4" />
              </Link>
              <Link href="/project" className="btn-ghost">
                View Student Projects
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid max-w-sm grid-cols-3 gap-4">
              <StatCard value="4+" label="Engineering Areas" color="border-cyan-300/20 hover:border-cyan-400/40" />
              <StatCard value="20+" label="Technologies" color="border-blue-300/20 hover:border-blue-400/40" />
              <StatCard value="∞" label="Possibilities" color="border-purple-300/20 hover:border-purple-400/40" />
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          ABOUT INTRO
         ══════════════════════════════════════════════════ */}
      <section className="home-scroll-fade-up relative overflow-hidden border-y border-cyan-300/8 bg-slate-950/50">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />
        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-blue-500/8 blur-[100px]" />

        <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-20 2xl:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="section-label animate-fade-up">About Mechatronics</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl animate-fade-up delay-100">
              Where Engineering Meets Intelligence
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-400 md:text-lg animate-fade-up delay-200">
              Mechatronics Engineering is an interdisciplinary field combining mechanical
              engineering, electronics, programming, control systems, robotics, and automation —
              creating modern systems that sense, process, decide, and act.
            </p>
          </div>

          {/* Three pillars */}
          <div className="mt-12 grid gap-6 md:grid-cols-3 2xl:gap-8">
            <AreaCard
              icon={<IconGear className="h-6 w-6" />}
              title="Practical Engineering"
              text="Students develop real skills combining mechanical, electrical, electronic, and software technologies — building, testing, and improving engineering systems."
              color="cyan"
              delay="delay-100"
            />
            <AreaCard
              icon={<IconRobot className="h-6 w-6" />}
              title="Intelligent Systems"
              text="Explore robotics, automation, embedded systems, sensors, and control technologies that work together to monitor, respond, and perform tasks automatically."
              color="blue"
              delay="delay-200"
            />
            <AreaCard
              icon={<IconBulb className="h-6 w-6" />}
              title="Innovation & Creativity"
              text="Through projects and experimentation, students transform engineering ideas into practical solutions for real-world challenges."
              color="purple"
              delay="delay-300"
            />
          </div>

          {/* Two-column highlight box */}
          <div className="mt-12 rounded-3xl border border-cyan-300/10 bg-slate-950/50 p-8 backdrop-blur-md md:p-10 2xl:p-12 animate-fade-up delay-400">
            <div className="grid gap-8 md:grid-cols-2 2xl:gap-12">
              <div>
                <p className="section-label">From Theory to Practice</p>
                <h3 className="mt-3 text-2xl font-bold text-white">Learn. Design. Build. Test.</h3>
                <p className="mt-4 leading-8 text-slate-400">
                  Mechatronics education goes beyond classroom theory. Students apply principles
                  through labs, programming exercises, simulations, and project development.
                </p>
              </div>
              <div>
                <p className="section-label" style={{ color: "#3b82f6" }}>Real-World Applications</p>
                <h3 className="mt-3 text-2xl font-bold text-white">Engineering for Modern Technology</h3>
                <p className="mt-4 leading-8 text-slate-400">
                  Robotics, manufacturing, industrial automation, embedded systems, smart
                  machines, agricultural technology, automotive systems — mechatronics powers them all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CORE AREAS
         ══════════════════════════════════════════════════ */}
      <section className="home-scroll-fade-up relative border-y border-cyan-300/8 bg-[#020817]">
        <div className="absolute left-1/3 top-20 h-72 w-72 rounded-full bg-cyan-500/8 blur-[120px]" />
        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-500/8 blur-[120px]" />

        <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-20 2xl:py-24">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <p className="section-label">What We Study</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Core Areas of Mechatronics
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-400 md:text-lg">
              Interconnected engineering areas that equip students to understand and develop
              modern automated and intelligent systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 2xl:gap-8">
            <AreaCard
              icon={<IconGear className="h-6 w-6" />}
              title="Mechanical Systems"
              text="Engineering mechanics, machine design, CAD, manufacturing, materials, mechanisms, motors — designing reliable physical systems."
              color="cyan"
              delay="delay-100"
            />
            <AreaCard
              icon={<IconBolt className="h-6 w-6" />}
              title="Electronics"
              text="Electrical circuits, analog & digital electronics, sensors, microcontrollers, embedded systems, and signal processing."
              color="blue"
              delay="delay-200"
            />
            <AreaCard
              icon={<IconRobot className="h-6 w-6" />}
              title="Robotics & Automation"
              text="Industrial automation, PLCs, sensors, actuators, control systems — making processes faster, safer, and more efficient."
              color="purple"
              delay="delay-300"
            />
            <AreaCard
              icon={<IconCode className="h-6 w-6" />}
              title="Programming"
              text="Python, C/C++, MATLAB, algorithms, embedded programming — enabling control, data processing, and engineering applications."
              color="green"
              delay="delay-400"
            />
          </div>

          <div className="mt-12 text-center animate-fade-up delay-500">
            <p className="mx-auto max-w-4xl leading-8 text-slate-500">
              Together these areas equip students to connect hardware and software —
              from mechanical structures and electronic circuits to sensors, controllers, programs, and automated processes.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          STUDENT PROJECTS
         ══════════════════════════════════════════════════ */}
      <section className="wide-container-7xl home-scroll-fade-up relative mx-auto max-w-7xl px-6 py-20 2xl:py-24">
        <div className="absolute left-1/2 top-20 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/8 blur-[140px]" />

        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label">Innovation</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Student Projects</h2>
          <p className="mt-4 leading-7 text-slate-400">
            Students combine programming, electronics, mechanical design, sensors, automation,
            robotics, and control techniques to address real engineering challenges.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 2xl:gap-8">
          <ProjectCard
            icon={<IconRobot className="h-14 w-14" />}
            title="Smart Robot"
            category="Robotics"
            description="An autonomous robotic system combining sensors, programming, mechanical components, and control techniques for intelligent movement."
            delay="delay-100"
          />
          <ProjectCard
            icon={<IconGear className="h-14 w-14" />}
            title="Industrial Automation"
            category="Automation"
            description="PLCs, sensors, actuators, and control systems integrated to automate industrial processes with improved accuracy and efficiency."
            delay="delay-200"
          />
          <ProjectCard
            icon={<IconChip className="h-14 w-14" />}
            title="IoT Monitoring System"
            category="Embedded Systems"
            description="A smart monitoring system using sensors, embedded technology, and communication methods to collect real-time engineering data."
            delay="delay-300"
          />
        </div>

        <div className="mt-10 text-center">
          <Link href="/project" className="btn-ghost inline-flex">
            View All Projects <IconArrow className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          APPLICATION AREAS
         ══════════════════════════════════════════════════ */}
      <section className="home-scroll-fade-up relative border-y border-cyan-300/8 bg-slate-950/40">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.015] via-transparent to-purple-500/[0.02]" />
        <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-20 2xl:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">Where Mechatronics Is Used</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Engineering Beyond the Classroom
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              The combination of mechanical systems, electronics, programming, automation, and
              control makes Mechatronics powerful across countless modern fields.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-6">
            <AppArea icon={<IconRobot className="h-7 w-7" />} title="Robotics" text="Design and control of robotic and autonomous systems." />
            <AppArea icon={<IconFactory className="h-7 w-7" />} title="Manufacturing" text="Automation and intelligent production systems." />
            <AppArea icon={<IconGear className="h-7 w-7" />} title="Smart Machines" text="Machines combining sensors, controllers, and software." />
            <AppArea icon={<IconLeaf className="h-7 w-7" />} title="Agricultural Technology" text="Engineering solutions for modern agriculture." />
            <AppArea icon={<IconCar className="h-7 w-7" />} title="Automotive Systems" text="Electronic and automated vehicle technologies." />
            <AppArea icon={<IconChip className="h-7 w-7" />} title="Embedded Systems" text="Hardware and software working together in smart devices." />
            <AppArea icon={<IconWrench className="h-7 w-7" />} title="Industrial Control" text="Control systems for industrial processes and equipment." />
            <AppArea icon={<IconFlask className="h-7 w-7" />} title="Research & Innovation" text="Development of new engineering technologies and solutions." />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CTA BANNER
         ══════════════════════════════════════════════════ */}
      <section className="home-scroll-fade-up px-6 py-20">
        <div className="wide-container-7xl relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-300/25 bg-gradient-to-r from-cyan-600/25 via-blue-600/25 to-purple-600/25 p-10 shadow-2xl shadow-blue-500/10 md:p-16 2xl:p-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/15 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-500/15 blur-[100px]" />
          {/* Scan line */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div className="animate-scan absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          </div>

          <div className="relative max-w-3xl">
            <p className="section-label" style={{ color: "rgba(103,232,249,0.9)" }}>Start Your Journey</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
              Build. Automate. Innovate.
            </h2>
            <p className="mt-5 leading-8 text-slate-200">
              Mechatronics is where mechanical engineering, electronics, programming,
              robotics, and automation converge. Develop practical skills, build
              innovative projects, and become part of the next generation of engineers.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/About" className="btn-primary">
                Join Mechatronics <IconArrow className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Contact the Department
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
