import Link from "next/link";

/* ─── SVG Icons ─────────────────────────────────────── */
function IconMail({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z"/><polyline points="22,6 12,13 2,6"/></svg>;
}
function IconPhone({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>;
}
function IconPin({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function IconTelegram({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.94 8.19-1.97 9.28c-.14.64-.52.8-1.06.5l-2.93-2.16-1.41 1.36c-.16.16-.29.29-.58.29l.21-2.97 5.3-4.79c.23-.21-.05-.32-.35-.11L7.19 14.4l-2.86-.9c-.62-.19-.63-.62.13-.92l11.17-4.31c.52-.19.97.13.81.92z"/></svg>;
}
function IconLinkedIn({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
}
function IconYoutube({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
}
function IconTiktok({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>;
}
function IconGear({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06-.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>;
}
function IconArrowUp({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>;
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/About" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/project" },
  { label: "Staff", href: "/staff" },
  { label: "Contact", href: "/contact" },
];

const AREAS = ["Robotics", "Electronics", "Mechanical Systems", "Programming", "Automation", "Control Systems"];

const SOCIALS = [
  { icon: IconYoutube, label: "YouTube", href: "https://youtube.com/", color: "hover:text-red-400" },
  { icon: IconTelegram, label: "Telegram", href: "https://t.me/MECHATRONICS_ALUMINI", color: "hover:text-sky-400" },
  { icon: IconLinkedIn, label: "LinkedIn", href: "https://www.linkedin.com/company/mechatronics-engineering-wollo-university-kiot/", color: "hover:text-blue-400" },
  { icon: IconTiktok, label: "TikTok", href: "https://www.tiktok.com/@mechatronic_eng_wu_kiot", color: "hover:text-pink-400" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-cyan-300/10 bg-slate-950 text-slate-400">

      {/* Top glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[80px]" />

      <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-14 2xl:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* ─── Brand column ──────────────────────── */}
          <div className="lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10">
                <IconGear className="h-5 w-5 text-cyan-400" />
              </div>
              <div className="leading-none">
                <span className="block text-sm font-bold tracking-tight text-white">MECHATRONICS</span>
                <span className="block text-[10px] text-slate-500">Wollo University · KIOT</span>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-7">
              Building the future through robotics, electronics, mechanical systems,
              programming, and automation.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/5 text-slate-400 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ─── Quick Links ───────────────────────── */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition duration-150 hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Areas ─────────────────────────────── */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Engineering Areas
            </h3>
            <ul className="space-y-3 text-sm">
              {AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-cyan-400" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Contact ───────────────────────────── */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="mailto:mechatronics@wku.edu.et" className="flex items-start gap-3 transition hover:text-cyan-400">
                  <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  mechatronics@wku.edu.et
                </a>
              </li>
              <li>
                <a href="tel:+2519XXXXXXXX" className="flex items-start gap-3 transition hover:text-cyan-400">
                  <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  +251 9XX XXX XXX
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                Kombolcha, Amhara, Ethiopia
              </li>
            </ul>
          </div>
        </div>

        {/* ─── Bottom bar ───────────────────────────── */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 sm:flex-row">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Mechatronics Department · Wollo University · KIOT. All rights reserved.
          </p>
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:text-cyan-400"
            aria-label="Back to top"
          >
            <IconArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
