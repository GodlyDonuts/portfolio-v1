import { SKILL_GROUPS } from "@/data/skills";
import { TextReveal } from "@/components/ui/TextReveal";

export default function SkillsSection() {
    return (
        <section id="skills" className="py-32 px-6 lg:px-12 border-t border-black/[0.05] bg-bg relative">
            <div className="max-w-7xl mx-auto flex flex-col gap-24">
                {/* Header Layer */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-end">
                    <div className="xl:col-span-8 flex flex-col gap-6">
                        <span className="mono text-[10px] uppercase tracking-[0.4em] text-action font-black">
                            <TextReveal text="Technical Scope / Competencies" />
                        </span>
                        <h2 className="text-5xl md:text-6xl xl:text-8xl font-outfit font-black tracking-tighter text-content uppercase leading-[0.85]">
                            <TextReveal text="Infrastructure" /><br />
                            <TextReveal text="& Logic" delay={0.2} />
                        </h2>
                    </div>
                    <div className="xl:col-span-4 pb-2">
                        <p className="text-content-muted text-lg font-medium leading-snug">
                            Expertise spanning the full stack of high-performance computing, from low-level systems to advanced neural architectures.
                        </p>
                    </div>
                </div>

                {/* Skills Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
                    {SKILL_GROUPS.map((group: any, groupIndex: number) => (
                        <div key={group.category} className="flex flex-col gap-8">
                            <div className="flex items-center gap-4">
                                <span className="mono text-[10px] uppercase tracking-widest text-action font-black">Group_0{groupIndex + 1}</span>
                                <div className="h-px flex-1 bg-black/[0.05]" />
                            </div>

                            <h3 className="text-2xl font-outfit font-black text-content uppercase tracking-tight">
                                {group.category}
                            </h3>

                            <div className="flex flex-col gap-4">
                                {group.skills.map((skill: string) => (
                                    <div key={skill} className="flex items-center justify-between group cursor-none">
                                        <span className="text-sm font-bold text-content-muted group-hover:text-content transition-colors uppercase tracking-wider">{skill}</span>
                                        <div className="flex gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="w-1.5 h-1.5 bg-action rounded-full" />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Technical Footnote */}
                <div className="pt-12 border-t border-black/[0.05] flex justify-between items-center text-content/20 mono text-[8px] uppercase tracking-[0.3em] font-black">
                    <span>Cross-Platform Deployment Ready</span>
                    <span>Last Updated :: 2026.02</span>
                </div>
            </div>
        </section>
    );
}
