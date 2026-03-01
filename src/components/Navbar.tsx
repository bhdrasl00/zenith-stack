import React, { useState, useEffect } from 'react';
import { Server, Globe, Menu, X, Layout } from 'lucide-react';
import MultiThemeToggle from './MultiThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "Hizmetler", href: "#services" },
        { name: "Altyapı", href: "#infrastructure" },
        { name: "Configurator", href: "#configurator" },
        { name: "Referanslar", href: "#references" },
        { name: "Blog", href: "#blog" },
        { name: "Kariyer", href: "#careers" },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled || mobileMenuOpen ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl py-4 shadow-xl border-b border-black/5 dark:border-white/5' : 'bg-transparent py-6'}`}>
            <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 flex justify-between items-center">
                <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Server className="text-primary" size={28} />
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-text-main transition-colors">
                        ZENITH<span className="text-primary">STACK</span>
                    </span>
                </div>

                {/* Desktop Links */}
                <div className="hidden xl:flex items-center gap-12 flex-1 justify-end">
                    <ul className="flex items-center gap-8 text-[13px] font-black uppercase tracking-widest text-slate-500">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href} className="hover:text-primary transition-colors">{link.name}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-4 border-l border-black/10 dark:border-white/10 pl-8">
                        <MultiThemeToggle />
                        <button className="flex items-center gap-2 text-xs font-black text-text-main hover:text-primary transition-colors cursor-pointer">
                            <Globe size={14} /> EN
                        </button>
                        <a href="#portal" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-black uppercase tracking-widest text-text-main hover:bg-primary/10 hover:text-primary transition-all">
                            <Layout size={14} /> Portal
                        </a>
                        <a href="#contact" className="glow-btn">Bize Ulaşın</a>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="xl:hidden flex items-center gap-4">
                    <MultiThemeToggle />
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-2 text-text-main hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="xl:hidden bg-white dark:bg-slate-900 border-b border-black/5 dark:border-white/5 overflow-hidden"
                    >
                        <div className="px-4 py-8 space-y-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block text-2xl font-black text-text-main hover:text-primary transition-colors uppercase tracking-tighter"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-col gap-4">
                                <a
                                    href="#portal"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-100 dark:bg-white/5 font-black uppercase tracking-widest text-text-main"
                                >
                                    <Layout size={18} /> Müşteri Paneli
                                </a>
                                <a
                                    href="#contact"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="glow-btn text-center justify-center py-4"
                                >
                                    Bize Ulaşın
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

