"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

export default function Courses() {
    const [openModule, setOpenModule] = useState<string | null>(null);

    useEffect(() => {
        const cards = document.querySelectorAll<HTMLElement>(".scroll-fade-up");

        if (!("IntersectionObserver" in window)) {
            cards.forEach((card) => card.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );

        cards.forEach((card) => {
            card.classList.add("scroll-fade-up-ready");
            observer.observe(card);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!openModule) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [openModule]);

    const modules = [
        {
            title: "General Sciences & Basic Engineering",
            description:
                "Mathematics, physics, engineering fundamentals, technical drawing, workshop technology, and computing.",
            icon: "📐",
            courses: [
                "Mathematics for Natural Sciences",
                "General Physics",
                "Applied Mathematics",
                "Probability and Statistics",
                "Engineering Drawing",
                "Workshop Technology",
            ],
        },

        {
            title: "Computing & Information Technology",
            description:
                "Programming, MATLAB, algorithms, databases, simulation, CAD/CAM, and industrial networks.",
            icon: "💻",
            courses: [
                "Computer Programming",
                "Object Oriented Programming with Python",
                "Algorithm and Data Structure",
                "Numerical Methods & Analysis with Matlab for Engineers",
                "Principles of CAE (CAD/CAM)",
                "Data Communication and Computer Networks",
            ],
        },

        {
            title: "Mechanics",
            description:
                "Engineering mechanics, strength of materials, thermodynamics, fluid mechanics, and machine elements.",
            icon: "⚙️",
            courses: [
                "Engineering Mechanics I - Statics",
                "Engineering Mechanics II - Dynamics",
                "Strength of Materials",
                "Applied Thermodynamics",
                "Mechanics of Machinery",
                "Machine Elements",
            ],
        },

        {
            title: "Electronics",
            description:
                "Electrical circuits, analog and digital electronics, power electronics, sensors, and embedded systems.",
            icon: "⚡",
            courses: [
                "Basic Electricity & Electronics",
                "Analog and Digital Electronics",
                "Electrical Engineering Laboratory",
                "Electrical Machines and Drives",
                "Instrumentation and Measurement",
                "Sensor and Actuator",
                "Industrial Power Electronics & Applications",
            ],
        },

        {
            title: "Control & Robotics",
            description:
                "Control systems, PLCs, SCADA, robotics, pneumatics, hydraulics, and machine vision.",
            icon: "🤖",
            courses: [
                "Regulation and Control System",
                "PLC and SCADA Control System",
                "Introduction to Robotics",
                "Applied Pneumatics and Hydraulics",
                "Signal and Systems",
            ],
        },

        {
            title: "Mechatronics Integration",
            description:
                "System design, embedded systems, simulation, smart manufacturing, industrial internship, and a thesis project.",
            icon: "🔧",
            courses: [
                "Mechatronics System Design",
                "Applied Embedded System",
                "Introduction to Digital Manufacturing and Smart Production",
                "Mechatronics System Design Project",
                "Industrial Internship",
                "Bachelor Thesis",
                "Mechatronics Lab-I",
                "Mechatronics Lab II",
                "Mechatronics Lab-III",
                "Mechatronics Lab IV",
                "Mechatronics Lab V",
            ],
        },
    ];

    return (
        <main className="academic-page min-h-screen text-slate-900">

            {/* ================= HEADER ================= */}
            <section className="bg-gradient-to-br from-white via-blue-50 to-slate-100 px-4 py-14 sm:px-6 sm:py-20">
                <div className="wide-container-6xl mx-auto max-w-6xl text-center">

                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                        Academic Program
                    </p>

                    <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
                        Mechatronics Courses
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                        Explore the courses and academic areas that make up the
                        Mechatronics Engineering program.
                    </p>

                </div>
            </section>

            {/* ================= PROGRAM OVERVIEW ================= */}
            <section className="px-4 py-12 sm:px-6 sm:py-16 2xl:py-20">
                <div className="wide-container-6xl mx-auto max-w-6xl">

                    <div className="mb-12">
                        <h2 className="text-3xl font-bold">
                            Program Overview
                        </h2>

                        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
                            The Mechatronics Engineering program combines mechanical,
                            electrical, electronic, computer, control and automation
                            engineering into an integrated multidisciplinary program.
                        </p>
                    </div>

                    {/* ================= PROGRAM STATS ================= */}
                    <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {/* Duration */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">
                                Duration
                            </p>

                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                5 Years
                            </p>
                        </div>

                        {/* Semesters */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">
                                Semesters
                            </p>

                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                10
                            </p>
                        </div>

                        {/* Credit Hours */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">
                                Credit Hours
                            </p>

                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                188
                            </p>
                        </div>

                        {/* ECTS */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">
                                ECTS
                            </p>

                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                ~300
                            </p>
                        </div>

                    </div>

                    {/* ================= ACADEMIC AREAS ================= */}
                    <div>

                        <h2 className="mb-8 text-3xl font-bold">
                            Academic Areas
                        </h2>

                        <div className="grid items-start gap-6 md:grid-cols-2 2xl:grid-cols-3 2xl:gap-8">

                            {modules.map((module) => (

                                <div
                                    key={module.title}
                                    className="scroll-fade-up rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >

                                    {/* Icon */}
                                    <div className="text-4xl">
                                        {module.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className="mt-5 text-xl font-bold">
                                        {module.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-3 leading-7 text-slate-600">
                                        {module.description}
                                    </p>

                                    {/* Explore Button */}
                                    <button
                                        onClick={() => setOpenModule(module.title)}
                                        className="mt-5 font-semibold text-blue-600 transition hover:text-blue-800"
                                    >
                                        Explore courses →
                                    </button>

                                </div>

                            ))}
                            

                        </div>
                        <div className="mt-12 text-center">
                            <Link
                                href="/courses/curriculum"
                                className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                            >
                                View Full Curriculum →
                            </Link>
                        </div>

                    </div>

                </div>
            </section>

            {/* =====================================================
          COURSE MODAL
      ===================================================== */}

            {openModule && typeof document !== "undefined" && createPortal((

                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-md sm:p-6"
                    onClick={() => setOpenModule(null)}
                >

                    {/* Modal Card */}
                    <div
                        className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-white/95 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
                        onClick={(event) => event.stopPropagation()}
                    >

                        {/* Close Button */}
                        <button
                            onClick={() => setOpenModule(null)}
                            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                            aria-label="Close courses"
                        >
                            ×
                        </button>

                        {/* Modal Header */}
                        <div className="pr-12">

                            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                                Academic Courses
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                {openModule}
                            </h2>

                            <p className="mt-3 text-slate-500">
                                Courses included in this academic area.
                            </p>

                        </div>

                        {/* Course List */}
                        <div className="mt-8">

                            {modules
                                .find((module) => module.title === openModule)
                                ?.courses.map((course, index) => (

                                    <div
                                        key={course}
                                        className="mb-3 flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 transition duration-200 hover:border-blue-200 hover:bg-blue-50"
                                    >

                                        {/* Number */}
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
                                            {index + 1}
                                        </span>

                                        {/* Course Name */}
                                        <span className="font-medium text-slate-700">
                                            {course}
                                        </span>

                                    </div>

                                ))}

                        </div>

                        {/* Bottom Close Button */}
                        <button
                            onClick={() => setOpenModule(null)}
                            className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            Close
                        </button>

                    </div>

                </div>

            ), document.body)}

        </main>
    );
}
