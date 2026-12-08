"use client";

import { useEffect } from "react";

export default function ScrollRevealObserver() {
    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>(".home-scroll-fade-up");

        if (!("IntersectionObserver" in window)) {
            sections.forEach((section) => section.classList.add("is-visible"));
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
            { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
        );

        sections.forEach((section) => {
            section.classList.add("scroll-fade-up-ready");
            observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    return null;
}
