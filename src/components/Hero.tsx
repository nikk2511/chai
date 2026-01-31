'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isMounted, setIsMounted] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <section
            id="home"
            ref={sectionRef}
            className="relative min-h-screen flex items-end justify-center overflow-hidden pb-16"
        >
            {/* Hero Background Image */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y: bgY, scale }}
            >
                <Image
                    src="/hero-bg.png"
                    alt="Tea Chai - Premium Indian Chai"
                    fill
                    priority
                    className="object-cover object-center"
                    quality={100}
                />
                {/* Overlay for text readability */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 30%, transparent 70%, rgba(13, 8, 5, 0.9) 100%)',
                    }}
                />
            </motion.div>

            {/* Content Overlay */}
            <motion.div
                className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-4xl mx-auto"
                style={{ opacity }}
            >
                {/* Bottom CTA Area */}
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                >
                    <motion.a
                        href="#chai-types"
                        className="btn-liquid shimmer text-lg px-12 py-5"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(218, 165, 32, 0.5)' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Explore Our Chai
                    </motion.a>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                >
                    <span className="text-steam-white/50 text-xs tracking-widest mb-3 uppercase">Scroll</span>
                    <motion.div
                        className="w-5 h-8 rounded-full border-2 border-tea-gold/50 flex justify-center pt-2"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, type: 'tween' }}
                    >
                        <motion.div
                            className="w-1.5 h-2.5 bg-tea-gold rounded-full"
                            animate={{ opacity: [1, 0.3, 1], y: [0, 6, 0] }}
                            transition={{ duration: 2, repeat: Infinity, type: 'tween' }}
                        />
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Bottom Gradient Fade into next section */}
            <div
                className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-20"
                style={{ background: 'linear-gradient(to top, #0d0805, transparent)' }}
            />
        </section>
    );
}
