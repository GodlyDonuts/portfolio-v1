"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { TextReveal } from "@/components/ui/TextReveal";
import { Magnetic } from "@/components/ui/Magnetic";

export default function HeroSection() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollTo } = useSmoothScroll();
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const yName = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

    return (
        <section
            id="about"
            ref={containerRef}
            className="min-h-[100vh] flex flex-col justify-center relative overflow-hidden px-6 lg:px-12 bg-bg"
        >
            <motion.div
                style={{ opacity }}
                className="w-full max-w-7xl mx-auto flex flex-col relative z-10"
            >
                {/* Discipline Header */}
                <div className="flex flex-col gap-2 mb-12 sm:mb-8">
                    <span className="mono text-[11px] uppercase tracking-[0.1em] text-action font-black">
                        <TextReveal text={`Discipline :: ${PROFILE.discipline}`} delay={0.2} />
                    </span>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
                        className="h-px w-16 bg-action/20 origin-left"
                    />
                </div>

                {/* Main Name/Title */}
                <motion.div
                    style={{ y: yName }}
                    className="relative"
                >
                    <h1 className="text-[clamp(3rem,12vw,12rem)] font-outfit font-black leading-[0.75] tracking-[-0.06em] text-content uppercase hyphens-none">
                        <span className="block whitespace-nowrap">
                            <TextReveal text={PROFILE.name.split(' ')[0]} delay={0.4} />
                        </span>
                        <span className="block whitespace-nowrap">
                            <TextReveal text={PROFILE.name.split(' ')[1]} delay={0.6} />
                        </span>
                    </h1>
                </motion.div>

                {/* Professional Context */}
                <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start border-t border-black/[0.05] pt-12">
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "3rem" }}
                        transition={{ duration: 1, delay: 1 }}
                        className="md:col-span-1 border-l-2 border-action hidden md:block"
                    />
                    <div className="md:col-span-6 flex flex-col gap-6">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 1.2 }}
                            className="text-xl md:text-3xl text-content font-bold tracking-tight leading-tight"
                        >
                            {PROFILE.role} specializing in <br className="hidden md:block" />
                            <span className="text-content-muted">{PROFILE.specialization}.</span>
                        </motion.p>
                    </div>

                    <div className="md:col-span-5 flex flex-col gap-8 items-start justify-between">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, delay: 1.4 }}
                            className="flex flex-col gap-1"
                        >
                            <span className="mono text-[10px] uppercase tracking-widest text-content-muted font-bold">Current Focus</span>
                            <span className="text-sm font-bold text-content italic leading-snug">{PROFILE.currentFocus}</span>
                        </motion.div>

                        <div className="flex flex-wrap gap-4 w-full">
                            <Magnetic strength={0.3}>
                                <button
                                    onClick={() => scrollTo("#projects")}
                                    className="flex-1 group flex items-center justify-center gap-3 px-8 py-4 bg-content text-bg text-[10px] font-black uppercase tracking-widest rounded-sm hover:bg-action hover:text-white transition-all active:scale-95 min-w-[200px]"
                                >
                                    View Projects
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                            </Magnetic>
                            <Magnetic strength={0.3}>
                                <a
                                    href={PROFILE.resume}
                                    target="_blank"
                                    className="flex-1 group flex items-center justify-center gap-3 px-8 py-4 border border-content/20 text-content text-[10px] font-black uppercase tracking-widest rounded-sm hover:border-action hover:text-action transition-all active:scale-95 min-w-[200px]"
                                >
                                    View Resume
                                    <span className="group-hover:translate-y-[-1px] transition-transform">↗</span>
                                </a>
                            </Magnetic>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Geometric Decoration */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/4 h-px bg-black/[0.03] hidden lg:block" />
            <div className="absolute top-0 right-[20%] w-px h-full bg-black/[0.03] hidden lg:block" />
        </section>
    );
}
