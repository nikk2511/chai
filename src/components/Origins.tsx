'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const journeySteps = [
    { label: 'Plantation', position: 0 },
    { label: 'Harvest', position: 25 },
    { label: 'Process', position: 50 },
    { label: 'Blend', position: 75 },
    { label: 'Your Cup', position: 100 },
];

const stats = [
    { value: '150+', label: 'Years of Heritage' },
    { value: '12', label: 'Tea Estates' },
    { value: '∞', label: 'Cups of Joy' },
];

export default function Origins() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const mountainY = useTransform(scrollYProgress, [0, 1], [80, -80]);
    const hillsY = useTransform(scrollYProgress, [0, 1], [40, -40]);

    return (
        <section
            id="origins"
            ref={sectionRef}
            className="relative min-h-screen py-28 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #0d0805 0%, #0f1a14 20%, #1B4332 50%, #0f1a14 80%, #0d0805 100%)',
            }}
        >
            {/* Parallax Mountains */}
            <motion.div className="absolute inset-0 pointer-events-none" style={{ y: mountainY }}>
                <svg className="absolute bottom-0 w-full h-4/5" viewBox="0 0 1440 500" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="farMountain" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#0a1510" />
                            <stop offset="100%" stopColor="#1B4332" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M0,500 L0,300 Q150,200 300,280 Q450,360 600,250 Q750,140 900,220 Q1050,300 1200,200 Q1350,100 1440,180 L1440,500 Z"
                        fill="url(#farMountain)"
                        opacity="0.7"
                    />
                </svg>
            </motion.div>

            <motion.div className="absolute inset-0 pointer-events-none" style={{ y: hillsY }}>
                <svg className="absolute bottom-0 w-full h-3/5" viewBox="0 0 1440 400" preserveAspectRatio="none">
                    <path
                        d="M0,400 L0,280 Q200,220 400,260 Q600,300 800,240 Q1000,180 1200,230 Q1350,270 1440,240 L1440,400 Z"
                        fill="#1B4332"
                        opacity="0.5"
                    />
                    {/* Tea plantation rows */}
                    {[...Array(10)].map((_, i) => (
                        <path
                            key={i}
                            d={`M0,${300 + i * 12} Q360,${285 + i * 12} 720,${300 + i * 12} Q1080,${315 + i * 12} 1440,${300 + i * 12}`}
                            stroke="#2D6A4F"
                            strokeWidth="2"
                            fill="none"
                            opacity={0.3 + i * 0.05}
                        />
                    ))}
                </svg>
            </motion.div>

            {/* Sun Glow */}
            <motion.div
                className="absolute pointer-events-none"
                style={{
                    top: '5%',
                    right: '20%',
                    width: '350px',
                    height: '350px',
                    background: 'radial-gradient(circle, rgba(255, 200, 100, 0.35) 0%, rgba(255, 150, 50, 0.15) 40%, transparent 70%)',
                    filter: 'blur(50px)',
                }}
                animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 8, repeat: Infinity }}
            />

            {/* Sun Rays */}
            <div className="absolute top-[10%] right-[25%] opacity-30">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 origin-top"
                        style={{
                            height: '120px',
                            background: 'linear-gradient(to bottom, rgba(255, 200, 100, 0.5), transparent)',
                            transform: `rotate(${i * 12 - 42}deg)`,
                        }}
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : {}}
                        transition={{ delay: 0.5 + i * 0.08 }}
                    />
                ))}
            </div>

            {/* Mist */}
            <motion.div
                className="absolute bottom-1/4 left-0 right-0 h-40 pointer-events-none"
                style={{
                    background: 'linear-gradient(to top, rgba(245, 245, 240, 0.1), transparent)',
                }}
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 6, repeat: Infinity }}
            />

            {/* Worker Silhouettes */}
            <div className="absolute bottom-[30%] left-[15%] opacity-20">
                <svg width="35" height="50" viewBox="0 0 35 50" fill="#0a1510">
                    <ellipse cx="17" cy="7" rx="5" ry="6" />
                    <path d="M10 15 L10 30 L7 48 L12 48 L15 35 L20 35 L23 48 L28 48 L25 30 L25 15 Z" />
                    <path d="M7 20 Q0 26 4 32" strokeWidth="2.5" fill="none" stroke="#0a1510" />
                </svg>
            </div>
            <div className="absolute bottom-[32%] left-[22%] opacity-15">
                <svg width="35" height="50" viewBox="0 0 35 50" fill="#0a1510">
                    <ellipse cx="17" cy="7" rx="5" ry="6" />
                    <path d="M10 15 L10 30 L7 48 L12 48 L15 35 L20 35 L23 48 L28 48 L25 30 L25 15 Z" />
                    <path d="M28 20 Q35 26 31 32" strokeWidth="2.5" fill="none" stroke="#0a1510" />
                </svg>
            </div>
            <div className="absolute bottom-[28%] right-[18%] opacity-20">
                <svg width="35" height="50" viewBox="0 0 35 50" fill="#0a1510">
                    <ellipse cx="17" cy="7" rx="5" ry="6" />
                    <path d="M10 15 L10 30 L7 48 L12 48 L15 35 L20 35 L23 48 L28 48 L25 30 L25 15 Z" />
                    <path d="M7 20 Q0 26 4 32" strokeWidth="2.5" fill="none" stroke="#0a1510" />
                </svg>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
                {/* Header */}
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span
                        className="inline-block text-tea-gold text-sm tracking-[0.3em] uppercase mb-4"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.2 }}
                    >
                        Our Heritage
                    </motion.span>
                    <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-gradient glow-text mb-6">
                        From Garden to Cup
                    </h2>
                    <p className="text-lg md:text-xl text-steam-white/70 max-w-2xl mx-auto">
                        A journey through the misty hills of Assam and the slopes of Darjeeling
                    </p>
                </motion.div>

                {/* Journey Path */}
                <div className="relative h-32 md:h-40 mb-16">
                    {/* Path Line */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                        <motion.path
                            d="M0,15 Q25,5 50,12 T100,8"
                            fill="none"
                            stroke="url(#pathGradient)"
                            strokeWidth="0.5"
                            strokeLinecap="round"
                            strokeDasharray="2,2"
                            initial={{ pathLength: 0 }}
                            animate={isInView ? { pathLength: 1 } : {}}
                            transition={{ duration: 2, delay: 0.5 }}
                        />
                        <defs>
                            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#2D6A4F" />
                                <stop offset="50%" stopColor="#DAA520" />
                                <stop offset="100%" stopColor="#B8860B" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Journey Points */}
                    {journeySteps.map((step, i) => (
                        <motion.div
                            key={step.label}
                            className="absolute flex flex-col items-center"
                            style={{
                                left: `${step.position}%`,
                                top: i % 2 === 0 ? '20%' : '50%',
                                transform: 'translateX(-50%)',
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.8 + i * 0.2, type: 'spring' }}
                        >
                            <div
                                className="w-4 h-4 rounded-full mb-2"
                                style={{
                                    background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                                    boxShadow: '0 0 15px rgba(218, 165, 32, 0.5)',
                                }}
                            />
                            <span className="text-xs md:text-sm text-steam-white/70 whitespace-nowrap">{step.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Quote */}
                <motion.div
                    className="text-center max-w-3xl mx-auto mb-16"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    <p className="font-display text-xl md:text-2xl text-cream/80 leading-relaxed italic">
                        &ldquo;Each leaf carries the story of morning dew, the warmth of the sun,
                        and the hands that nurtured it from bud to brew.&rdquo;
                    </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="flex flex-wrap justify-center gap-12 md:gap-20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.8, duration: 0.8 }}
                >
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            className="text-center"
                            whileHover={{ scale: 1.1 }}
                        >
                            <span className="block font-display text-4xl md:text-5xl text-tea-gold glow-text">
                                {stat.value}
                            </span>
                            <span className="text-sm md:text-base text-steam-white/60 mt-2 block">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom Gradient */}
            <div
                className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
                style={{ background: 'linear-gradient(to top, #0d0805, transparent)' }}
            />
        </section>
    );
}
