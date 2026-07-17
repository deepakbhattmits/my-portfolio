'use client';

import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelect } from "./LanguageSelect";

export function Navbar() {

    const [activeSection, setActiveSection] = useState('hero');
    const [mm, setMm] = useState(false);
    const [sc, setSc] = useState(false);
    // Handle Navbar background changes and section highlight on scroll
    useEffect(() => {
        const sectionIds = ['hero', 'services', 'work', 'about', 'reviews', 'blog', 'contact'];

        const handleScroll = () => {
            setSc(window.scrollY > 20);

            // Update active section based on current scroll position
            const sections = sectionIds
                .map((id) => document.getElementById(id))
                .filter((el): el is HTMLElement => el !== null);

            let currentSection = 'hero';
            const viewportMid = window.innerHeight / 3;

            sections.forEach((section) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= viewportMid && rect.bottom > viewportMid) {
                    currentSection = section.id;
                }
            });

            setActiveSection(currentSection);

            // Basic implementation for Reveal on Scroll classes
            const reveals = document.querySelectorAll('.reveal');
            reveals.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 50) {
                    el.classList.add('in');
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${sc ? 'bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md shadow-sm shadow-black/5' : ''}`}>
            <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Main navigation">

                <a href="#hero" className="font-display font-bold text-xl tracking-tight relative z-10">
                    <span className="text-zinc-900 dark:text-white">Dee</span><span className="text-accent">pak</span>
                </a>

                <ul className="hidden md:flex items-center gap-8 text-sm" role="list">
                    <li><a href="#services" className={`nl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors ${activeSection === 'services' ? 'on !text-zinc-900 dark:!text-white' : ''}`}>Services</a></li>
                    <li><a href="#work" className={`nl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors ${activeSection === 'work' ? 'on !text-zinc-900 dark:!text-white' : ''}`}>Work</a></li>
                    <li><a href="#about" className={`nl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors ${activeSection === 'about' ? 'on !text-zinc-900 dark:!text-white' : ''}`}>About</a></li>
                    <li><a href="#reviews" className={`nl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors ${activeSection === 'reviews' ? 'on !text-zinc-900 dark:!text-white' : ''}`}>Reviews</a></li>
                    <li><a href="#blog" className={`nl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors ${activeSection === 'blog' ? 'on !text-zinc-900 dark:!text-white' : ''}`}>Blog</a></li>
                    <li><a href="#contact" className={`nl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors ${activeSection === 'contact' ? 'on !text-zinc-900 dark:!text-white' : ''}`}>Contact</a></li>
                </ul>

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <LanguageSelect />

                    {/* Hamburger menu */}
                    <button onClick={() => setMm(!mm)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800" aria-expanded={mm} aria-label="Toggle menu">
                        {!mm ? (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        ) : (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile menu rendering conditionally */}
            {mm && (
                <div className="md:hidden bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900 transition ease-out duration-200">
                    <ul className="flex flex-col px-6 py-5 gap-4 text-sm font-medium" role="list">
                        <li><a href="#services" onClick={() => setMm(false)} className="block text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors">Services</a></li>
                        <li><a href="#work" onClick={() => setMm(false)} className="block text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors">Work</a></li>
                        <li><a href="#about" onClick={() => setMm(false)} className="block text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors">About</a></li>
                        <li><a href="#reviews" onClick={() => setMm(false)} className="block text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors">Reviews</a></li>
                        <li><a href="#blog" onClick={() => setMm(false)} className="block text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors">Blog</a></li>
                        <li><a href="#contact" onClick={() => setMm(false)} className="block text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors">Contact</a></li>
                    </ul>
                </div>
            )}
        </header>
    );
}
