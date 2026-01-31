'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const leftLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Chai', href: '#chai-types' },
];

const rightLinks = [
    { name: 'Ingredients', href: '#ingredients' },
    { name: 'Origins', href: '#origins' },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Track active section
            const sections = ['home', 'chai-types', 'ingredients', 'origins', 'contact'];
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    const allLinks = [...leftLinks, ...rightLinks];

    return (
        <>
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${isScrolled ? 'glass-nav py-3' : 'py-5'
                    }`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
            >
                <div className="max-w-7xl mx-auto px-6 md:px-8">
                    <div className="flex items-center justify-between md:justify-center relative">
                        {/* Left Navigation - Desktop */}
                        <div className="hidden md:flex items-center gap-10 absolute left-0">
                            {leftLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="relative text-sm tracking-wide uppercase font-medium transition-colors duration-300"
                                    style={{
                                        color: activeSection === link.href.substring(1)
                                            ? '#DAA520'
                                            : 'rgba(245, 245, 240, 0.85)',
                                        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                                    }}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    whileHover={{ color: '#DAA520' }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>

                        {/* Center Logo */}
                        <motion.a
                            href="#home"
                            className="relative z-10 flex flex-col items-center"
                            onClick={(e) => handleNavClick(e, '#home')}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <span
                                className="font-display text-3xl md:text-4xl italic"
                                style={{
                                    background: 'linear-gradient(180deg, #F5F5F0, #DAA520)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    textShadow: '0 2px 10px rgba(218, 165, 32, 0.3)',
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
                                }}
                            >
                                Tea
                            </span>
                            <span
                                className="font-hindi text-xl md:text-2xl -mt-1"
                                style={{
                                    color: '#DAA520',
                                    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                                }}
                            >
                                चाय
                            </span>
                        </motion.a>

                        {/* Right Navigation - Desktop */}
                        <div className="hidden md:flex items-center gap-10 absolute right-0">
                            {rightLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="relative text-sm tracking-wide uppercase font-medium transition-colors duration-300"
                                    style={{
                                        color: activeSection === link.href.substring(1)
                                            ? '#DAA520'
                                            : 'rgba(245, 245, 240, 0.85)',
                                        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                                    }}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    whileHover={{ color: '#DAA520' }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden absolute right-0 z-10 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                            aria-label="Toggle menu"
                        >
                            <motion.span
                                className="w-6 h-0.5 bg-steam-white rounded-full"
                                animate={{
                                    rotate: isMobileMenuOpen ? 45 : 0,
                                    y: isMobileMenuOpen ? 4 : 0,
                                }}
                            />
                            <motion.span
                                className="w-6 h-0.5 bg-steam-white rounded-full"
                                animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                            />
                            <motion.span
                                className="w-6 h-0.5 bg-steam-white rounded-full"
                                animate={{
                                    rotate: isMobileMenuOpen ? -45 : 0,
                                    y: isMobileMenuOpen ? -4 : 0,
                                }}
                            />
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="fixed inset-0 z-[999] md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-deep-brown/95 backdrop-blur-lg"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.div
                            className="relative h-full flex flex-col items-center justify-center gap-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                        >
                            {allLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="font-display text-3xl text-steam-white hover:text-tea-gold transition-colors"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
