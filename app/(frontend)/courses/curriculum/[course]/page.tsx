// Connect this page to Payload's Local API
import config from "@payload-config";
import { getPayload } from "payload";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export const dynamic = 'force-dynamic';




/* -------------------------------------------------------
   Convert course-detail values into clean list items.

   Supports:
   - string
   - string[]
   - numbered text
   - multiline text

   Also removes unwanted standalone numbers such as:
   1
   9
   199
   that came from the converted curriculum table.
------------------------------------------------------- */
function lines(value?: string | string[]) {
  if (!value) return [];

  const values = Array.isArray(value) ? value : [value];

  return values
    .flatMap((value) =>
      String(value)
        // Put every Chapter on a new line
        .replace(
          /\s+(Chapter\s+\d+\s*:)/gi,
          "\n$1"
        )

        // Put every UNIT on a new line
        .replace(
          /\s+(UNIT\s+(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\s*[–-])/gi,
          "\n$1"
        )

        // Also support Unit 1, Unit 2, etc.
        .replace(
          /\s+(UNIT\s+\d+\s*[–-])/gi,
          "\n$1"
        )

        // Split numbered items
        .split(/\r?\n|(?=\d+\.\s)/)
        .map((item) => item.trim())
    )
    .map((item) => item.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean)

    // Remove broken standalone numbers
    .filter((item) => !/^\d+$/.test(item));
}
/* -------------------------------------------------------
   Join textbook + references
------------------------------------------------------- */
function getBookAndReferences(
  textbook?: string | string[],
  references?: string | string[]
) {
  const textbookItems = lines(textbook);
  const referenceItems = lines(references);

  return [...textbookItems, ...referenceItems];
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;

  const payload = await getPayload({config});

  const result = await payload.find({
  collection: "courses",
  where: {
    slug: {
      equals: slug,
    },
  },
  limit: 1,
});
const course = result.docs[0];
if (!course) {
  notFound();
}

// Get the detailed course information stored in Payload
const detail = course.detail;

const outline = lines(detail?.["Course Outline"]);
  const objectives = lines(detail?.["Course Objectives"]);

  // FIXED:
  // Show BOTH textbook and references
  const references = getBookAndReferences(
    detail?.Textbook,
    detail?.References
  );

  const teaching = lines(detail?.["Teaching Methods"]);
  const evaluation = lines(detail?.Evaluation);

  return (
    <main className="academic-page min-h-screen text-slate-900">
      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(6,182,212,.10),transparent_35%),radial-gradient(circle_at_85%_20%,rgba(99,102,241,.08),transparent_35%)]" />

        <div className="wide-container-6xl relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            href="/courses/curriculum"
            className="text-sm font-semibold text-cyan-600 hover:text-cyan-700"
          >
            ← Back to curriculum
          </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700">
              {course.code}
            </span>

            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600">
              Year {course.year}
            </span>

            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600">
              Semester {course.semester}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {course.title}
          </h1>

          {course.category && (
            <p className="mt-4 text-slate-500">
              {course.category}
            </p>
          )}

          {/* COURSE STATS */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Credits" value={course.credit} />

            <Stat label="ECTS" value={course.ects} />

            <Stat label="Contact hours" value={course.hours} />

            <Stat
              label="Schedule"
              value={`Year ${course.year} · Sem ${course.semester}`}
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTENT
      ====================================================== */}
      <section className="wide-container-6xl mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {!detail ? (
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
            <h2 className="text-xl font-bold">
              Detailed outline not available in the source
            </h2>

            
          </div>
        ) : (
          <div className="space-y-6">
            {/* =================================================
                SOURCE NOTE
            ================================================== */}
            {detail.detailCode &&
              detail.detailCode !== course.code && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                  Source note: the detailed section in the
                  curriculum uses course code{" "}
                  <strong className="text-amber-900">
                    {detail.detailCode}
                  </strong>{" "}
                  while the schedule lists{" "}
                  <strong className="text-amber-900">
                    {course.code}
                  </strong>
                  . Both are preserved as documented.
                </div>
              )}

            {/* =================================================
                DESCRIPTION
            ================================================== */}
            {detail["Course Description"] && (
              <Section title="Course description">
                {detail["Course Description"]}
              </Section>
            )}

            {/* =================================================
                OBJECTIVES
            ================================================== */}
            <ListSection
              title="Course objectives"
              items={objectives}
              fallback={detail["Course Objectives"]}
            />

            {/* =================================================
                COURSE OUTLINE
            ================================================== */}
            <ListSection
              title="Course outline"
              items={outline}
              fallback={detail["Course Outline"]}
              
            />

            {/* =================================================
                PREREQUISITES + CONTACT HOURS
            ================================================== */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Section title="Prerequisites">
                {course.prerequisite ||
                  detail["Pre-requisites"] ||
                  detail["Pre-requisite"] ||
                  detail["Pre-Requisites"] ||
                  "Not stated"}
              </Section>

              <Section title="Contact hours">
                {detail.contactHours ||
                  `${course.lecture} lecture · ${course.tutorial} tutorial · ${course.lab} lab`}
              </Section>
            </div>

            {/* =================================================
                TEXTBOOK / REFERENCES
            ================================================== */}
            <ListSection
              title="Textbook / references"
              items={references}
              fallback={
                detail.Textbook || detail.References
              }
            />

            {/* =================================================
                TEACHING METHODS
            ================================================== */}
            <ListSection
              title="Teaching methods"
              items={teaching}
              fallback={detail["Teaching Methods"]}
            />

            {/* =================================================
                EVALUATION
            ================================================== */}
            <ListSection
              title="Evaluation"
              items={evaluation}
              fallback={detail.Evaluation}
            />

            {/* =================================================
                LABORATORY
            ================================================== */}
            {detail["Laboratory Exercises"] && (
              <Section title="Laboratory exercises">
                {detail["Laboratory Exercises"]}
              </Section>
            )}

            {/* =================================================
                ATTENDANCE
            ================================================== */}
            {detail["Attendance Requirement"] && (
              <Section title="Attendance requirement">
                {detail["Attendance Requirement"]}
              </Section>
            )}

            {/* =================================================
                HOURS
            ================================================== */}
            {detail["Hours per-semester"] && (
              <Section title="Hours per semester">
                {detail["Hours per-semester"]}
              </Section>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <span className="block text-xs uppercase tracking-wider text-slate-400">
        {label}
      </span>

      <strong className="mt-1 block text-sm text-slate-800">
        {value || "—"}
      </strong>
    </div>
  );
}

/* =========================================================
   NORMAL SECTION
========================================================= */

function Section({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:rounded-3xl sm:p-6">
      <h2 className="text-xl font-bold text-cyan-700">
        {title}
      </h2>

      <div className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
        {children || "Not stated in the source."}
      </div>
    </section>
  );
}

/* =========================================================
   LIST SECTION
========================================================= */

function ListSection({
  title,
  items,
  fallback,
  numbered = false,
}: {
  title: string;
  items: string[];
  fallback?: string | string[];
  numbered?: boolean;
}) {
  const fallbackItems = fallback
    ? lines(fallback)
    : [];

  const list = items.length
    ? items
    : fallbackItems;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:rounded-3xl sm:p-6">
      <h2 className="text-xl font-bold text-cyan-700">
        {title}
      </h2>

      {list.length ? (
        <ol
          className={`mt-4 space-y-3 text-sm leading-7 text-slate-600 ${
            numbered
              ? "list-decimal pl-5"
              : "list-disc pl-5"
          }`}
        >
          {list.map((item, i) => (
            <li key={`${item}-${i}`}>
              {item.replace(/^\d+\.\s*/, "")}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 text-sm text-slate-400">
          Not stated in the source.
        </p>
      )}
    </section>
  );
}
