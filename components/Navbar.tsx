'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Drone, Cpu, BookOpen, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Training', href: '#training' },
    { name: 'Tech', href: '#tech' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-[100] transition-all duration-500',
                isScrolled
                    ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4'
                    : 'bg-transparent py-8'
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-3 group relative z-[110]">
                    <div className="p-2.5 bg-linear-to-br from-primary to-accent rounded-xl group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300 group-hover:rotate-6">
                        <Cpu className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-black font-display tracking-tight text-white uppercase italic">
                        FLY<span className="text-primary not-italic">CORE</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-12 relative z-[110]">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-all relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full transition-all group-hover:w-full" />
                        </Link>
                    ))}
                    <button className="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(59,130,246,0.4)] hover:shadow-[0_8px_30px_rgba(59,130,246,0.6)] hover:scale-105">
                        Book Training
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden relative z-[110] p-2 text-white bg-white/5 rounded-lg border border-white/10"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -100 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[105] bg-slate-950 flex flex-col items-center justify-center p-8 lg:hidden"
                    >
                        <div className="flex flex-col space-y-8 text-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-4xl font-black font-display text-white uppercase tracking-tighter hover:text-primary transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <button
                                className="mt-8 px-12 py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Book Training
                            </button>
                        </div>

                        {/* Background Decoration for Mobile Menu */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] z-[-1]" />
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
