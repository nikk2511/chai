'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const chaiTypes = [
    {
        name: 'Masala Chai',
        hindi: 'मसाला चाय',
        description: 'The classic spiced blend with cardamom, cinnamon & cloves',
        color: '#8B2500',
        secondaryColor: '#CD5C5C',
        emoji: '🌶️',
    },
    {
        name: 'Adrak Chai',
        hindi: 'अदरक चाय',
        description: 'Fiery ginger warmth that soothes the soul',
        color: '#CD853F',
        secondaryColor: '#DEB887',
        emoji: '🫚',
    },
    {
        name: 'Elaichi Chai',
        hindi: 'इलायची चाय',
        description: 'Fragrant cardamom bliss in every sip',
        color: '#2F5233',
        secondaryColor: '#6B8E23',
        emoji: '💚',
    },
    {
        name: 'Kashmiri Kahwa',
        hindi: 'कश्मीरी कहवा',
        description: 'Saffron infused luxury from the valleys',
        color: '#FF6B00',
        secondaryColor: '#FFD700',
        emoji: '✨',
    },
    {
        name: 'Cutting Chai',
        hindi: 'कटिंग चाय',
        description: 'Mumbai street legend, half cup, full flavor',
        color: '#6B4423',
        secondaryColor: '#D2691E',
        emoji: '☕',
    },
];

function ChaiCard({ chai, index }: { chai: typeof chaiTypes[0]; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const isInView = useInView(cardRef, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={cardRef}
            className="relative flex flex-col items-center group"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Card */}
            <motion.div
                className="relative w-56 md:w-64 rounded-3xl p-6 overflow-hidden"
                style={{
                    background: `linear-gradient(145deg, rgba(45, 24, 16, 0.9), rgba(26, 15, 10, 0.95))`,
                    border: `2px solid ${isHovered ? chai.color : 'rgba(218, 165, 32, 0.2)'}`,
                    boxShadow: isHovered ? `0 20px 60px ${chai.color}40, 0 0 30px ${chai.color}20` : '0 10px 40px rgba(0,0,0,0.3)',
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
            >
                {/* Liquid Fill Background */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 rounded-b-3xl"
                    style={{
                        background: `linear-gradient(to top, ${chai.color}, ${chai.secondaryColor}60 60%, transparent)`,
                    }}
                    initial={{ height: '0%' }}
                    animate={{ height: isHovered ? '100%' : '20%' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />

                {/* Content */}
                <div className="relative z-10">
                    {/* Emoji Icon */}
                    <motion.div
                        className="text-5xl mb-4 text-center"
                        animate={{ scale: isHovered ? 1.2 : 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        {chai.emoji}
                    </motion.div>

                    {/* Name */}
                    <h3
                        className="font-display text-xl md:text-2xl font-semibold text-center mb-1"
                        style={{ color: isHovered ? '#fff' : chai.secondaryColor }}
                    >
                        {chai.name}
                    </h3>

                    {/* Hindi */}
                    <p
                        className="font-hindi text-lg text-center mb-3"
                        style={{ color: isHovered ? 'rgba(255,255,255,0.9)' : chai.secondaryColor }}
                    >
                        {chai.hindi}
                    </p>

                    {/* Description */}
                    <p
                        className="text-sm text-center leading-relaxed"
                        style={{ color: isHovered ? 'rgba(255,255,255,0.8)' : 'rgba(245, 245, 240, 0.6)' }}
                    >
                        {chai.description}
                    </p>
                </div>

                {/* Steam on Hover */}
                {isHovered && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2">
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-2 h-2 rounded-full"
                                style={{
                                    background: 'radial-gradient(circle, rgba(255,255,255,0.7), transparent)',
                                    left: `${(i - 1) * 12}px`,
                                }}
                                initial={{ y: 0, opacity: 0 }}
                                animate={{ y: -30, opacity: [0, 0.8, 0] }}
                                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                            />
                        ))}
                    </div>
                )}

                {/* Pattern Overlay */}
                <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20z' fill='none' stroke='%23fff' stroke-width='0.5'/%3E%3C/svg%3E")`,
                    }}
                />
            </motion.div>
        </motion.div>
    );
}

export default function ChaiTypes() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    return (
        <section
            id="chai-types"
            ref={sectionRef}
            className="relative py-28 px-4 md:px-8 overflow-hidden"
            style={{
                background: 'linear-gradient(to bottom, #0d0805, #1a0f0a 20%, #15100c 80%, #0d0805)',
            }}
        >
            {/* Background Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(218, 165, 32, 0.1), transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(139, 37, 0, 0.15), transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
            </div>

            {/* Section Header */}
            <motion.div
                className="relative z-10 text-center max-w-4xl mx-auto mb-20"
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
                    Our Collection
                </motion.span>
                <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-gradient glow-text mb-6">
                    Five Legendary Brews
                </h2>
                <p className="text-lg md:text-xl text-steam-white/60 max-w-2xl mx-auto">
                    Each chai tells a story of tradition, passed down through generations of chai wallahs across India
                </p>
            </motion.div>

            {/* Chai Cards Grid */}
            <div className="relative z-10 max-w-6xl mx-auto">
                <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                    {chaiTypes.map((chai, index) => (
                        <ChaiCard key={chai.name} chai={chai} index={index} />
                    ))}
                </div>
            </div>

            {/* Decorative Divider */}
            <motion.div
                className="relative z-10 max-w-xl mx-auto mt-20"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.8, duration: 1 }}
            >
                <div className="h-px bg-gradient-to-r from-transparent via-tea-gold/40 to-transparent" />
            </motion.div>
        </section>
    );
}
