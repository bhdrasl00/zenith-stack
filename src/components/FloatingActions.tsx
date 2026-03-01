import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';

const FloatingActions: React.FC = () => {
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const checkScroll = () => {
            setShowScroll(window.scrollY > 500);
        };
        window.addEventListener('scroll', checkScroll);
        return () => window.removeEventListener('scroll', checkScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
            <AnimatePresence>
                {showScroll && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                        onClick={scrollToTop}
                        className="w-14 h-14 rounded-2xl glass-morphism border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all shadow-2xl active:scale-90 cursor-pointer"
                    >
                        <ArrowUp size={24} />
                    </motion.button>
                )}
            </AnimatePresence>

            <a
                href="https://wa.me/903240000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-500/20 active:scale-90 relative group"
            >
                <MessageCircle size={28} />
                <span className="absolute right-full mr-4 px-4 py-2 bg-slate-900 border border-white/10 rounded-xl text-white text-xs font-black uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 pointer-events-none">
                    WhatsApp Destek
                </span>
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-white/20"></span>
                </span>
            </a>
        </div>
    );
};

export default FloatingActions;

