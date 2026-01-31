'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ingredients = [
    {
        name: 'Tea Leaves',
        hindi: 'चाय पत्ती',
        description: 'Premium Assam & Darjeeling leaves, hand-picked at sunrise',
        emoji: '🍃',
        color: '#2D6A4F',
    },
    {
        name: 'Cardamom',
        hindi: 'इलायची',
        description: 'Aromatic green pods from the hills of Kerala',
        emoji: '💚',
        color: '#228B22',
    },
    {
        name: 'Ginger',
        hindi: 'अदरक',
        description: 'Fresh fiery root that warms from within',
        emoji: '🫚',
        color: '#DAA520',
    },
    {
        name: 'Cinnamon',
        hindi: 'दालचीनी',
        description: 'Ceylon bark sticks with sweet warmth',
        emoji: '🪵',
        color: '#8B4513',
    },
    {
        name: 'Cloves',
        hindi: 'लौंग',
        description: 'Intense flower buds for depth & character',
        emoji: '🌺',
        color: '#800020',
    },
];

function IngredientCard({ ingredient, index }: { ingredient: typeof ingredients[0]; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(cardRef, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={cardRef}
            className="ingredient-card group"
            initial={{ opacity: 0, y: 50, rotateY: -10 }}
            animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            style={{ perspective: '1000px' }}
        >
            {/* Glow Effect */}
            <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(circle at 50% 50%, ${ingredient.color}30, transparent 70%)`,
                }}
            />

            {/* Emoji */}
            <motion.div
                className="text-5xl md:text-6xl mb-4 relative z-10"
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.2 }}
            >
                {ingredient.emoji}
            </motion.div>

            {/* Steam Particles on Hover */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                {[...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1.5 h-1.5 rounded-full bg-white/50"
                        style={{ left: `${(i - 1.5) * 8}px` }}
                        animate={{ y: [-5, -25], opacity: [0.6, 0], scale: [1, 1.5] }}
                        transition={{ duration: 1, delay: i * 0.15, repeat: Infinity }}
                    />
                ))}
            </div>

            {/* Name */}
            <h3 className="font-display text-xl md:text-2xl text-steam-white group-hover:text-tea-gold transition-colors duration-300 relative z-10">
                {ingredient.name}
            </h3>

            {/* Hindi */}
            <p className="font-hindi text-lg text-tea-gold/70 mt-1 relative z-10">
                {ingredient.hindi}
            </p>

            {/* Description */}
            <p className="text-sm text-steam-white/50 mt-3 leading-relaxed relative z-10 group-hover:text-steam-white/70 transition-colors">
                {ingredient.description}
            </p>

            {/* Bottom Accent */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
                style={{ background: ingredient.color }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
}

export default function Ingredients() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    return (
        <section
            id="ingredients"
            ref={sectionRef}
            className="relative py-28 px-4 md:px-8 overflow-hidden"
            style={{
                background: 'linear-gradient(to bottom, #0d0805, #0f0a07 50%, #0d0805)',
            }}
        >
            {/* Background Pattern */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 30L30 55L5 30z' fill='none' stroke='%23DAA520' stroke-width='0.5'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Ambient Glow */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(218, 165, 32, 0.08), transparent 60%)',
                    filter: 'blur(80px)',
                }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 10, repeat: Infinity, type: 'tween' }}
            />

            {/* Section Header */}
            <motion.div
                className="relative z-10 text-center max-w-3xl mx-auto mb-16"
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
                    The Essence
                </motion.span>
                <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-gradient glow-text mb-6">
                    Sacred Ingredients
                </h2>
                <p className="text-lg md:text-xl text-steam-white/60">
                    Handpicked spices that define the soul of authentic Indian chai
                </p>
            </motion.div>

            {/* Ingredients Grid */}
            <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {ingredients.map((ingredient, index) => (
                    <IngredientCard key={ingredient.name} ingredient={ingredient} index={index} />
                ))}
            </div>

            {/* Floating Decorative Elements */}
            <motion.div
                className="absolute bottom-20 left-[10%] text-4xl opacity-20 pointer-events-none"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, type: 'tween' }}
            >
                🍃
            </motion.div>
            <motion.div
                className="absolute top-32 right-[15%] text-3xl opacity-15 pointer-events-none"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 6, repeat: Infinity, type: 'tween' }}
            >
                🫚
            </motion.div>
        </section>
    );
}
