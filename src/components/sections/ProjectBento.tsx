"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, Apple, MessageSquare } from "lucide-react";
import { PROJECTS, Project } from "@/data/projects";
import { TextReveal } from "@/components/ui/TextReveal";

const iconMap = {
    GitHub: <Github size={18} />,
    Devpost: <ExternalLink size={18} />,
    "App Store": <Apple size={18} />,
    Invite: <MessageSquare size={18} />,
    "Source Code": <Github size={18} />,
};

export default function ProjectBento() {
    return (
        <section id="projects" className="py-32 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col mb-16 items-center text-center">
                <h2 className="text-4xl md:text-6xl font-outfit font-bold mb-6 tracking-tight text-white uppercase">
                    <TextReveal text="Projects" />
                </h2>
                <p className="text-white/40 max-w-xl text-lg font-medium leading-relaxed">
                    Crafting high-performance systems and AI-native experiences at the intersection of intelligence and efficiency.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[340px]">
                {PROJECTS.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
    const isLarge = project.span === "large";
    const isTall = project.span === "tall";
    const containerRef = useRef<HTMLDivElement>(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMouseMove}
            className={`group relative rounded-[2.5rem] overflow-hidden bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.15] transition-colors ${isLarge ? "md:col-span-2" : ""
                } ${isTall ? "md:row-span-2" : ""}`}
        >
            {/* Spotlight Effect */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: useTransform(
                        [mouseX, mouseY],
                        ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(3,213,255,0.06), transparent 80%)`
                    ),
                }}
            />

            {/* Image Container */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-[0.35] grayscale group-hover:grayscale-0 group-hover:opacity-[0.45]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full p-10 flex flex-col justify-end">
                <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags?.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-[10px] uppercase tracking-widest font-bold text-white/40 transition-colors group-hover:text-white/60 group-hover:bg-white/[0.08]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="text-3xl font-bold text-white mb-3 tracking-tight transition-colors group-hover:text-action">
                    {project.title}
                </h3>
                <p className="text-white/50 text-base font-medium leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
                    {project.description}
                </p>

                <div className="flex items-center mt-8">
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white text-black font-bold text-sm hover:bg-white/90 transition-all transform active:scale-95"
                    >
                        {iconMap[project.linkType]}
                        <span>{project.linkType}</span>
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
