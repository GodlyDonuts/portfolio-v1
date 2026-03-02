"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

interface TextRevealProps {
    text: string;
    className?: string;
    delay?: number;
    once?: boolean;
}

export const TextReveal = ({ text, className, delay = 0, once = true }: TextRevealProps) => {
    const words = text.split(" ");

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: (i: number = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay * i },
        }),
    };

    const childVariants: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.span
            style={{ display: "inline-block" }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once }}
            className={className}
        >
            {words.map((word, wordIndex) => (
                <span key={wordIndex} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                    {Array.from(word).map((letter, letterIndex) => (
                        <motion.span
                            variants={childVariants}
                            key={letterIndex}
                            style={{ display: "inline-block" }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                    {wordIndex !== words.length - 1 && (
                        <span style={{ display: "inline-block" }}>&nbsp;</span>
                    )}
                </span>
            ))}
        </motion.span>
    );
};
