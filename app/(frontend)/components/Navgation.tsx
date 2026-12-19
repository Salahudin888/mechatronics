"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/* ─── Nav link definitions ─────────────────────────────── */
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/project" },
  { label: "contact", href: "/contact" },
  { label: "News", href: "/news" },
];

const ABOUT_LINKS = [
  { label: "About Mechatronics", href: "/About" },
  { label: "About the Program", href: "/About/program" },
  { label: "Program Objectives", href: "/About/objective" },
];

/* ─── SVG Icons ─────────────────────────────────────────── */
function GearIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-cyan-400"
      aria-hidden="true"
    >
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const aboutCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelAboutClose = () => {
    if (aboutCloseTimer.current) {
      clearTimeout(aboutCloseTimer.current);
      aboutCloseTimer.current = null;
    }
  };

  const scheduleAboutClose = () => {
    cancelAboutClose();
    aboutCloseTimer.current = setTimeout(() => setAboutOpen(false), 250);
  };

  /* Scroll-aware background */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close dropdown on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false);
    setAboutOpen(false);
    setMobileAboutOpen(false);
  }, [pathname]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAboutOpen(false);
        setMobileAboutOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  /* Active link helper */
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isAboutActive = pathname.startsWith("/About");

  return (
    <nav
      aria-label="Main navigation"
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/70 bg-white/90 shadow-md shadow-slate-950/10 backdrop-blur-xl"
          : "border-white/5 bg-[#020817]/80 backdrop-blur-md"
      }`}
    >
      <div className={`wide-site-nav mx-auto flex w-full max-w-screen-2xl items-center justify-between gap-4 px-4 transition-[padding] duration-300 sm:px-6 lg:px-8 ${scrolled ? "py-2" : "py-3"}`}>

        {/* ─── Logo ───────────────────────────────────────── */}
        <Link href="/" className="group flex min-w-0 items-center gap-2.5" aria-label="Mechatronics Engineering, Wollo University home">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 transition duration-300 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/15">
            <GearIcon />
          </div>
          <div className="leading-none">
            <span className={`block text-sm font-bold tracking-tight transition-colors duration-300 ${scrolled ? "text-slate-900" : "text-white"}`}>
              MECHATRONICS
            </span>
            <span className={`block text-[10px] font-normal transition-colors duration-300 ${scrolled ? "text-slate-600" : "text-slate-400"}`}>
              Kiot · Wollo University
            </span>
          </div>
        </Link>

        {/* ─── Desktop Nav ────────────────────────────────── */}
        <ul className="hidden items-center gap-0.5 xl:flex 2xl:flex-1 2xl:justify-center 2xl:gap-2">

          {/* Home */}
          {NAV_LINKS.slice(0, 1).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition duration-200 ${
                  isActive(link.href)
                    ? `bg-cyan-400/10 ${scrolled ? "text-cyan-700" : "text-cyan-300"}`
                    : `${scrolled ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950" : "text-slate-300 hover:bg-white/5 hover:text-white"}`
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* About dropdown */}
          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => { cancelAboutClose(); setAboutOpen(true); }}
            onMouseLeave={scheduleAboutClose}
          >
            <button
              type="button"
              onClick={() => setAboutOpen((p) => !p)}
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition duration-200 ${
                isAboutActive
                  ? `bg-cyan-400/10 ${scrolled ? "text-cyan-700" : "text-cyan-300"}`
                  : `${scrolled ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950" : "text-slate-300 hover:bg-white/5 hover:text-white"}`
              }`}
              aria-haspopup="true"
              aria-expanded={aboutOpen}
              aria-controls="desktop-about-menu"
            >
              About
              <ChevronDown open={aboutOpen} />
            </button>

            {/* Dropdown panel */}
            <div
              id="desktop-about-menu"
              onMouseEnter={cancelAboutClose}
              onMouseLeave={scheduleAboutClose}
              className={`absolute left-0 top-full z-[100] mt-2 w-56 transition-all duration-200 ${
                aboutOpen
                  ? "pointer-events-auto visible translate-y-0 opacity-100"
                  : "pointer-events-none invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className={`overflow-hidden rounded-xl border p-1.5 shadow-2xl backdrop-blur-xl ${scrolled ? "border-slate-200 bg-white/95" : "border-white/10 bg-slate-900/95"}`}>
                {ABOUT_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-lg px-4 py-2.5 text-sm transition duration-150 ${
                      pathname === link.href
                        ? `bg-cyan-400/15 ${scrolled ? "text-cyan-700" : "text-cyan-300"}`
                        : `${scrolled ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950" : "text-slate-300 hover:bg-white/5 hover:text-white"}`
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </li>

          {/* Rest of nav links */}
          {NAV_LINKS.slice(1).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition duration-200 ${
                  isActive(link.href)
                    ? `bg-cyan-400/10 ${scrolled ? "text-cyan-700" : "text-cyan-300"}`
                    : `${scrolled ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950" : "text-slate-300 hover:bg-white/5 hover:text-white"}`
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ─── Desktop CTA ────────────────────────────────── */}
        

        {/* ─── Mobile Hamburger ───────────────────────────── */}
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition duration-200 active:scale-95 focus-visible:outline-offset-2 xl:hidden ${scrolled ? "border-slate-300 text-slate-800 hover:bg-slate-100 active:bg-slate-200" : "border-white/15 text-slate-100 hover:bg-white/10 active:bg-white/15"}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* ─── Mobile Menu ────────────────────────────────────── */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`overflow-y-auto border-t border-white/5 bg-[#020817]/98 transition-all duration-300 xl:hidden ${
          mobileOpen ? "visible max-h-[min(80vh,42rem)] opacity-100" : "invisible pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-1 px-4 py-4 sm:px-6 lg:px-8">

          {/* Mobile Home */}
          <Link
            href="/"
            className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
              pathname === "/" ? "bg-cyan-400/10 text-cyan-300" : "text-slate-200 hover:bg-white/5 hover:text-white"
            }`}
          >
            Home
          </Link>

          {/* Mobile About accordion */}
          <div>
            <div className="flex items-center">
              <Link
                href="/About"
                className={`flex-1 rounded-l-lg px-4 py-3 text-sm font-medium transition ${
                  isAboutActive ? "text-cyan-300" : "text-slate-200 hover:text-white"
                }`}
              >
                About
              </Link>
              <button
                type="button"
                onClick={() => setMobileAboutOpen((p) => !p)}
                className="rounded-r-lg px-4 py-3 text-slate-400 transition hover:text-white"
                aria-label="Toggle About submenu"
                aria-expanded={mobileAboutOpen}
              >
                <ChevronDown open={mobileAboutOpen} />
              </button>
            </div>

            {mobileAboutOpen && (
              <div id="mobile-about-menu" className="ml-4 mt-1 space-y-1 border-l border-cyan-300/20 pl-4">
                {ABOUT_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-lg px-3 py-2.5 text-sm transition ${
                      pathname === link.href ? "text-cyan-300" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Rest of mobile links */}
          {NAV_LINKS.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive(link.href) ? "bg-cyan-400/10 text-cyan-300" : "text-slate-200 hover:bg-white/5 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}

         
        </div>
      </div>
    </nav>
  );
}



