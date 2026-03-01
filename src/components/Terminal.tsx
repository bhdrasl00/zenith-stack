import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, ChevronRight } from 'lucide-react';

const Terminal: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState<string[]>(["Nexus OS [Version 1.0.4] (c) 2026 ZenithStack Corp.", "Type 'help' for commands."]);
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === '`' || e.key === 'ö' || e.key === 'é' || e.key === '~') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        if (!cmd) return;

        setHistory(prev => [...prev, `> ${input}`]);

        switch (cmd) {
            case 'help':
                setHistory(prev => [...prev,
                    "ZenithStack OS [Version 10.0.42]",
                    "Available commands:",
                    "- help: Show this menu",
                    "- zenith --stats: Get real-time node stats",
                    "- deploy: Initialize auto-deployment sequence",
                    "- clear: Clear terminal",
                    "- exit: Close terminal"
                ]);
                break;
            case 'zenith --stats':
                setHistory(prev => [...prev,
                    "Fetching ZenithStack Global Stats...",
                    "Node: TR-MERSIN-1 | Status: OPTIMAL",
                    "Network: 1.4 Tbps | Load: 42%",
                    "Security: Layer-7 Shield ACTIVE"
                ]);
                break;
            case 'deploy':
                setHistory(prev => [...prev, "Connecting to ZenithStack Core...", "Allocating resources...", "IP: 185.12.42.102", "Status: COMPLETED"]);
                break;
            case 'clear':
                setHistory([]);
                break;
            case 'exit':
                setIsOpen(false);
                break;
            default:
                setHistory(prev => [...prev, `Command not found: ${cmd}`]);
        }
        setInput("");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-20 bg-black/60 backdrop-blur-sm"
                >
                    <div className="w-full max-w-4xl h-[600px] bg-slate-950 border border-primary/40 rounded-2xl shadow-[0_0_50px_rgba(var(--color-primary-rgb),0.3)] flex flex-col overflow-hidden font-mono">
                        {/* Title Bar */}
                        <div className="bg-slate-900 px-6 py-3 flex justify-between items-center border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <TerminalIcon size={16} className="text-primary" />
                                <span className="text-xs font-black text-slate-300 uppercase tracking-widest">Nexus OS v1.0.4 - Terminal</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-rose-500 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Output */}
                        <div
                            ref={scrollRef}
                            className="flex-grow p-6 overflow-y-auto text-emerald-500 text-sm space-y-2 selection:bg-emerald-500/20"
                        >
                            {history.map((line, i) => (
                                <div key={i} className={line.startsWith('>') ? 'text-primary' : ''}>
                                    {line}
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleCommand} className="p-6 bg-slate-900/50 border-t border-white/5 flex items-center gap-3">
                            <ChevronRight size={18} className="text-primary animate-pulse" />
                            <input
                                autoFocus
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="bg-transparent border-none outline-none text-emerald-500 w-full text-sm"
                                placeholder="Command..."
                            />
                        </form>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Terminal;

