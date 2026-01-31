'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const socialLinks = [
    { name: 'Instagram', icon: '📸', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'YouTube', icon: '🎬', href: '#' },
];

const footerLinks = [
    { title: 'Shop', links: ['All Teas', 'Gift Sets', 'Accessories', 'Subscriptions'] },
    { title: 'About', links: ['Our Story', 'Sustainability', 'Careers', 'Press'] },
    { title: 'Support', links: ['Contact', 'FAQ', 'Shipping', 'Returns'] },
];

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const isInView = useInView(footerRef, { once: true, margin: '-50px' });

    return (
        <footer
            id="contact"
            ref={footerRef}
            className="relative overflow-hidden"
            style={{
                background: 'linear-gradient(to bottom, #0d0805, #1a0f0a 30%, #2D1810)',
            }}
        >
            {/* Decorative Top Wave */}
            <div className="absolute top-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" className="w-full h-16" preserveAspectRatio="none">
                    <path
                        d="M0,80 L0,40 Q360,80 720,40 Q1080,0 1440,40 L1440,80 Z"
                        fill="#0d0805"
                    />
                </svg>
            </div>

            {/* Giant Tilted Cup */}
            <motion.div
                className="absolute -right-16 md:right-8 top-24 pointer-events-none"
                style={{
                    width: '280px',
                    height: '350px',
                    transform: 'rotate(20deg)',
                }}
                initial={{ x: 150, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ duration: 1, ease: 'easeOut' }}
            >
                {/* Cup Body */}
                <div
                    className="relative w-3/4 h-3/4"
                    style={{
                        background: 'linear-gradient(135deg, #d4a574 0%, #c8956c 30%, #a67c52 70%, #8b5a2b 100%)',
                        borderRadius: '15% 15% 45% 45% / 5% 5% 55% 55%',
                        boxShadow: 'inset 0 -25px 40px rgba(0,0,0,0.4), -15px 15px 40px rgba(0,0,0,0.4)',
                    }}
                >
                    {/* Spilling Tea */}
                    <motion.div
                        className="absolute -bottom-20 -left-24 w-[300px] h-[150px]"
                        style={{
                            background: 'linear-gradient(135deg, #DAA520 0%, #B8860B 50%, #8B6914 100%)',
                            borderRadius: '60% 40% 60% 40%',
                            transform: 'rotate(-20deg)',
                            opacity: 0.9,
                        }}
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    />
                </div>

                {/* Cup Handle */}
                <div
                    className="absolute right-0 top-1/4"
                    style={{
                        width: '40px',
                        height: '70px',
                        border: '12px solid #c8956c',
                        borderLeft: 'none',
                        borderRadius: '0 30px 30px 0',
                    }}
                />
            </motion.div>

            {/* Liquid Pool Effect at Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-40">
                <svg viewBox="0 0 1440 100" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
                    <motion.path
                        d="M0,30 C320,60 640,10 960,40 S1280,70 1440,30 L1440,100 L0,100 Z"
                        fill="#3d2214"
                        initial={{ d: 'M0,100 C320,100 640,100 960,100 S1280,100 1440,100 L1440,100 L0,100 Z' }}
                        animate={isInView ? { d: 'M0,30 C320,60 640,10 960,40 S1280,70 1440,30 L1440,100 L0,100 Z' } : {}}
                        transition={{ delay: 0.3, duration: 1.2 }}
                    />
                </svg>
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#3d2214]" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <motion.div
                        className="lg:col-span-1"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="font-display text-3xl mb-4">
                            <span className="text-gradient glow-text">Tea</span>
                            <span className="font-hindi text-tea-gold ml-2">चाय</span>
                        </h3>
                        <p className="text-sm text-steam-white/60 leading-relaxed mb-6">
                            Crafting authentic Indian chai since 1875. Every cup tells a story of tradition, passion, and perfection.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-3">
                            {socialLinks.map((social, i) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-lg hover:bg-tea-gold/20 transition-colors"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                    whileHover={{ scale: 1.1 }}
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Footer Links */}
                    {footerLinks.map((section, sectionIndex) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 + sectionIndex * 0.1 }}
                        >
                            <h4 className="font-display text-lg text-tea-gold mb-5">{section.title}</h4>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-steam-white/60 hover:text-tea-gold transition-colors duration-300 inline-block"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter */}
                <motion.div
                    className="mt-16 pt-10 border-t border-tea-gold/20"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.7 }}
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h4 className="font-display text-2xl text-steam-white mb-2">Join the Chai Circle</h4>
                            <p className="text-sm text-steam-white/50">Get exclusive blends & stories in your inbox</p>
                        </div>
                        <form className="flex gap-3 flex-wrap justify-center">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="px-6 py-3 bg-deep-brown/60 border border-tea-gold/30 rounded-full text-sm text-steam-white placeholder:text-steam-white/30 focus:outline-none focus:border-tea-gold/60 min-w-[250px]"
                            />
                            <button type="submit" className="btn-liquid">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </motion.div>

                {/* Copyright */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.9 }}
                >
                    <p className="text-sm text-steam-white/40">
                        © 2026 Tea Chai. Brewed with ❤️ in India.
                    </p>
                </motion.div>
            </div>

            {/* Kettle Whistle Toggle */}
            <motion.button
                className="fixed bottom-6 right-6 w-14 h-14 rounded-full glass flex items-center justify-center text-2xl hover:bg-tea-gold/20 transition-colors z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle ambient sounds"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, type: 'spring' }}
            >
                🫖
            </motion.button>
        </footer>
    );
}
