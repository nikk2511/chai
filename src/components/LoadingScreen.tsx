'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Fixed positions to avoid hydration mismatch
const steamPositions = [-25, -10, 5, 15, 25];

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    // Don't render until mounted to avoid hydration issues
    if (!isMounted) {
        return (
            <div className="loading-screen">
                <div className="relative mb-8">
                    <div className="loading-cup">
                        <div className="loading-liquid" />
                    </div>
                    <div className="loading-handle" />
                </div>
                <div className="text-center">
                    <h1 className="font-display text-4xl tracking-wider text-gradient glow-text">
                        Tea <span className="hindi-text">चाय</span>
                    </h1>
                    <p className="mt-2 text-sm tracking-[0.3em] text-steam-white/60 uppercase">
                        Brewing perfection
                    </p>
                </div>
            </div>
        );
    }

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    className="loading-screen"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                >
                    {/* Loading Cup */}
                    <div className="relative mb-8">
                        <div className="loading-cup">
                            <div className="loading-liquid" />
                        </div>
                        <div className="loading-handle" />
                    </div>

                    {/* Brand Name */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-center"
                    >
                        <h1 className="font-display text-4xl tracking-wider text-gradient glow-text">
                            Tea <span className="hindi-text">चाय</span>
                        </h1>
                        <p className="mt-2 text-sm tracking-[0.3em] text-steam-white/60 uppercase">
                            Brewing perfection
                        </p>
                    </motion.div>

                    {/* Steam Particles */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        {steamPositions.map((pos, i) => (
                            <motion.div
                                key={i}
                                className="steam-particle"
                                style={{
                                    left: `${pos}px`,
                                    animationDelay: `${i * 0.5}s`,
                                }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.6 }}
                                transition={{ delay: 0.5 + i * 0.2 }}
                            />
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
