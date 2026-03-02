"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/profile";

import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

export default function Navbar() {
    const [activeSegment, setActiveSegment] = useState("#about");
    const { scrollTo } = useSmoothScroll();

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["about", "projects", "skills", "contact"];
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element && element.getBoundingClientRect().top <= 120) {
                    setActiveSegment(`#${section}`);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith("#")) {
            e.preventDefault();
            setActiveSegment(href);
            scrollTo(href);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 lg:px-12 bg-white/80 backdrop-blur-md border-b border-black/5">
            <nav className="max-w-7xl mx-auto flex items-start justify-between pointer-events-auto">
                {/* Typographic Logo */}
                <Link href="/" className="group flex flex-col">
                    <span className="text-xl font-outfit font-black tracking-tighter text-content uppercase leading-none">
                        Saicharan
                    </span>
                    <span className="mono text-[10px] tracking-widest text-content-muted uppercase">
                        Ramineni
                    </span>
                </Link>

                {/* Global Navigation */}
                <div className="flex flex-col items-end gap-6">
                    <div className="flex items-center gap-8">
                        {["About", "Projects", "Contact"].map((label) => {
                            const href = `#${label.toLowerCase()}`;
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`mono text-[10px] uppercase tracking-[0.3em] font-black transition-all ${activeSegment === href ? "text-action" : "text-content-muted hover:text-content"
                                        }`}
                                    onClick={(e) => handleNavClick(e, href)}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </div>

                    <Link
                        href={PROFILE.resume}
                        target="_blank"
                        className="mono text-[10px] uppercase tracking-[0.3em] font-black text-content/40 hover:text-action transition-all"
                    >
                        Resume
                    </Link>
                </div>
            </nav>
        </header>
    );
}
