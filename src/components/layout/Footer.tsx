import React from "react";

export default function Footer() {
    return (
        <footer className="py-24 px-6 border-t border-black/[0.05] bg-bg">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xl font-outfit font-black tracking-tighter text-content uppercase leading-none">
                        Saicharan Ramineni
                    </span>
                    <span className="mono text-[10px] uppercase tracking-[0.3em] text-content/30 font-bold">
                        Student of Computer Science
                    </span>
                </div>

                <p className="mono text-[8px] uppercase tracking-widest text-content/10 font-black">
                    © 2026 Saicharan Ramineni. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
