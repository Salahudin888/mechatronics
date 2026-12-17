"use client";

import Link from "next/link";
import { useMemo, useState,useEffect } from "react";


const years = [1, 2, 3, 4, 5];
// Describe the course fields returned by the Payload API
type Course = {
  id: number | string;
  year: number;
  semester: number;
  code: string;
  title: string;
  lecture?: string;
  tutorial?: string;
  lab?: string;
  hours?: string;
  credit?: string;
  ects?: string;
  prerequisite?: string;
  category?: string;
  slug: string;
  detail?: Record<string, unknown>;
};

export default function CurriculumPage() {
  const [year, setYear] = useState(1);
  const [semester, setSemester] = useState(1);
  const [query, setQuery] = useState("");

// Store courses fetched from the Payload database
const [allCourses, setAllCourses] = useState<Course[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
// Fetch all curriculum courses from the Payload API when the page loads
useEffect(() => {
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/courses?limit=1000");

      if (!response.ok) {
        throw new Error("Failed to load curriculum courses.");
      }

      const data = await response.json();

      setAllCourses(data.docs);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchCourses();
}, []);

  const courses = useMemo(() => {
    const search = query.trim().toLowerCase();

    return allCourses.filter((course) => {
      // When searching, search ALL years and ALL semesters
     if (search) {
  return course.title.toLowerCase().includes(search);
}

      // When there is no search, use selected year and semester
      return course.year === year && course.semester === semester;
    });
  }, [allCourses, year, semester, query]);

  const semesterTotal = courses.reduce(
    (sum, course) => sum + Number(course.ects || 0),
    0
  );

  const isSearching = query.trim().length > 0;
  // Show feedback while loading courses or if the API request fails
if (loading) {
  return <div className="p-8 text-center">Loading curriculum...</div>;
}

if (error) {
  return <div className="p-8 text-center text-red-600">{error}</div>;
}

  return (
    <main className="academic-page min-h-screen text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(6,182,212,.10),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,.08),transparent_35%)]" />

        <div className="wide-container-7xl relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
            Academic Curriculum
          </p>

          <h1 className="max-w-4xl text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Mechatronics Engineering Curriculum Explorer
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Explore the five-year, ten-semester B.Sc. curriculum by academic
            year and semester. Select a course to view the detailed course
            information available in the department curriculum document.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-cyan-700">
              5 Academic Years
            </span>

            <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700">
              10 Semesters
            </span>

            <span className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-purple-700">
              Course details from curriculum source
            </span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="wide-container-7xl mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">

        {/* SEARCH + SEMESTER */}
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            {/* SEARCH */}
            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Search all courses
              </label>

              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any course across all years and semesters..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-400/10"
              />

              {isSearching && (
                <p className="mt-2 text-xs text-cyan-600">
                  Searching all 5 years and all 10 semesters
                </p>
              )}
            </div>

            {/* SEMESTER */}
            {!isSearching && (
              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">
                  Semester
                </p>

                <div className="flex rounded-2xl border border-slate-200 bg-slate-100 p-1">
                  {[1, 2].map((value) => (
                    <button
                      key={value}
                      onClick={() => setSemester(value)}
                      className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                        semester === value
                          ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/20"
                          : "text-slate-600 hover:bg-white hover:text-slate-900"
                      }`}
                    >
                      Semester {value}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* YEAR BUTTONS */}
        {!isSearching && (
          <div className="mb-8 flex flex-wrap gap-3">
            {years.map((value) => (
              <button
                key={value}
                onClick={() => setYear(value)}
                className={`rounded-2xl border px-5 py-3 text-sm font-bold transition ${
                  year === value
                    ? "border-cyan-500 bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
                    : "border-slate-200 bg-white text-slate-600 shadow-sm hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700"
                }`}
              >
                Year {value}
              </button>
            ))}
          </div>
        )}

        {/* COURSE HEADER */}
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-600">
              {isSearching
                ? "Search Results · All Years & Semesters"
                : `Year ${year} · Semester ${semester}`}
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {isSearching ? "Search Results" : "Courses"}
            </h2>
          </div>

          <p className="text-sm text-slate-500">
            {courses.length} course
            {courses.length === 1 ? "" : "s"}
            {isSearching ? "" : ` · ${semesterTotal} ECTS shown`}
          </p>
        </div>

        {/* COURSES - LIST VIEW */}
        {courses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500 shadow-sm">
            No courses match your search.
          </div>
        ) : (
          <div className="space-y-4">
            {courses.map((course, index) => (
              <Link
                key={course.slug}
                href={`/courses/curriculum/${course.slug}`}
                className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-200/40 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-100"
              >
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center">

                  {/* NUMBER */}
                  <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-500 sm:flex">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* COURSE CODE */}
                  <div className="shrink-0 xl:w-36">
                    <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-bold text-cyan-700">
                      {course.code}
                    </span>
                  </div>

                  {/* COURSE TITLE */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-cyan-600">
                      {course.title}
                    </h3>

                    {course.category && (
                      <p className="mt-1 text-sm text-slate-500">
                        {course.category}
                      </p>
                    )}

                    {/* SHOW YEAR + SEMESTER DURING SEARCH */}
                    {isSearching && (
                      <p className="mt-2 text-xs font-medium text-cyan-600">
                        Year {course.year} · Semester {course.semester}
                      </p>
                    )}
                  </div>

                  {/* CREDIT */}
                  <div className="flex items-center gap-3 xl:w-32">
                    <div className="rounded-xl bg-slate-50 px-4 py-2">
                      <span className="block text-xs text-slate-400">
                        Credit
                      </span>

                      <strong className="text-sm text-slate-800">
                        {course.credit}
                      </strong>
                    </div>
                  </div>

                  {/* ECTS */}
                  <div className="xl:w-24">
                    <span className="block text-xs text-slate-400">
                      ECTS
                    </span>

                    <strong className="text-sm text-slate-800">
                      {course.ects}
                    </strong>
                  </div>

                  {/* CONTACT HOURS */}
                  <div className="xl:w-32">
                    <span className="block text-xs text-slate-400">
                      Contact hrs
                    </span>

                    <strong className="text-sm text-slate-800">
                      {course.hours}
                    </strong>
                  </div>

                  {/* ARROW */}
                  <div className="shrink-0 text-xl font-semibold text-cyan-500 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
