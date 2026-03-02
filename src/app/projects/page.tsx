"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ProjectsPage() {
    return (
        <main className="relative min-h-screen pt-48 pb-24 px-6 lg:px-12 bg-bg">
            <Navbar />

            <div className="max-w-7xl mx-auto flex flex-col gap-32">
                {/* Header Section */}
                <div className="flex flex-col gap-6 max-w-3xl">
                    <span className="mono text-[10px] uppercase tracking-[0.4em] text-action font-black">
                        Technical Index / All Projects
                    </span>
                    <h1 className="text-6xl md:text-9xl font-outfit font-black text-content uppercase tracking-tighter leading-none">
                        Project<br />Archive
                    </h1>
                    <p className="text-content-muted text-xl font-medium leading-snug">
                        A comprehensive record of systems development, technical research, and high-performance engineering.
                    </p>
                </div>

                {/* High-Contrast Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/[0.05] border border-black/[0.05]">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: index * 0.05 }}
                            className="bg-bg p-8 flex flex-col gap-10 group hover:bg-black/[0.01] transition-colors relative h-full"
                        >
                            <div className="flex items-start justify-between">
                                <span className="mono text-[10px] uppercase tracking-widest text-action font-black">
                                    #{index + 1}
                                </span>
                                <span className="mono text-[9px] uppercase tracking-widest text-content/20 font-black">
                                    {project.linkType}
                                </span>
                            </div>

                            <div className="flex flex-col gap-4">
                                <h3 className="text-2xl font-outfit font-black text-content uppercase tracking-tight group-hover:text-action transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-content-muted text-sm leading-relaxed font-medium">
                                    {project.description}
                                </p>
                            </div>

                            <div className="mt-auto flex flex-wrap gap-1.5 pt-6 border-t border-black/[0.03]">
                                {project.tags?.map((tag) => (
                                    <span key={tag} className="mono text-[8px] uppercase tracking-widest px-2 py-1 bg-black/[0.03] text-content/40 font-black">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute inset-0 z-10"
                                aria-label={`View ${project.title}`}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Navigation Core */}
                <div className="flex justify-center mt-12 pb-24">
                    <Link href="/" className="group flex items-center gap-4 mono text-[10px] uppercase tracking-[0.4em] text-content/30 hover:text-action transition-all">
                        <span className="group-hover:-translate-x-2 transition-transform">←</span> Return to Primary Overview
                    </Link>
                </div>
            </div>

            <Footer />
        </main>
    );
}
