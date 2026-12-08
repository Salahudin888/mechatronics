"use client";

import Link from "next/link";
import { useState } from "react";
import type { Metadata } from "next";

/* ─── SVG Icons ──────────────────────────────────── */
function IconPin({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function IconPhone({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>;
}
function IconMail({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z"/><polyline points="22,6 12,13 2,6"/></svg>;
}
function IconClock({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
}
function IconSend({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
}
function IconArrow({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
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

/* ─── Contact info card ──────────────────────────── */
function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-lg hover:shadow-cyan-500/5 animate-fade-up">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-2.5 text-cyan-400 transition duration-300 group-hover:scale-105">
        {icon}
      </div>
      <h2 className="mt-4 text-lg font-semibold text-white">{title}</h2>
      <div className="mt-2 text-sm leading-7 text-slate-400">{children}</div>
    </div>
  );
}

/* ─── Social card ────────────────────────────────── */
function SocialCard({
  icon,
  name,
  description,
  href,
  color,
  textColor,
}: {
  icon: React.ReactNode;
  name: string;
  description: string;
  href: string;
  color: string;
  textColor: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col items-center rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-6 text-center backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-up`}
    >
      <div className={`flex h-14 w-14 items-center justify-center rounded-full ${color} transition duration-300 group-hover:scale-110`}>
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-bold text-white">{name}</h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
      <span className={`mt-4 text-sm font-semibold ${textColor}`}>
        Visit {name} →
      </span>
    </a>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#020817] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-20 top-40 h-96 w-96 rounded-full bg-cyan-500/5 blur-[150px]" />
        <div className="absolute right-0 bottom-40 h-96 w-96 rounded-full bg-blue-600/5 blur-[150px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-cyan-300/10 bg-slate-950/60">
        <div className="absolute left-1/2 top-0 h-64 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[80px]" />
        <div className="wide-container-7xl relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="section-label animate-fade-up">Mechatronics Department</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl animate-fade-up delay-100">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400 animate-fade-up delay-200">
            Reach out to the Mechatronics Department for information about programs,
            students, academic activities, and department services.
          </p>
        </div>
      </section>

      <section className="wide-container-7xl mx-auto max-w-7xl px-6 py-16 lg:px-8 2xl:py-20">

        {/* ── Contact info cards ─────────────────── */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-8">
          <InfoCard icon={<IconPin className="h-5 w-5" />} title="Location">
            Wollo University<br />KIOT – Kombolcha<br />Amhara, Ethiopia
          </InfoCard>
          <InfoCard icon={<IconPhone className="h-5 w-5" />} title="Phone">
            +251 9XX XXX XXX
          </InfoCard>
          <InfoCard icon={<IconMail className="h-5 w-5" />} title="Email">
            <a href="mailto:mechatronics@wku.edu.et" className="break-all text-cyan-400 hover:text-cyan-300">
              mechatronics@wku.edu.et
            </a>
          </InfoCard>
          <InfoCard icon={<IconClock className="h-5 w-5" />} title="Office Hours">
            Monday – Friday<br />8:30 AM – 5:30 PM
          </InfoCard>
        </div>

        {/* ── Contact form + Staff card ──────────── */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2 2xl:gap-12">

          {/* Contact form */}
          <div className="rounded-2xl border border-cyan-300/15 bg-white/[0.03] p-8 backdrop-blur animate-fade-up">
            <h2 className="text-2xl font-bold text-white">Send Us a Message</h2>
            <p className="mt-2 text-slate-400">Have a question? We&apos;ll get back to you.</p>

            {submitted ? (
              <div className="mt-8 flex flex-col items-center rounded-xl border border-green-400/30 bg-green-400/5 p-8 text-center">
                <span className="text-4xl">✓</span>
                <p className="mt-4 text-lg font-semibold text-green-400">Message sent!</p>
                <p className="mt-2 text-sm text-slate-400">We&apos;ll respond as soon as possible.</p>
              </div>
            ) : (
              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Subject"
                    required
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Write your message..."
                    required
                    className="input-dark resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  <IconSend className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Meet our staff promo */}
          <div className="relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 to-blue-950/60 p-8 lg:p-10 animate-fade-up delay-100">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-blue-500/10 blur-2xl" />
            <div className="relative">
              <p className="section-label">Academic Staff</p>
              <h2 className="mt-4 text-3xl font-bold text-white">Meet Our Staff</h2>
              <p className="mt-5 leading-7 text-slate-300">
                Get to know the dedicated academic and technical staff of the
                Mechatronics Department — experienced professionals guiding the next
                generation of engineers.
              </p>
              <div className="mt-8">
                <Link
                  href="/staff"
                  className="btn-primary inline-flex"
                >
                  Meet Our Staff <IconArrow className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── Social media ───────────────────────── */}
        <section className="mt-20">
          <div className="mb-10 text-center">
            <p className="section-label">Connect With Us</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Follow Our Department</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Stay connected through our official social media platforms.
            </p>
          </div>

          <div className="wide-container-5xl mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <SocialCard
              icon={<IconYoutube className="h-7 w-7 text-red-400" />}
              name="YouTube"
              description="Watch our department videos"
              href="https://youtube.com/"
              color="bg-red-500/10"
              textColor="text-red-400"
            />
            <SocialCard
              icon={<IconTelegram className="h-7 w-7 text-sky-400" />}
              name="Telegram"
              description="Join our official channel"
              href="https://t.me/MECHATRONICS_ALUMINI"
              color="bg-sky-500/10"
              textColor="text-sky-400"
            />
            <SocialCard
              icon={<IconLinkedIn className="h-7 w-7 text-blue-400" />}
              name="LinkedIn"
              description="Connect with our department"
              href="https://www.linkedin.com/company/mechatronics-engineering-wollo-university-kiot/"
              color="bg-blue-500/10"
              textColor="text-blue-400"
            />
            <SocialCard
              icon={<IconTiktok className="h-7 w-7 text-pink-400" />}
              name="TikTok"
              description="Follow us on TikTok"
              href="https://www.tiktok.com/@mechatronic_eng_wu_kiot"
              color="bg-pink-500/10"
              textColor="text-pink-400"
            />
          </div>
        </section>
      </section>
    </main>
  );
}
