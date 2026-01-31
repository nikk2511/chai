'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero';
import Ingredients from '@/components/Ingredients';
import ChaiTypes from '@/components/ChaiTypes';
import Origins from '@/components/Origins';
import Footer from '@/components/Footer';

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.hash) {
        const element = document.querySelector(target.hash);
        if (element) {
          e.preventDefault();
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <>
      <Hero />
      <ChaiTypes />
      <Ingredients />
      <Origins />
      <Footer />
    </>
  );
}
