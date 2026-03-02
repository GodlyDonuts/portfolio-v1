"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS, FEATURED_IDS, Project } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { TextReveal } from "@/components/ui/TextReveal";

export default function FeaturedProjects() {
    const featuredProjects = PROJECTS.filter((p: Project) => FEATURED_IDS.includes(p.id));

    return (
        <section id="projects" className="py-32 px-6 lg:px-12 relative border-t border-black/[0.05]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end mb-32">
                    <div className="md:col-span-8 flex flex-col gap-6">
                        <span className="mono text-[10px] uppercase tracking-[0.4em] text-action font-black">
                            <TextReveal text="Featured Engineering / 2024–2026" />
                        </span>
                        <h2 className="text-6xl md:text-8xl font-outfit font-black tracking-tighter text-content uppercase leading-[0.85]">
                            <TextReveal text="Technical" /><br />
                            <TextReveal text="Highlights" delay={0.2} />
                        </h2>
                    </div>
                    <div className="md:col-span-4 pb-2 flex flex-col gap-4">
                        <p className="text-content-muted text-lg font-medium leading-snug max-w-sm">
                            A selection of systems developed at the intersection of machine intelligence and high-performance engineering.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-black/[0.05]">
                            <span className="mono text-[8px] uppercase tracking-widest text-content/20 font-black w-full mb-1">Core Stack</span>
                            {["Next.js", "TypeScript", "React", "Tailwind"].map((tech) => (
                                <span key={tech} className="mono text-[9px] uppercase tracking-widest text-content-muted font-bold">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-40">
                    {featuredProjects.map((project: Project, index: number) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className={`grid grid-cols-1 md:grid-cols-12 gap-12 items-center`}
                        >
                            {/* Media Layer */}
                            <div className={`md:col-span-12 lg:col-span-7 ${index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                                }`}>
                                <motion.div
                                    whileHover={{ scale: 0.98 }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="aspect-[16/9] relative group overflow-hidden bg-white border border-black/[0.05] card rounded-sm"
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-all duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-action/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </motion.div>
                            </div>

                            {/* Information Layer */}
                            <div className={`md:col-span-12 lg:col-span-5 flex flex-col gap-8 ${index % 2 === 0 ? "lg:order-2 lg:pl-12" : "lg:order-1 lg:pr-12"
                                }`}>
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-4xl md:text-6xl font-outfit font-black text-content uppercase leading-[0.9] tracking-tight">
                                        <TextReveal text={project.title} />
                                    </h3>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.tags?.map((tag: string, i: number) => (
                                            <motion.span
                                                key={tag}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className="mono text-[9px] uppercase tracking-widest px-3 py-1 bg-black/[0.03] text-content-muted rounded-full"
                                            >
                                                {tag}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>

                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                    className="text-content-muted text-lg leading-relaxed font-medium"
                                >
                                    {project.description}
                                </motion.p>

                                <div className="flex flex-col gap-8 pt-8 border-t border-black/[0.05]">
                                    {project.metrics && (
                                        <div className="grid grid-cols-3 gap-4">
                                            {project.metrics.map((metric: { label: string; value: string; }, i: number) => (
                                                <motion.div
                                                    key={metric.value}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                                    className="flex flex-col gap-1"
                                                >
                                                    <span className="mono text-[8px] uppercase tracking-widest text-content/20 font-black">{metric.label}</span>
                                                    <span className="text-[10px] font-bold text-content uppercase tracking-widest">{metric.value}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}

                                    <motion.a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                        className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-content hover:text-action transition-all group"
                                    >
                                        {project.linkType === "GitHub" && "View Source on GitHub"}
                                        {project.linkType === "Devpost" && "Project on Devpost"}
                                        {project.linkType === "App Store" && "Download on App Store"}
                                        {project.linkType === "Invite" && "Add to Discord"}
                                        {project.linkType === "Source Code" && "View Source Code"}
                                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Technical Archive Callout */}
                <div className="mt-48 py-24 border-t border-black/[0.05] flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex flex-col gap-4 max-w-xl">
                        <h3 className="text-3xl md:text-5xl font-outfit font-black text-content uppercase tracking-tighter leading-none">
                            Complete Archive
                        </h3>
                        <p className="text-content-muted text-lg font-medium">
                            Explore the full breadth of work spanning ML research, systems engineering, and interactive visualizations.
                        </p>
                    </div>
                    <Link href="/projects" className="px-12 py-5 bg-white border border-black/[0.1] hover:border-action text-[10px] uppercase tracking-[0.4em] font-black transition-all hover:bg-action hover:text-white group rounded-sm shadow-sm active:scale-95">
                        Enter Index <span className="opacity-0 group-hover:opacity-100 transition-all ml-2">→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
