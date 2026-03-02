"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isPointer, setIsPointer] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    useEffect(() => {
        const updateCursorType = (e: any) => {
            const target = e.target as HTMLElement;
            if (!target) return;
            const style = window.getComputedStyle(target);
            const isInteractive = style.cursor === "pointer" ||
                target.tagName === "BUTTON" ||
                target.tagName === "A" ||
                target.closest('button') !== null ||
                target.closest('a') !== null;
            setIsPointer(isInteractive);
        };

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            setIsVisible(true);
            updateCursorType(e);
        };

        const handleVisibility = (e: MouseEvent | { target: any }) => {
            setIsVisible(true);
            updateCursorType(e);
        };

        const handleMouseLeave = () => setIsVisible(false);

        const handleWindowFocus = () => {
            document.documentElement.style.cursor = 'none';
            setIsVisible(true);
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleVisibility);
        window.addEventListener("mouseenter", handleVisibility);
        window.addEventListener("mouseleave", handleMouseLeave);
        window.addEventListener("focus", handleWindowFocus);

        if (document.hasFocus()) setIsVisible(true);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleVisibility);
            window.removeEventListener("mouseenter", handleVisibility);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("focus", handleWindowFocus);
        };
    }, [cursorX, cursorY]); // MotionValues are stable, but we'll keep them here as they are technically used. 
    // The key is that this array must NEVER change size. 
    // isVisible was removed as it was cause of the change in size error.

    return (
        <motion.div
            className="fixed top-0 left-0 w-4 h-4 bg-action rounded-full pointer-events-none z-[9999] mix-blend-difference"
            style={{
                translateX: cursorX,
                translateY: cursorY,
                left: -8,
                top: -8,
                display: isVisible ? "block" : "none"
            }}
            animate={{
                scale: isPointer ? 3 : 1,
                opacity: isVisible ? 1 : 0,
            }}
            transition={{
                scale: { type: "spring", stiffness: 300, damping: 20 },
                opacity: { duration: 0.1 }
            }}
        />
    );
};
