import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Sun, Moon, Zap, Cloud } from 'lucide-react';

const MultiThemeToggle: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('nexus_theme') || 'light');

    const themes = [
        { id: 'light', name: 'Nexus Light', icon: <Sun size={14} />, color: 'bg-white' },
        { id: 'dark', name: 'Nexus Dark', icon: <Moon size={14} />, color: 'bg-slate-900' },
        { id: 'violet', name: 'Professional', icon: <Zap size={14} />, color: 'bg-violet-900' },
        { id: 'frost', name: 'High-tech', icon: <Cloud size={14} />, color: 'bg-blue-100' }
    ];

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('nexus_theme', theme);
    }, [theme]);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-primary/20 hover:text-primary transition-all flex items-center gap-2 group cursor-pointer"
            >
                <Palette size={18} className="group-hover:rotate-12 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">Tema</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 mt-3 w-48 p-2 glass-morphism rounded-2xl z-50 shadow-2xl"
                        >
                            <div className="grid gap-1">
                                {themes.map((t) => (
                                    <button
                                        key={t.id}
                                        onClick={() => {
                                            setTheme(t.id);
                                            setIsOpen(false);
                                        }}
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all hover:bg-primary/10 group ${theme === t.id ? 'bg-primary/20' : ''}`}
                                    >
                                        <div className={`w-3 h-3 rounded-full ${t.color} border border-black/10`}></div>
                                        <div className="flex flex-col items-start">
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${theme === t.id ? 'text-primary' : 'text-slate-600'}`}>
                                                {t.name}
                                            </span>
                                        </div>
                                        {theme === t.id && (
                                            <motion.div layoutId="active" className="ml-auto w-1 h-1 bg-primary rounded-full"></motion.div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MultiThemeToggle;

