"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { TextReveal } from "@/components/ui/TextReveal";
import { Magnetic } from "@/components/ui/Magnetic";

export default function ContactSection() {
    return (
        <section id="contact" className="py-32 px-6 lg:px-12 relative border-t border-black/[0.05] bg-bg overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 lg:gap-24 items-start">
                    {/* Header Layer */}
                    <div className="xl:col-span-5 flex flex-col gap-12">
                        <div className="flex flex-col gap-6">
                            <span className="mono text-[10px] uppercase tracking-[0.4em] text-action font-black">
                                <TextReveal text="Connectivity / Professional" />
                            </span>
                            <h2 className="text-6xl md:text-8xl font-outfit font-black text-content uppercase tracking-tighter leading-[0.85]">
                                <TextReveal text="Say Hello" />
                            </h2>
                        </div>

                        <div className="flex flex-col gap-8 max-w-sm">
                            <p className="text-content-muted text-lg font-medium leading-relaxed">
                                Currently open to research collaborations, internship opportunities, and technical deep-dives into high-performance systems.
                            </p>

                            <div className="flex items-center gap-6 pt-6 border-t border-black/[0.05]">
                                <a href={PROFILE.socials.github} target="_blank" className="p-3 bg-black/[0.03] hover:bg-black/[0.08] rounded-full text-content/40 hover:text-content transition-all transform hover:scale-110">
                                    <Github size={18} />
                                </a>
                                <a href={PROFILE.socials.linkedin} target="_blank" className="p-3 bg-black/[0.03] hover:bg-black/[0.08] rounded-full text-content/40 hover:text-content transition-all transform hover:scale-110">
                                    <Linkedin size={18} />
                                </a>
                                <a href={`mailto:${PROFILE.socials.email}`} className="p-3 bg-black/[0.03] hover:bg-black/[0.08] rounded-full text-content/40 hover:text-content transition-all transform hover:scale-110">
                                    <Mail size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Massive CTA Layer */}
                    <div className="xl:col-span-7 flex flex-col gap-12 xl:pl-12 xl:border-l border-black/[0.05]">
                        <div className="flex flex-col gap-8">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="text-4xl md:text-5xl xl:text-6xl font-outfit font-black text-content uppercase tracking-tighter leading-tight"
                            >
                                Currently open for Summer 2026 Internships. <span className="text-action">Let's talk architecture.</span>
                            </motion.h3>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-col gap-2"
                            >
                                <span className="mono text-[10px] uppercase tracking-[0.4em] text-content/20 font-black">Direct Communication</span>
                                <Magnetic strength={0.1}>
                                    <a
                                        href={`mailto:${PROFILE.socials.email}`}
                                        className="text-3xl md:text-4xl xl:text-5xl font-outfit font-black text-content hover:text-action transition-colors break-all leading-none tracking-tighter"
                                    >
                                        {PROFILE.socials.email}
                                    </a>
                                </Magnetic>
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <Magnetic strength={0.2}>
                                <a
                                    href={`mailto:${PROFILE.socials.email}`}
                                    className="group inline-flex items-center gap-6 px-12 py-6 bg-content text-bg text-[10px] font-black uppercase tracking-[0.4em] rounded-sm hover:bg-action hover:text-white transition-all active:scale-95"
                                >
                                    Get in Touch
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </a>
                            </Magnetic>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
